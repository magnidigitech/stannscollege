import React from "react";
import { Metadata } from "next";
import AdmissionsClientPortal from "@/components/admissions/AdmissionsClientPortal";
import { getAdmissionsPortalData } from "@/lib/sanity";
import { buildBreadcrumbJsonLd, buildSeoMetadata, resolveAdmissionsSeo } from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";

interface AdmissionsPageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

export async function generateMetadata({ params }: AdmissionsPageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolveAdmissionsSeo(slug));
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

export function generateStaticParams() {
  const slugs = [
    // Subpage & Canonical Sections
    "programmes-eligibility",
    "programmes-offered",
    "eligibility-criteria",
    "admission-policy-process",
    "prospectus-brochures",
    "admission-desk",
    "admission-information",

    // Backward-compatible & friendly aliases
    "programmes",
    "intake",
    "eligibility",
    "policy-process",
    "process",
    "prospectus",
    "brochures",
    "desk",
    "contact",
    "information",
    "records",
    "fee-structure",
    "scholarships-freeships",
    "student-handbook",
    "admission-statistics",
    "guidelines",
    "procedure",
    "rules-regulations",
  ];

  return [{ slug: [] }, ...slugs.map((slug) => ({ slug: [slug] }))];
}

export default async function AdmissionsPage({ params }: AdmissionsPageProps) {
  const resolvedParams = await params;
  const activeSlug = resolvedParams?.slug?.[0] || "";

  // Fetch dynamic admissions portal data from Sanity
  const portalData = await getAdmissionsPortalData();
  const seo = resolveAdmissionsSeo(resolvedParams?.slug);

  return (
    <div className="bg-[#f8fafc] min-h-screen animate-fadeIn select-none">
      <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
      <SeoHiddenH1 title={seo.h1} />
      <AdmissionsClientPortal activeSlug={activeSlug} initialData={portalData} />
    </div>
  );
}

