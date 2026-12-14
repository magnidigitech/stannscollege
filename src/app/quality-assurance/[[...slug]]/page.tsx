import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSeoMetadata, resolveQaSeo } from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";
import { getQualityAssuranceData } from "@/lib/sanity";
import QualityAssuranceClient from "./QualityAssuranceClient";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolveQaSeo(slug));
}

export default async function QualityAssurancePage({ params }: PageProps) {
  const { slug } = await params;
  const seo = resolveQaSeo(slug);
  const initialData = await getQualityAssuranceData();

  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
      <SeoHiddenH1 title={seo.h1} />
      <QualityAssuranceClient slug={slug} initialData={initialData} />
    </>
  );
}
