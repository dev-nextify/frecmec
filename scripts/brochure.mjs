// Genera public/brochure-frecmec.pdf a partir de /brochure.
// Uso: npm run build && npm run brochure   (CHROME=ruta si Chrome no está en la ubicación habitual)
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const PORT = 3291;
const OUT = resolve("public/brochure-frecmec.pdf");
const chrome = [
  process.env.CHROME,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!chrome) throw new Error("No encontré Chrome. Indica su ruta en la variable CHROME.");

const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-p", String(PORT)], { stdio: "ignore" });
try {
  const url = `http://localhost:${PORT}/brochure`;
  let ready = false;
  for (let i = 0; i < 40 && !ready; i++) {
    ready = await fetch(url).then((r) => r.ok, () => false);
    if (!ready) await new Promise((r) => setTimeout(r, 250));
  }
  if (!ready) throw new Error("El sitio no arrancó. Ejecuta antes npm run build.");
  const started = Date.now();
  spawnSync(chrome, [
    "--headless=new", "--no-pdf-header-footer", "--virtual-time-budget=15000",
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "brochure-"))}`, `--print-to-pdf=${OUT}`, url,
  ], { stdio: "ignore", timeout: 50000 });
  if (!existsSync(OUT) || statSync(OUT).mtimeMs < started - 1000) throw new Error("Chrome no generó el PDF.");
  console.log(`${OUT} (${Math.round(statSync(OUT).size / 1024)} KB)`);
} finally {
  server.kill();
}
