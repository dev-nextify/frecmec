import Link from "next/link";
import { WhatsAppIcon } from "./WhatsAppButton";
import { BROCHURE_URL } from "@/constants";
import { whatsappUrl } from "@/lib/contact";

export function QuoteBand() {
  return (
    <section className="quote-band">
      <div className="wrap">
        <h2>Mándanos una foto de la pieza</h2>
        <div>
          <p>Si tienes el plano o las medidas, envíalos también. Con eso podemos empezar tu cotización.</p>
          <div className="actions">
            <a
              href={whatsappUrl("Hola FRECMEC, quisiera cotizar una pieza. Les envío la foto:")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-green"
            >
              <WhatsAppIcon />
              Escribir por WhatsApp
            </a>
            <Link href="/contacto" className="link">Llenar el formulario</Link>
            <a href={BROCHURE_URL} className="link" target="_blank" rel="noopener">Ver brochure en PDF</a>
          </div>
        </div>
      </div>
    </section>
  );
}
