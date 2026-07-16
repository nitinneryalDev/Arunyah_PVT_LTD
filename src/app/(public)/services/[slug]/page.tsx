import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMPANY } from "@/config/company";
import { SECTORS } from "@/lib/data";
import SectorPageClient from "./SectorPageClient";

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

function getSectorBySlug(slug: string) {
  return SECTORS.find((sector) => sector.slug === slug);
}

export function generateStaticParams() {
  return SECTORS.map((sector) => ({ slug: sector.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const sector = getSectorBySlug(slug);

  if (!sector) {
    return {
      title: `Service Not Found | ${COMPANY.name}`,
    };
  }

  return {
    title: `${sector.name} | ${COMPANY.fullName}`,
    description: sector.description,
    alternates: {
      canonical: `/services/${slug}`,
    },
    openGraph: {
      title: `${sector.name} | ${COMPANY.fullName}`,
      description: sector.description,
      images: [sector.image],
    },
  };
}

export default async function SectorPage({ params }: ServicePageProps) {
  const { slug } = await params;

  if (!getSectorBySlug(slug)) {
    notFound();
  }

  return <SectorPageClient slug={slug} />;
}
