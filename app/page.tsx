import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Customers } from "@/components/Customers";
import { Diagnosis } from "@/components/Diagnosis";
import { LatheHero } from "@/components/LatheHero";
import { QuoteBand } from "@/components/QuoteBand";
import { ServiceShaft } from "@/components/ServiceShaft";
import { ABOUT_DATA, MACHINES_DATA, MATERIALS_DATA, PIECES_DATA, YEARS_OF_EXPERIENCE } from "@/constants";

export const metadata: Metadata = {
  title: "Inicio",
  description:
    "Descubre nuestras soluciones integrales en metalmecánica: fabricación, recuperación y reparación de componentes mecánicos industriales.",
};

/** Tamaño de cada nombre: apilados y centrados dibujan el perfil de un eje. */
const WORD_SIZES = [12, 6.2, 9, 14, 7, 9.6, 13, 6, 11, 7.6, 10];

export default function Home() {
  return (
    <>
      <LatheHero />

      <section className="services-home">
        <h2 className="wrap display">Nueve servicios, un mismo eje</h2>
        <ServiceShaft />
      </section>

      <Diagnosis />

      <section className="routes" aria-label="Dos formas de trabajar">
        <article>
          <div className="routes-photo">
            <Image
              src="/services/7/image15.jpeg"
              alt="Cilindro de acero controlado con dos relojes comparadores sobre la mesa de una máquina"
              fill
              sizes="(max-width: 760px) 100vw, 60vw"
            />
          </div>
          <h2>Si tienes el plano, la fabricamos</h2>
          <p>Hacemos repuestos industriales de acuerdo al plano, según lo que pide cada proyecto.</p>
          <Link href="/servicios/fabricacion-metalmecanica" className="link">Ver fabricación</Link>
        </article>
        <article>
          <div className="routes-photo">
            <Image
              src="/services/8/image19.jpeg"
              alt="Dos tapas de fundición con el alojamiento central recién mecanizado"
              fill
              sizes="(max-width: 760px) 100vw, 340px"
            />
          </div>
          <h2>Si está gastada, la recuperamos</h2>
          <p>Restauramos piezas desgastadas o fracturadas con injertos, metalizado y mecanizado.</p>
          <Link href="/servicios/recuperacion-de-componentes" className="link">Ver recuperación</Link>
        </article>
      </section>

      <section className="pieces">
        <div className="wrap">
          <h2>Piezas que salen del taller</h2>
          <ul className="word-shaft">
            {PIECES_DATA.map((p, i) => (
              <li key={p} style={{ "--s": WORD_SIZES[i % WORD_SIZES.length] } as React.CSSProperties}>{p}</li>
            ))}
          </ul>
          <div className="pieces-materials">
            <h3>Materiales que mecanizamos</h3>
            <p>{new Intl.ListFormat("es").format(MATERIALS_DATA.map((m, i) => (i ? m.toLowerCase() : m)))}.</p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap machines">
          <div className="machines-photo">
            <Image
              src="/services/2/engranaje-helicoidal.jpeg"
              alt="Piñón helicoidal montado en la máquina de tallado"
              width={690}
              height={916}
              sizes="(max-width: 760px) 90vw, 480px"
            />
          </div>
          <div>
            <h2>Con qué trabajamos</h2>
            <dl className="machines-list">
              {MACHINES_DATA.map((m) => (
                <div key={m.name}>
                  <dt>{m.name}</dt>
                  {m.spec && <dd>{m.spec}</dd>}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="about-teaser">
        <div className="about-teaser-photo">
          <Image
            src="/services/4/image11.jpeg"
            alt="Módulo de rodillos industriales armado sobre un palet azul"
            fill
            sizes="(max-width: 760px) 100vw, 55vw"
          />
        </div>
        <div className="about-teaser-copy">
          <h2>También equipos de gran tamaño</h2>
          <p className="years">{YEARS_OF_EXPERIENCE} años de experiencia</p>
          <p>{ABOUT_DATA.description}</p>
          <Link href="/nosotros" className="link">Conocer el taller</Link>
        </div>
      </section>

      <Customers />
      <QuoteBand />
    </>
  );
}
