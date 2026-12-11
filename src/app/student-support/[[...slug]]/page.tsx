import React from "react";
import { Metadata } from "next";
import StudentSupportClientPortal from "@/components/student-support/StudentSupportClientPortal";
import {
  getStudentSupportImages,
  getStudentSupportDocuments,
  getUniversityRankHolders,
  getStudentSupportPortalData,
} from "@/lib/sanity";
import { buildBreadcrumbJsonLd, buildSeoMetadata, resolveStudentSupportSeo } from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";

export const dynamic = "force-dynamic";
export const revalidate = 0;

interface StudentSupportPageProps {
  params: Promise<{
    slug?: string[];
  }>;
}

export async function generateMetadata({ params }: StudentSupportPageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolveStudentSupportSeo(slug));
}

export default async function StudentSupportPage({ params }: StudentSupportPageProps) {
  // Await the async params as required by Next.js 15+
  const resolvedParams = await params;
  
  // Current selected slug parameter (if any)
  const activeSlug = resolvedParams?.slug?.[0] || "";

  // Fetch images, documents, rank holders, and dynamic portal data from Sanity
  const [sanityData, sanityDataOld, sanityFiles, sanityFilesOld, rankHolders, portalData] = await Promise.all([
    getStudentSupportImages(activeSlug),
    activeSlug === "sports-games" ? getStudentSupportImages("sports-cultural-achievements") : Promise.resolve(null),
    getStudentSupportDocuments(activeSlug),
    activeSlug === "sports-games" ? getStudentSupportDocuments("sports-infrastructure") : Promise.resolve(null),
    activeSlug === "academic-achievements" ? getUniversityRankHolders() : Promise.resolve([]),
    getStudentSupportPortalData(),
  ]);

  const galleryImages = [
    ...(sanityData?.images || []),
    ...(sanityDataOld?.images || [])
  ];

  const studentSupportData = {
    policyUrl: sanityFiles?.policyUrl || sanityFilesOld?.policyUrl || null,
    reports: [
      ...(sanityFiles?.reports || []),
      ...(sanityFilesOld?.reports || [])
    ]
  };

  const seo = resolveStudentSupportSeo(resolvedParams?.slug);

  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
      <SeoHiddenH1 title={seo.h1} />
      <StudentSupportClientPortal
        activeSlug={activeSlug}
        galleryImages={galleryImages}
        studentSupportData={studentSupportData}
        rankHolders={rankHolders}
        initialSections={[]}
        portalData={portalData}
      />
    </>
  );
}


