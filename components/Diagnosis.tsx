"use client";

import Link from "next/link";
import { useState } from "react";
import { SERVICES } from "@/constants";

type Zone = { id: string; label: string; x: number; slug: string; text: string };

const ZONES: Zone[] = [
  { id: "extremo", label: "Extremo roto", x: 110, slug: "recuperacion-de-componentes", text: "Se injerta el tramo que falta y se mecaniza hasta recuperar la forma original." },
  { id: "asiento", label: "Asiento con desgaste", x: 255, slug: "procesos-de-metalizado", text: "Se aplica un recubrimiento metálico para devolver el diámetro y se deja en su tolerancia." },
  { id: "dientes", label: "Dientes rotos", x: 440, slug: "tallado-de-engranajes", text: "Se talla el engranaje para que vuelva a transmitir potencia." },
  { id: "rayado", label: "Superficie rayada", x: 700, slug: "rectificado-de-precision", text: "Se rectifica la superficie hasta recuperar el acabado y la medida." },
  { id: "fisura", label: "Fisura", x: 905, slug: "soldadura-electrica", text: "Se une el material con soldadura y se prepara para volver a trabajar." },
  { id: "alojamiento", label: "Agujero ovalado", x: 1070, slug: "servicio-de-mandrinado", text: "Se mandrina el agujero interior para que el eje vuelva a asentar bien." },
];

const Y = 220;

/** Cilindro visto de costado, centrado en el eje Y. */
function Cyl({ x, w, r, fill = "url(#steel)" }: { x: number; w: number; r: number; fill?: string }) {
  return <rect x={x} y={Y - r} width={w} height={r * 2} fill={fill} stroke="#33415c" strokeWidth="1.5" />;
}

function PartDrawing({ fixed, onPick }: { fixed: string; onPick: (id: string) => void }) {
  const zone = (id: string) => ({
    className: "dz",
    "data-fixed": fixed === id || undefined,
    onClick: () => onPick(id),
  });
  const range = (n: number) => Array.from({ length: n }, (_, i) => i);

  return (
    <svg viewBox="0 0 1200 440" className="part" aria-hidden="true">
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5d6b80" />
          <stop offset=".18" stopColor="#c3ccd6" />
          <stop offset=".34" stopColor="#ffffff" />
          <stop offset=".5" stopColor="#b4bfcb" />
          <stop offset=".82" stopColor="#6f7d92" />
          <stop offset="1" stopColor="#3f4c62" />
        </linearGradient>
        <linearGradient id="enamel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fb56e" />
          <stop offset="1" stopColor="#2f7f40" />
        </linearGradient>
        <clipPath id="gear"><rect x="340" y={Y - 150} width="200" height="300" /></clipPath>
        <clipPath id="thread"><rect x="40" y={Y - 40} width="130" height="80" /></clipPath>
      </defs>

      {/* Soporte con el agujero, en corte */}
      <g {...zone("alojamiento")}>
        <path d="M985 60h170v104H985z M985 276h170v104H985z" fill="url(#enamel)" stroke="#1d5329" strokeWidth="1.5" />
        <Cyl x={960} w={215} r={48} />
        <g className="bush">
          <rect x="985" y="156" width="170" height="16" fill="#d9e0e7" stroke="#33415c" />
          <rect x="985" y="268" width="170" height="16" fill="#d9e0e7" stroke="#33415c" />
        </g>
        <g className="damage">
          <path d="M985 164c50-26 120-26 170 0v-2 10h-170z M985 276c50 26 120 26 170 0v-8h-170z" fill="#ff7a33" />
        </g>
        <rect className="hit" x="975" y="50" width="205" height="340" />
      </g>

      {/* Extremo roscado */}
      <g {...zone("extremo")}>
        <Cyl x={40} w={130} r={38} />
        <g clipPath="url(#thread)" stroke="#33415c" strokeWidth="2" opacity=".55">
          {range(12).map((i) => <path key={i} d={`M${44 + i * 12} ${Y - 40}l-8 80`} />)}
        </g>
        <g className="damage">
          <path d={`M30 ${Y - 48}h66l-14 22 20 18-24 20 16 20-18 24H30z`} fill="var(--azul)" />
          <path d={`M96 ${Y - 40}l-14 14 20 18-24 20 16 20-6 8`} fill="none" stroke="#ff7a33" strokeWidth="6" />
        </g>
        <rect className="hit" x="20" y="140" width="155" height="160" />
      </g>

      <Cyl x={170} w={35} r={58} />

      {/* Asiento de rodamiento */}
      <g {...zone("asiento")}>
        <Cyl x={205} w={105} r={72} />
        <g className="damage">
          <path d={`M222 ${Y - 75}q35 24 70 0z M222 ${Y + 75}q35-24 70 0z`} fill="var(--azul)" />
          <path d={`M222 ${Y - 73}q35 24 70 0 M222 ${Y + 73}q35-24 70 0`} fill="none" stroke="#ff7a33" strokeWidth="6" />
          {range(5).map((i) => <path key={i} d={`M${232 + i * 12} ${Y - 58}v116`} stroke="#ff7a33" strokeWidth="3" opacity=".75" />)}
        </g>
        <rect className="hit" x="200" y="120" width="115" height="200" />
      </g>

      <Cyl x={310} w={30} r={96} />

      {/* Engranaje helicoidal */}
      <g {...zone("dientes")}>
        <Cyl x={340} w={200} r={150} />
        <g clipPath="url(#gear)" stroke="#2b3850">
          {range(17).map((i) => {
            // Los dientes se juntan hacia los bordes, como en un cilindro real.
            const a = (-88 + i * 11) * (Math.PI / 180);
            const y = (Y + Math.sin(a) * 150).toFixed(1);
            return <path key={i} d={`M330 ${y}l220 -46`} strokeWidth={(1.5 + Math.cos(a) * 6).toFixed(1)} opacity=".7" />;
          })}
        </g>
        <g className="damage">
          <path d={`M385 ${Y - 154}h92l-10 26-24-6-18 18-26-10z`} fill="var(--azul)" />
          <path d={`M387 ${Y - 150}l12 28 26 10 18-18 24 6 9-26`} fill="none" stroke="#ff7a33" strokeWidth="6" />
        </g>
        <rect className="hit" x="340" y="70" width="200" height="300" />
      </g>

      <Cyl x={540} w={30} r={96} />

      {/* Superficie de trabajo */}
      <g {...zone("rayado")}>
        <Cyl x={570} w={270} r={76} />
        <g className="damage" fill="none" stroke="#ff7a33" strokeLinecap="round">
          <path d={`M612 ${Y - 46}l140 12 M640 ${Y - 18}l166 8 M596 ${Y + 14}l118 10 M676 ${Y + 36}l128-6 M618 ${Y + 52}l82 4`} strokeWidth="5" />
        </g>
        <rect className="hit" x="570" y="130" width="270" height="180" />
      </g>

      {/* Fisura */}
      <g {...zone("fisura")}>
        <Cyl x={840} w={120} r={60} />
        <g className="damage">
          <path d={`M892 ${Y - 60}l14 26-18 20 22 24-16 22 12 28`} fill="none" stroke="#ff7a33" strokeWidth="7" />
        </g>
        <rect className="hit" x="842" y="130" width="116" height="180" />
      </g>

      <path d={`M0 ${Y}H1200`} stroke="#8bd896" strokeWidth="1.5" strokeDasharray="34 7 6 7" opacity=".55" />
    </svg>
  );
}

export function Diagnosis() {
  const [picked, setPicked] = useState(ZONES[2].id);
  const zone = ZONES.find((z) => z.id === picked)!;
  const service = SERVICES.find((s) => s.slug === zone.slug)!;

  return (
    <section className="diagnosis">
      <div className="wrap">
        <div className="diagnosis-head">
          <h2>¿Qué le pasó a tu pieza?</h2>
          <p>Elige el daño y mira cómo se recupera.</p>
        </div>
        <p className="damage-word" key={zone.id} aria-hidden="true">{zone.label}</p>
        <div className="part-window">
          <div className="part-pan" style={{ "--x": zone.x / 1200 } as React.CSSProperties}>
            <PartDrawing fixed={picked} onPick={setPicked} />
          </div>
        </div>
        <fieldset className="damage-list">
          <legend className="sr-only">Tipo de daño</legend>
          {ZONES.map((z) => (
            <label key={z.id}>
              <input type="radio" name="dano" value={z.id} checked={picked === z.id} onChange={() => setPicked(z.id)} />
              <span>{z.label}</span>
            </label>
          ))}
        </fieldset>
        <div className="diagnosis-result">
          <div aria-live="polite">
            <h3>{service.title}</h3>
            <p>{zone.text}</p>
          </div>
          <div className="diagnosis-act">
            <Link href={`/contacto?servicio=${service.slug}`} className="btn btn-green">Cotizar esta reparación</Link>
            <p>Dibujo orientativo. El trabajo se define al revisar tu pieza.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
