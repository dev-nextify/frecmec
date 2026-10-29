import { SERVICES } from "@/constants";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PageHeader } from "@/components/organisms/PageHeader";
import Container from "@/components/ui/container";
import { Text } from "@/components/ui/text";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { SmartPhone01Icon } from "hugeicons-react";
import { Separator } from "@/components/ui/separator";
import { ServiceGallery } from "@/components/organisms/ServiceGallery";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "Servicio no encontrado",
    };
  }

  const imageUrl = service.images && service.images.length > 0
    ? service.images[0]
    : "https://www.frecmec.com/logo/logo-square.png";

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

  const service = SERVICES.find((s) => s.slug === slug);

  if (!service) {
    notFound();
  }

  // Si no hay imágenes, usamos un placeholder. Si hay una o más, usamos esas.
  const images = service.images && service.images.length > 0
    ? service.images
    : ["https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=2070&auto=format&fit=crop"];

  return (
    <>
      <PageHeader
        title={service.title}
        description="Conoce más detalles sobre este servicio y cómo podemos ayudarte a optimizar tus procesos."
      />
      <section className="py-24 bg-background">
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Galería adaptable y dinámica */}
            <div className="w-full">
              <ServiceGallery images={images} title={service.title} />
            </div>
            <div className="flex flex-col gap-6">
              <div>
                <Text variant="h2">{service.title}</Text>
                <Text variant="p" >{service.description}</Text>
              </div>


              <Separator />

              <div className="grid gap-5">
                <Text variant="large">¿Necesitas cotizar este servicio?</Text>
                <Text variant="p" className="mt-0!" >Déjanos tus datos o contáctanos directamente para brindarte una asesoría personalizada y un presupuesto a la medida.</Text>
                <Link href={`/contacto?servicio=${slug}`}>
                  <Button size="lg" className="w-fit">
                    <SmartPhone01Icon />
                    Cotizar {service.title}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}
