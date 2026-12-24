import type { Metadata } from "next";
import { Suspense } from "react";
import { QuoteForm } from "@/components/QuoteForm";
import { ADRESS, EMAIL, GOOGLE_MAPS_URL, SCHEDULE } from "@/constants";
import { PHONE_DISPLAY, PHONE_INTL } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Ponte en contacto con FRECMEC S.A.C. Solicita una cotización, asesoría técnica o resuelve cualquier duda sobre nuestros servicios metalmecánicos.",
  openGraph: {
    title: "Contacto | FRECMEC S.A.C",
    description: "Ponte en contacto con FRECMEC S.A.C. Solicita una cotización o asesoría técnica.",
  },
};

export default function ContactoPage() {
  return (
    <>
      <section className="contact">
        <div className="wrap contact-grid">
          <div className="contact-info">
            <h1>Cotiza tu pieza</h1>
            <p>Cuéntanos qué necesitas y sigue la conversación por WhatsApp.</p>
            <dl>
              <div><dt>Teléfono</dt><dd><a href={`tel:+${PHONE_INTL}`}>{PHONE_DISPLAY}</a></dd></div>
              <div><dt>Correo</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
              <div>
                <dt>Horario</dt>
                {SCHEDULE.map((s) => <dd key={s.days}>{s.days}, {s.hours}</dd>)}
              </div>
            </dl>
          </div>
          <Suspense fallback={<div className="form form-loading">Cargando formulario…</div>}>
            <QuoteForm />
          </Suspense>
        </div>
      </section>
      <section className="visit">
        <div className="wrap">
          <h2>Trae la pieza al taller</h2>
          <p>
            {ADRESS}.{" "}
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer" className="link">Abrir en Google Maps</a>
          </p>
        </div>
        <iframe
          title="Mapa del taller en Ate"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d300.1230919890141!2d-76.84657378361463!3d-12.005403531254213!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105c26f0078c629%3A0xce00b08da4e4c9d2!2sEJM%20Cardenas%20SAC!5e1!3m2!1ses!2spe!4v1783575082702!5m2!1ses!2spe"
          allowFullScreen
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </section>
    </>
  );
}
