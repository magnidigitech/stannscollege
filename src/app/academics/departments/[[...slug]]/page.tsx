import type { Metadata } from "next";
import AcademicsDynamicPage from "@/app/academics/[[...slug]]/page";
import { buildSeoMetadata, resolveAcademicsSeo } from "@/lib/seo";

interface DepartmentCatchAllProps {
  params: Promise<{ slug?: string[] }>;
}

export async function generateMetadata({
  params,
}: DepartmentCatchAllProps): Promise<Metadata> {
  const resolved = await params;
  const subSlug = resolved?.slug || [];
  return buildSeoMetadata(resolveAcademicsSeo(["departments", ...subSlug]));
}

export default async function DepartmentCatchAllPage({
  params,
}: DepartmentCatchAllProps) {
  const resolved = await params;
  const subSlug = resolved?.slug || [];

  const syntheticParams = Promise.resolve({
    slug: ["departments", ...subSlug],
  });

  return <AcademicsDynamicPage params={syntheticParams} />;
}
