import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSeoMetadata, SEO_ROUTES } from "@/lib/seo";
import { SeoJsonLd } from "@/components/seo/SeoJsonLd";

export const metadata: Metadata = buildSeoMetadata(SEO_ROUTES["/notices"]);

export default function NoticesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(SEO_ROUTES["/notices"].breadcrumbs)} />
      {children}
    </>
  );
}
