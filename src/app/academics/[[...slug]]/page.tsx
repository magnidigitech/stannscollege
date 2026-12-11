import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildProgramJsonLd,
  buildSeoMetadata,
  resolveAcademicsSeo,
} from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";
import AcademicsClient from "./AcademicsClient";

interface PageProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolveAcademicsSeo(slug));
}

export default async function AcademicsDynamicPage({ params }: PageProps) {
  const { slug } = await params;
  const seo = resolveAcademicsSeo(slug);
  const subItem = slug?.[1] || "";
  const hasVisibleH1 =
    slug?.[0] === "departments" ||
    seo.path.startsWith("/academics/departments") ||
    [
      "undergraduate-programmes",
      "postgraduate-programmes",
      "academic-calendar",
      "timetables",
      "academic-regulations",
    ].includes(subItem);

  const jsonLd: Array<Record<string, unknown>> = [
    buildBreadcrumbJsonLd(seo.breadcrumbs),
  ];

  if (seo.programType) {
    jsonLd.push(
      buildProgramJsonLd({
        name: seo.h1,
        description: seo.description,
        path: seo.canonicalOverride || seo.path,
        credential:
          seo.programType === "PG"
            ? "Postgraduate Degree (ANU / AICTE)"
            : "Undergraduate Honours Degree (ANU)",
      })
    );
  }

  return (
    <>
      <SeoJsonLd data={jsonLd} />
      {!hasVisibleH1 && <SeoHiddenH1 title={seo.h1} />}
      <AcademicsClient slug={slug} />
    </>
  );
}
