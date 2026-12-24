"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ABBREVIATION_NAME, BROCHURE_URL, NAV_LINKS, SERVICES } from "@/constants";

export function Header() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const mobileMenu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (!servicesOpen) return;
    const onPointer = (e: PointerEvent) => {
      if (!dropdown.current?.contains(e.target as Node)) setServicesOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setServicesOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [servicesOpen]);

  const current = (href: string) => (pathname === href ? "page" : undefined);
  const closeMobile = () => mobileMenu.current?.close();

  return (
    <header className="header">
      <div className="wrap header-row">
        <Link href="/" className="header-logo" aria-label={`${ABBREVIATION_NAME}, inicio`}>
          <Image src="/logo/logo-invert.png" alt="" width={698} height={358} sizes="140px" loading="eager" />
        </Link>

        <nav className="header-nav" aria-label="Principal">
          <div
            className="dropdown"
            ref={dropdown}
            onBlur={(e) => {
              if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setServicesOpen(false);
            }}
          >
            <button
              ref={trigger}
              type="button"
              className="nav-link"
              aria-expanded={servicesOpen}
              aria-controls="menu-servicios"
              data-current={pathname.startsWith("/servicios") || undefined}
              onClick={() => setServicesOpen((open) => !open)}
            >
              Servicios
              <svg viewBox="0 0 12 8" width="11" aria-hidden="true">
                <path d="M1 1.5 6 6.5l5-5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
            <div id="menu-servicios" className="dropdown-panel" hidden={!servicesOpen}>
              <ul>
                {SERVICES.map((s) => (
                  <li key={s.id}>
                    <Link
                      href={`/servicios/${s.slug}`}
                      aria-current={current(`/servicios/${s.slug}`)}
                      onClick={() => setServicesOpen(false)}
                    >
                      {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/servicios" className="dropdown-all" onClick={() => setServicesOpen(false)}>
                Ver todos los servicios
              </Link>
            </div>
          </div>
          {NAV_LINKS.slice(1).map((l) => (
            <Link key={l.href} href={l.href} className="nav-link" aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
          <a href={BROCHURE_URL} className="nav-link" target="_blank" rel="noopener">Brochure</a>
          <Link href="/contacto" className="btn btn-green">Cotizar pieza</Link>
        </nav>

        <button type="button" className="menu-open" onClick={() => mobileMenu.current?.showModal()}>
          Menú
        </button>
      </div>

      <dialog ref={mobileMenu} className="mobile-menu" aria-label="Menú">
        <div className="mobile-menu-top">
          <Image src="/logo/logo-invert.png" alt={ABBREVIATION_NAME} width={698} height={358} sizes="140px" />
          <button type="button" className="menu-open" onClick={closeMobile}>Cerrar</button>
        </div>
        <nav aria-label="Menú móvil">
          <Link href="/" onClick={closeMobile} aria-current={current("/")}>Inicio</Link>
          {NAV_LINKS.map((l) => (
            <Link key={l.href} href={l.href} onClick={closeMobile} aria-current={current(l.href)}>
              {l.label}
            </Link>
          ))}
          <a href={BROCHURE_URL} onClick={closeMobile} target="_blank" rel="noopener">Brochure</a>
        </nav>
        <ul>
          {SERVICES.map((s) => (
            <li key={s.id}>
              <Link href={`/servicios/${s.slug}`} onClick={closeMobile}>{s.title}</Link>
            </li>
          ))}
        </ul>
        <Link href="/contacto" className="btn btn-green" onClick={closeMobile}>Cotizar pieza</Link>
      </dialog>
    </header>
  );
}
