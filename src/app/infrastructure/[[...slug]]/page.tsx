import React from "react";
import { notFound } from "next/navigation";
import InfrastructureClientPortal from "@/components/infrastructure/InfrastructureClientPortal";
import { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSeoMetadata, resolveInfrastructureSeo } from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolveInfrastructureSeo(slug));
}

// Configure standard Static Param generation for pre-rendering!
export const dynamic = "force-static";
export const revalidate = 3600; // revalidate once per hour

const VALID_SLUGS = [
  "campus-buildings",
  "classrooms",
  "library",
  "ict-digital",
  "laboratories",
  "skill-development",
  "hostel",
  "canteen",
  "health-centre",
  "sports-games",
  "cultural-recreation",
  "safety-security",
  "green-campus",
  "inclusive-access"
];

export async function generateStaticParams() {
  // Create top-level root and individual sub-slugs paths with explicit typing
  const params: { slug: string[] }[] = [{ slug: [] }];
  VALID_SLUGS.forEach(s => {
    params.push({ slug: [s] });
  });
  return params;
}

export default async function InfrastructurePage({ params }: PageProps) {
  const resolvedParams = await params;
  const slugArray = resolvedParams?.slug || [];
  
  // Default to Section 1 "campus-buildings" if no slug is provided in root path
  const activeSlug = slugArray.length > 0 ? slugArray[0] : "campus-buildings";

  if (slugArray.length > 1 || (slugArray.length === 1 && !VALID_SLUGS.includes(activeSlug))) {
    notFound();
  }

  const seo = resolveInfrastructureSeo(slugArray);

  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
      <SeoHiddenH1 title={seo.h1} />
      <InfrastructureClientPortal activeSlug={activeSlug} />
    </>
  );
}
