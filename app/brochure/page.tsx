import type { Metadata } from "next";
import Image from "next/image";
import {
  ABBREVIATION_NAME, ABOUT_DATA, ADRESS, CUSTOMERS, EMAIL, MACHINES_DATA, MATERIALS_DATA,
  PIECES_DATA, SCHEDULE, SERVICES, YEARS_OF_EXPERIENCE,
} from "@/constants";
import { PHONE_DISPLAY, whatsappUrl } from "@/lib/contact";
import "./brochure.css";

/** Fuente del PDF: `npm run brochure` imprime esta página en public/brochure-frecmec.pdf. */
export const metadata: Metadata = {
  title: "Brochure",
  robots: { index: false, follow: false },
};

function ServicePage({ title, items }: { title: string; items: typeof SERVICES }) {
  return (
    <section className="sheet sheet-steel">
      <h2>{title}</h2>
      <div className="b-shaft">
        {items.map((s) => (
          <div key={s.id} style={{ height: `${s.diameter}%` }}>
            <Image src={s.images[0].src} alt="" fill unoptimized sizes="720px" loading="eager" style={{ objectPosition: s.focus }} />
          </div>
        ))}
      </div>
      <div className="b-services">
        {items.map((s) => (
          <div key={s.id}>
            <h3>{s.title}</h3>
            <p>{s.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function BrochurePage() {
  return (
    <div className="brochure">
      <section className="sheet sheet-blue b-cover">
        <Image className="b-logo" src="/logo/logo-invert.png" alt={ABBREVIATION_NAME} width={698} height={358} sizes="400px" loading="eager" />
        <h1>Fabricamos y recuperamos piezas de máquina</h1>
        <div className="b-cover-photo">
          <Image src="/services/5/image10.jpeg" alt="" fill unoptimized sizes="1200px" loading="eager" />
        </div>
      </section>

      <section className="sheet sheet-white b-about">
        <div>
          <h2>Un taller para que tu máquina siga trabajando</h2>
          <p className="b-years">{YEARS_OF_EXPERIENCE} años de experiencia</p>
          <p>{ABOUT_DATA.description}</p>
          <h3>Misión</h3>
          <p>{ABOUT_DATA.mission}</p>
          <h3>Visión</h3>
          <p>{ABOUT_DATA.vision}</p>
        </div>
        <div className="b-about-photo">
          <Image src="/services/7/image15.jpeg" alt="" fill unoptimized sizes="1200px" loading="eager" />
        </div>
      </section>

      <ServicePage title="Mecanizado, mantenimiento y recuperación" items={SERVICES.slice(0, 5)} />
      <ServicePage title="Fabricación, metalizado, soldadura y suministros" items={SERVICES.slice(5)} />

      <section className="sheet sheet-green">
        <h2>Piezas que salen del taller</h2>
        <p className="b-pieces">{PIECES_DATA.map((p) => <span key={p}>{p} </span>)}</p>
        <div className="b-columns">
          <div>
            <h3>Materiales que mecanizamos</h3>
            <p>{MATERIALS_DATA.map((m, i) => (i ? m.toLowerCase() : m)).join(", ")}.</p>
          </div>
          <div>
            <h3>Maquinaria</h3>
            <ul>
              {MACHINES_DATA.map((m) => <li key={m.name}>{m.name}{m.spec && `, ${m.spec}`}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="sheet sheet-blue b-contact">
        <h2>Mándanos una foto de la pieza</h2>
        <div className="b-columns">
          <div>
            <p className="b-phone"><a href={whatsappUrl("Hola FRECMEC, vi su brochure y quisiera cotizar una pieza.")}>WhatsApp {PHONE_DISPLAY}</a></p>
            <p><a href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
            <p><a href="https://www.frecmec.com">www.frecmec.com</a></p>
            <p>{ADRESS}</p>
            {SCHEDULE.map((s) => <p key={s.days}>{s.days}, {s.hours}</p>)}
          </div>
          <div>
            <h3>Empresas que confían en nosotros</h3>
            <ul>{CUSTOMERS.map((c) => <li key={c.name}>{c.name}</li>)}</ul>
          </div>
        </div>
      </section>
    </div>
  );
}
