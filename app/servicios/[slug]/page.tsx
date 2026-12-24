import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceGallery } from "@/components/ServiceGallery";
import { ServiceShaft } from "@/components/ServiceShaft";
import { SERVICES } from "@/constants";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Servicio no encontrado",
    };
  }

  const imageUrl = service.images[0].src;

  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: `${service.title} | FRECMEC S.A.C`,
      description: service.description,
      images: [
        {
          url: imageUrl,
          alt: service.title,
        }
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${service.title} | FRECMEC S.A.C`,
      description: service.description,
      images: [imageUrl],
    }
  };
}

export default async function ServiceDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = SERVICES.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();
  const service = SERVICES[index];

  return (
    <>
      <section className="service">
        <div className="wrap">
          <Link href="/servicios" className="link">Todos los servicios</Link>
          <h1>{service.title}</h1>
        </div>
        <div className="wrap service-grid">
          <div className="service-copy">
            <p>{service.description}</p>
            <Link href={`/contacto?servicio=${slug}`} className="btn btn-green">Cotizar este servicio</Link>
          </div>
          <ServiceGallery images={service.images} title={service.title} />
        </div>
      </section>
      <section className="service-more">
        <h2 className="wrap">Otros trabajos del taller</h2>
        <ServiceShaft initial={(index + 1) % SERVICES.length} />
      </section>
    </>
  );
}
