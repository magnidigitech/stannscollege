import React from "react";
import { notFound } from "next/navigation";
import { getFacultyProfile, getAllFacultyProfiles } from "@/lib/sanity";
import FacultyProfilePage from "@/components/faculty/FacultyProfilePage";
import { Metadata } from "next";
import { buildBreadcrumbJsonLd, SITE_URL } from "@/lib/seo";
import { SeoJsonLd } from "@/components/seo/SeoJsonLd";

interface ProfilePageProps {
  params: Promise<{ slug: string }>;
}

export const dynamic = "force-dynamic";
export const revalidate = 0;

// Dynamic SEO metadata per faculty member
export async function generateMetadata({ params }: ProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const profile = await getFacultyProfile(slug);

  if (!profile) {
    return {
      title: { absolute: "Faculty Profile Not Found | St. Ann's College Guntur" },
      robots: { index: false, follow: false },
    };
  }

  const title = profile.metaTitle || `${profile.facultyName} | Faculty — St. Ann's College Guntur`;
  const description =
    profile.metaDescription ||
    profile.shortBio ||
    `Faculty profile of ${profile.facultyName}, ${profile.designation} in ${profile.department} at St. Ann's College for Women, Guntur.`;
  const canonicalUrl = `${SITE_URL}/faculty/profile/${slug}`;

  return {
    title: { absolute: title },
    description,
    keywords: profile.metaKeywords?.join(", ") || undefined,
    alternates: { canonical: canonicalUrl },
    openGraph: {
      type: "profile",
      url: canonicalUrl,
      title,
      description,
      images: profile.profilePhotoUrl
        ? [{ url: profile.profilePhotoUrl, alt: profile.imageAltText || profile.facultyName }]
        : [{ url: "/images/college-photo.webp", width: 1200, height: 630, alt: profile.facultyName }],
    },
  };
}

// Static params for ISR / static generation
export async function generateStaticParams() {
  const profiles = await getAllFacultyProfiles();
  return (profiles || []).map((p: { slug: string }) => ({ slug: p.slug }));
}

export default async function FacultyProfileRoute({ params }: ProfilePageProps) {
  const { slug } = await params;
  const profile = await getFacultyProfile(slug);

  // 404 if not found or hidden from website
  if (!profile || profile.showOnWebsite === false) {
    notFound();
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <SeoJsonLd
        data={[
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Faculty", path: "/faculty" },
            { name: profile.facultyName, path: `/faculty/profile/${slug}` },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "Person",
            name: profile.facultyName,
            jobTitle: profile.designation || "Faculty Member",
            worksFor: {
              "@type": "CollegeOrUniversity",
              name: "St. Ann's College for Women",
              url: SITE_URL,
            },
            url: `${SITE_URL}/faculty/profile/${slug}`,
            image: profile.profilePhotoUrl || undefined,
          },
        ]}
      />
      <FacultyProfilePage profile={profile} />
    </div>
  );
}
