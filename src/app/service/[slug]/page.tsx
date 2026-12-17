import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES_CATALOG } from "@/data/servicesCatalog";
import { ServiceDetailView } from "@/components/ServiceDetailView";

export function generateStaticParams() {
  return Object.keys(SERVICES_CATALOG).map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_CATALOG[slug];

  if (!service) {
    return { title: "Service Not Found" };
  }

  return {
    title: `${service.title} | Services`,
    description: service.description,
    openGraph: {
      title: `${service.title} | Services | Mohammad Saquib`,
      description: service.description,
    },
    alternates: {
      canonical: `/service/${slug}`,
    },
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_CATALOG[slug];

  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}
