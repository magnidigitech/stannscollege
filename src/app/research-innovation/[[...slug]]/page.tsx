import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSeoMetadata, resolveResearchSeo } from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";
import { getResearchData } from "@/lib/sanity";
import ResearchInnovationClient from "./ResearchInnovationClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolveResearchSeo(slug));
}

export default async function ResearchInnovationPage({ params }: PageProps) {
  const { slug } = await params;
  const seo = resolveResearchSeo(slug);
  const initialData = await getResearchData();

  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
      <SeoHiddenH1 title={seo.h1} />
      <ResearchInnovationClient initialData={initialData} targetSlug={slug?.[0] || ""} />
    </>
  );
}
