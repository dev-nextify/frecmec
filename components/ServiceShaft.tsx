"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SERVICES } from "@/constants";

/**
 * Eje torneado hecho con fotos del taller: cada tramo es un servicio y su
 * "diámetro" viene de SERVICES[].diameter. El tramo elegido se ensancha.
 */
export function ServiceShaft({ initial = 4 }: { initial?: number }) {
  const [active, setActive] = useState(initial);
  const track = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const service = SERVICES[active];

  // En teléfonos el eje se desliza: el tramo abierto siempre queda centrado.
  // Se calcula con las medidas finales porque el ancho aún está en transición.
  useEffect(() => {
    const el = track.current;
    if (!el || getComputedStyle(el).overflowX !== "auto") return;
    const closed = 3.75 * parseFloat(getComputedStyle(document.documentElement).fontSize);
    const open = 0.62 * window.innerWidth;
    const still = first.current || matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: active * closed - (el.clientWidth - open) / 2, behavior: still ? "auto" : "smooth" });
    first.current = false;
  }, [active]);

  return (
    <div className="shaft">
      <div className="shaft-track" ref={track} role="group" aria-label="Elige un servicio">
        {SERVICES.map((s, i) => (
          <button
            key={s.id}
            type="button"
            className="shaft-seg"
            style={{ "--d": `${s.diameter}%`, "--i": Math.abs(i - initial) } as React.CSSProperties}
            aria-pressed={i === active}
            aria-label={s.title}
            onClick={() => setActive(i)}
            onFocus={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
          >
            <Image
              src={s.images[0].src}
              alt=""
              fill
              sizes="(max-width: 760px) 460px, 720px"
              loading={i === initial ? "eager" : "lazy"}
              fetchPriority={i === initial ? "high" : "auto"}
              style={{ objectPosition: s.focus }}
            />
          </button>
        ))}
      </div>
      <div className="wrap shaft-caption" aria-live="polite">
        <h2>{service.title}</h2>
        <p>{service.description}</p>
        <Link href={`/servicios/${service.slug}`} className="link">
          Ver este servicio
        </Link>
      </div>
    </div>
  );
}
