import type { Metadata } from "next";
import { OG_IMAGES } from "@/lib/seo";

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://www.uvarq.com";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Ponte en contacto con UVA Arquitectura. Escríbenos por WhatsApp, email o redes sociales. Estamos listos para ayudarte con tu proyecto.",
  openGraph: {
    title: "Contacto | UVA Arquitectura",
    description:
      "Contáctanos para consultoría, diplomados o servicios de arquitectura.",
    url: `${BASE_URL}/contacto`,
    type: "website",
    images: OG_IMAGES,
  },
  twitter: {
    card: "summary_large_image",
    title: "Contacto | UVA Arquitectura",
    description: "Contáctanos para consultoría, diplomados o servicios.",
    images: OG_IMAGES,
  },
  alternates: { canonical: `${BASE_URL}/contacto` },
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
