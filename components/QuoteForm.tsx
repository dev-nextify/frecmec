"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { SERVICES } from "@/constants";
import { whatsappUrl } from "@/lib/contact";

export function QuoteForm() {
  const slug = useSearchParams().get("servicio");
  const preset = SERVICES.find((s) => s.slug === slug)?.title ?? "";
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const line = (label: string, key: string) => {
      const value = String(data.get(key) ?? "").trim();
      return value ? `*${label}:* ${value}\n` : "";
    };
    const url = whatsappUrl(
      "Hola FRECMEC, quisiera una cotización.\n\n" +
        line("Nombre", "name") +
        line("Empresa", "company") +
        line("Correo", "email") +
        line("Teléfono", "phone") +
        line("Servicio", "service") +
        `\n${String(data.get("message") ?? "").trim()}`,
    );
    window.open(url, "_blank", "noopener");
    setSentUrl(url);
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="field field-wide">
        <label htmlFor="message">¿Qué pieza necesitas?</label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          aria-describedby="message-help"
          placeholder="Ej. Eje de 60 mm con el asiento del rodamiento gastado"
        />
        <p id="message-help">Las fotos y el plano los adjuntas luego en el chat de WhatsApp.</p>
      </div>
      <div className="field field-wide">
        <label htmlFor="service">Servicio</label>
        <select id="service" name="service" defaultValue={preset} key={preset}>
          <option value="">No estoy seguro</option>
          {SERVICES.map((s) => (
            <option key={s.id}>{s.title}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="name">Nombre</label>
        <input id="name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="company">Empresa (opcional)</label>
        <input id="company" name="company" autoComplete="organization" />
      </div>
      <div className="field">
        <label htmlFor="phone">Teléfono (opcional)</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <div className="field">
        <label htmlFor="email">Correo (opcional)</label>
        <input id="email" name="email" type="email" autoComplete="email" />
      </div>
      <button type="submit" className="btn btn-blue field-wide">Continuar en WhatsApp</button>
      <p className="form-status field-wide" role="status">
        {sentUrl && (
          <>
            Tu mensaje está listo en WhatsApp; falta que lo envíes ahí. ¿No se abrió?{" "}
            <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="link">Abrir WhatsApp</a>
          </>
        )}
      </p>
    </form>
  );
}
