import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildSeoMetadata, SEO_ROUTES } from "@/lib/seo";
import { SeoJsonLd } from "@/components/seo/SeoJsonLd";

export const metadata: Metadata = buildSeoMetadata(SEO_ROUTES["/mandatory-disclosures"]);

export default function MandatoryDisclosuresLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SeoJsonLd
        data={buildBreadcrumbJsonLd(SEO_ROUTES["/mandatory-disclosures"].breadcrumbs)}
      />
      {children}
    </>
  );
}
