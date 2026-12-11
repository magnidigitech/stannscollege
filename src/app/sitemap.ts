import { MetadataRoute } from "next";
import { getAllFacultyProfiles } from "@/lib/sanity";
import { getSitemapEntries, SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = getSitemapEntries().map(
    (entry) => ({
      url: entry.path === "/" ? SITE_URL : `${SITE_URL}${entry.path}`,
      lastModified: now,
      changeFrequency: entry.changeFrequency || "monthly",
      priority: entry.priority ?? 0.7,
    })
  );

  // Include published Sanity faculty profile URLs
  let facultyRoutes: MetadataRoute.Sitemap = [];
  try {
    const profiles = await getAllFacultyProfiles();
    if (Array.isArray(profiles)) {
      facultyRoutes = profiles
        .filter((p: { slug?: string }) => p?.slug)
        .map((p: { slug: string }) => ({
          url: `${SITE_URL}/faculty/profile/${p.slug}`,
          lastModified: now,
          changeFrequency: "monthly" as const,
          priority: 0.6,
        }));
    }
  } catch {
    // Non-fatal: still return full static & dynamic route catalog
  }

  return [...staticRoutes, ...facultyRoutes];
}
