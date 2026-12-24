import type { Metadata } from "next";
import Image from "next/image";
import { Customers } from "@/components/Customers";
import { QuoteBand } from "@/components/QuoteBand";
import { ABOUT_DATA, YEARS_OF_EXPERIENCE } from "@/constants";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce nuestra misión y los valores que nos impulsan a ofrecer soluciones metalmecánicas con calidad y precisión.",
  openGraph: {
    title: "Sobre Nosotros | FRECMEC S.A.C",
    description:
      "Conoce nuestra misión y los valores que nos impulsan a ofrecer soluciones metalmecánicas con calidad y precisión.",
  },
};

export default function NosotrosPage() {
  return (
    <>
      <section className="us-opening">
        <div className="us-photo">
          <Image
            src="/services/5/image10.jpeg"
            alt="Eje largo girando en un torno verde, sujeto por una luneta"
            fill
            sizes="100vw"
            loading="eager"
            fetchPriority="high"
          />
        </div>
        <div className="wrap">
          <h1>Un taller para que tu máquina siga trabajando</h1>
          <div className="us-intro">
            <p className="years">{YEARS_OF_EXPERIENCE} años de experiencia</p>
            <p>{ABOUT_DATA.description}</p>
          </div>
        </div>
      </section>

      <section className="section">
        <dl className="wrap purpose">
          <div><dt>Misión</dt><dd>{ABOUT_DATA.mission}</dd></div>
          <div><dt>Visión</dt><dd>{ABOUT_DATA.vision}</dd></div>
          <div><dt>Objetivo</dt><dd>{ABOUT_DATA.aim}</dd></div>
        </dl>
      </section>

      <section className="values">
        <div className="wrap">
          <h2>Cómo trabajamos</h2>
          <ul>
            {ABOUT_DATA.values.map((v) => (
              <li key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Customers />
      <QuoteBand />
    </>
  );
}
