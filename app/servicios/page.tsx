import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { QuoteBand } from "@/components/QuoteBand";
import { SERVICES } from "@/constants";

export const metadata: Metadata = {
  title: "Servicios Generales",
  description:
    "Explora nuestra amplia gama de servicios: rectificado, torneado, fresado, soldadura y recuperación de componentes mecánicos.",
  openGraph: {
    title: "Nuestros Servicios | FRECMEC S.A.C",
    description: "Explora nuestra amplia gama de servicios y soluciones metalmecánicas.",
  },
};

export default function ServiciosPage() {
  return (
    <>
      <section className="opening">
        <div className="wrap opening-split">
          <h1>Nueve servicios, un solo taller</h1>
          <p>Desde rectificar un asiento hasta fabricar el repuesto completo. Entra al que necesites o cuéntanos el problema.</p>
        </div>
      </section>
      <section className="vshaft-section">
        <ul className="wrap vshaft">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <Link href={`/servicios/${s.slug}`}>
                <span className="vshaft-photo" style={{ "--d": `${s.diameter}%` } as React.CSSProperties}>
                  <Image
                    src={s.images[0].src}
                    alt=""
                    fill
                    sizes="(max-width: 760px) 200px, 440px"
                    loading={s.id < 4 ? "eager" : "lazy"}
                    style={{ objectPosition: s.focus }}
                  />
                </span>
                <span className="vshaft-text">
                  <h2>{s.title}</h2>
                  <span>{s.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <QuoteBand />
    </>
  );
}
