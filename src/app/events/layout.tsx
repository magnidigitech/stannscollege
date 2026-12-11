import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSeoMetadata, SEO_ROUTES } from "@/lib/seo";
import { SeoJsonLd } from "@/components/seo/SeoJsonLd";

export const metadata: Metadata = buildSeoMetadata(SEO_ROUTES["/events"]);

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(SEO_ROUTES["/events"].breadcrumbs)} />
      {children}
    </>
  );
}
