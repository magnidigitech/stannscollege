import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSeoMetadata, SEO_ROUTES } from "@/lib/seo";
import { SeoJsonLd } from "@/components/seo/SeoJsonLd";

export const metadata: Metadata = buildSeoMetadata(SEO_ROUTES["/naac-peer-team"]);

export default function NaacPeerTeamLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(SEO_ROUTES["/naac-peer-team"].breadcrumbs)} />
      {children}
    </>
  );
}
