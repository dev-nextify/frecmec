import Image from "next/image";
import Link from "next/link";
import { ABBREVIATION_NAME, ADRESS, BROCHURE_URL, EMAIL, GOOGLE_MAPS_URL, NAV_LINKS, SERVICES } from "@/constants";
import { PHONE_DISPLAY, PHONE_INTL } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <Image src="/logo/logo-invert.png" alt={ABBREVIATION_NAME} width={698} height={358} sizes="220px" />
          <address>
            <a href={GOOGLE_MAPS_URL} target="_blank" rel="noopener noreferrer">{ADRESS}</a>
            <a href={`tel:+${PHONE_INTL}`}>{PHONE_DISPLAY}</a>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </address>
        </div>
        <nav className="footer-services" aria-label="Servicios">
          {SERVICES.map((s) => (
            <Link key={s.id} href={`/servicios/${s.slug}`}>{s.title}</Link>
          ))}
        </nav>
        <nav className="footer-pages" aria-label="Páginas">
          <Link href="/">Inicio</Link>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
          <a href={BROCHURE_URL} target="_blank" rel="noopener">Brochure (PDF)</a>
        </nav>
      </div>
      <div className="wrap footer-legal">
        <p>&copy; {new Date().getFullYear()} {ABBREVIATION_NAME}. Todos los derechos reservados.</p>
        <p>Desarrollado por Nextify Web</p>
      </div>
    </footer>
  );
}
