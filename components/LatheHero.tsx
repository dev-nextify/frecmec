"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { BROCHURE_URL } from "@/constants";

const START = 0.86;
const END = -0.18;

/** Nombres de los tramos; solo se ven del lado ya torneado. */
const PARTS = [
  { x: 15, label: "Asiento" },
  { x: 36, label: "Engranaje" },
  { x: 61, label: "Chavetero" },
  { x: 82.5, label: "Asiento" },
  { x: 93.5, label: "Rosca" },
];

function Words({ finished = false }: { finished?: boolean }) {
  return (
    <div className={finished ? "lathe-layer lathe-finished" : "lathe-layer"} aria-hidden={finished || undefined}>
      {/* El titular se lee completo: «Fabricamos y recuperamos piezas de máquina» */}
      {finished ? (
        <div className="lathe-title"><Title /></div>
      ) : (
        <h1 className="lathe-title"><Title /></h1>
      )}
      <p className="lathe-lead">Con tu plano o con la pieza gastada. Taller metalmecánico en Ate, Lima.</p>
      {finished && PARTS.map((p) => (
        <span key={p.x} className="lathe-part" style={{ left: `${p.x}%` }}>{p.label}</span>
      ))}
    </div>
  );
}

function Title() {
  return (
    <>
      <span className="t1">Fabricamos </span>
      <span className="t2">y recuperamos </span>
      <span className="t3">piezas de máquina</span>
    </>
  );
}

/**
 * Portada: el scroll mueve la herramienta de un torno. A su derecha la barra ya
 * es una pieza terminada y la página es clara; a su izquierda sigue en bruto.
 */
export function LatheHero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sec = section.current!;
    const st = stage.current!;
    const cv = canvas.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let disposed = false;
    let cleanup = () => {};

    import("./latheScene").then(({ createLatheScene }) => {
      if (disposed) return;
      let lathe: ReturnType<typeof createLatheScene>;
      try {
        lathe = createLatheScene(cv);
      } catch {
        sec.style.height = "auto"; // Sin WebGL queda la portada tipográfica, sin recorrido.
        return;
      }

      if (reduced) sec.style.height = "auto";
      let cut = reduced ? 0.5 : 1.04;
      let angle = 0.6;
      let spin = 0;
      let raf = 0;
      let last = 0;
      let visible = true;

      const target = () => {
        if (reduced) return 0.5;
        const room = sec.offsetHeight - st.offsetHeight;
        const top = parseFloat(getComputedStyle(st).top) || 0;
        const p = Math.min(1, Math.max(0, (top - sec.getBoundingClientRect().top) / (room * 0.88)));
        return START + (END - START) * p;
      };

      const frame = (now: number) => {
        raf = 0;
        const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
        last = now;
        const goal = target();
        const before = cut;
        cut += (goal - cut) * (reduced ? 1 : 1 - Math.exp(-dt * 5));
        const moved = Math.abs(cut - before);
        // El giro sale del avance y se apaga solo, como un torno al soltarlo.
        spin = Math.max(spin * Math.exp(-dt * 1.4), Math.min(9, moved * 700));
        angle -= spin * dt;
        st.style.setProperty("--cut", `${(cut * 100).toFixed(2)}%`);
        const chipsAlive = lathe.render(cut, angle, moved, dt);
        if (visible && (Math.abs(goal - cut) > 0.0004 || spin > 0.03 || chipsAlive)) wake();
      };
      const wake = () => {
        if (raf || !visible) return;
        if (performance.now() - last > 100) last = performance.now() - 16;
        raf = requestAnimationFrame(frame);
      };

      const ro = new ResizeObserver(() => {
        lathe.resize(st.clientWidth, st.clientHeight);
        wake();
      });
      ro.observe(st);
      const io = new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        wake();
      });
      io.observe(sec);
      window.addEventListener("scroll", wake, { passive: true });

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("scroll", wake);
        lathe.dispose();
      };
    });

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return (
    <section className="lathe" ref={section}>
      <div className="lathe-stage" ref={stage}>
        <Words />
        <Words finished />
        <canvas ref={canvas} aria-hidden="true" />
        <div className="lathe-cta">
          <Link href="/contacto" className="btn btn-green">Cotizar pieza</Link>
          <a href={BROCHURE_URL} className="btn btn-white" target="_blank" rel="noopener">Ver brochure</a>
        </div>
      </div>
    </section>
  );
}
