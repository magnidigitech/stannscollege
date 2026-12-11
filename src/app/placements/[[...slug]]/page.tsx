import PlacementsClientPortal from "@/components/placements/PlacementsClientPortal";
import { Metadata } from "next";
import { getPlacementSections, getPlacementsImages, getPlacementsSingletonData, getPlacementYearlyStats } from "@/lib/sanity";
import { buildBreadcrumbJsonLd, buildSeoMetadata, resolvePlacementsSeo } from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolvePlacementsSeo(slug));
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

export function generateStaticParams() {
  const slugs = [
    // 9 Canonical Sections from 8.Placements & Industry Linkages.docx
    "about-cell",
    "placements-recruitment",
    "apssdc",
    "skill-development-areas",
    "internships-industry-exposure",
    "competitive-exam-coaching",
    "industry-professional-engagement",
    "mous",
    "international-collaborations-global-engagement",

    // Backward-compatible aliases
    "annual-reports",
    "placement-statistics",
    "recruitment-drives",
    "skill-development",
    "soft-skills",
    "internships-exposure",
    "competitive-coaching",
    "career-guidance",
    "entrepreneurship",
    "placement-partnerships",
    "capacity-building",
    "alumni-support",
    "training-calendar",
    "industry-partnerships",
    "internships-apprenticeships",
    "mous-agreements",
    "mou-activities",
    "csr-initiatives",
    "industry-placement-partnerships",
    "certifications",
    "expert-lectures",
    "industrial-visits",
    "skill-training",
    "employability-activities",
    "international-collaborations",
    "internationalization-policy",
    "accreditations-memberships",
    "global-alumni",
    "global-research",
    "student-faculty-exchange",
    "webinars-conferences",
    "cross-cultural-learning"
  ];
  return slugs.map(slug => ({ slug: [slug] }));
}

export default async function PlacementsPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const resolvedParams = await params;
  const activeSlug = resolvedParams.slug?.[0] || "";
  
  const [placementSections, placementsImagesData, placementsData, placementYearlyStats] = await Promise.all([
    getPlacementSections(),
    getPlacementsImages(activeSlug || "about-cell"),
    getPlacementsSingletonData(),
    activeSlug === "placement-statistics" || activeSlug === "placements-recruitment" ? getPlacementYearlyStats() : Promise.resolve([])
  ]);
  
  const galleryImages = placementsImagesData?.images || [];
  const seo = resolvePlacementsSeo(resolvedParams?.slug);

  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
      <SeoHiddenH1 title={seo.h1} />
      <PlacementsClientPortal
        activeSlug={activeSlug}
        initialSections={placementSections}
        galleryImages={galleryImages}
        placementsData={placementsData}
        placementYearlyStats={placementYearlyStats}
      />
    </>
  );
}
