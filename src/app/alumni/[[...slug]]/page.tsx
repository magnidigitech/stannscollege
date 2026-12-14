import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSeoMetadata, resolveAlumniSeo } from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";
import { getAlumniData, getAlumniGallery } from "@/lib/sanity";
import AlumniClient from "./AlumniClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolveAlumniSeo(slug));
}

export default async function AlumniPage({ params }: PageProps) {
  const { slug } = await params;
  const seo = resolveAlumniSeo(slug);
  const [initialData, initialGallery] = await Promise.all([
    getAlumniData(),
    getAlumniGallery(),
  ]);

  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
      <SeoHiddenH1 title={seo.h1} />
      <AlumniClient
        initialData={initialData}
        initialGallery={initialGallery}
        targetSlug={slug?.[0] || ""}
      />
    </>
  );
}
