"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { Photo } from "@/constants";

export function ServiceGallery({ images, title }: { images: Photo[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  // La foto grande solo se monta con el visor abierto: cerrada quedaría como carga pendiente.
  const [open, setOpen] = useState(false);
  const step = (n: number) => setIndex((i) => (i + n + images.length) % images.length);
  const alt = (i: number) => (images.length > 1 ? `${title}, foto ${i + 1} de ${images.length}` : title);
  const big = images[index];

  return (
    <>
      <div className="gallery">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            aria-label={`Ampliar ${alt(i)}`}
            style={{ "--ratio": img.width / img.height, "--max": `${Math.round(img.width * 1.15)}px` } as React.CSSProperties}
            onClick={() => {
              setIndex(i);
              setOpen(true);
              dialog.current?.showModal();
            }}
          >
            <Image
              src={img.src}
              alt={alt(i)}
              width={img.width}
              height={img.height}
              sizes="(max-width: 760px) 90vw, 50vw"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </button>
        ))}
      </div>

      <dialog
        ref={dialog}
        className="lightbox"
        onClose={() => setOpen(false)}
        aria-label={`Fotos de ${title}`}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        onKeyDown={(e) => {
          if (images.length < 2) return;
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
      >
        {open && (
          <Image src={big.src} alt={alt(index)} width={big.width} height={big.height} sizes="95vw" loading="eager" />
        )}
        <div className="lightbox-bar">
          {images.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)}>Anterior</button>
              <button type="button" onClick={() => step(1)}>Siguiente</button>
            </>
          )}
          <button type="button" onClick={() => dialog.current?.close()}>Cerrar</button>
        </div>
      </dialog>
    </>
  );
}
