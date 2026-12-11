import type { Metadata } from "next";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://stannscollegeforwomen.ac.in"
).replace(/\/+$/, "");

export const SITE_NAME = "St. Ann's College for Women, Guntur";
export const DEFAULT_OG_IMAGE = "/images/college-photo.webp";

export interface SeoRouteEntry {
  path: string;
  title: string;
  description: string;
  primaryKeyword: string;
  h1: string;
  section: string;
  breadcrumbs: Array<{ name: string; path: string }>;
  priority?: number;
  changeFrequency?: "daily" | "weekly" | "monthly" | "yearly";
  ogImage?: string;
  noindex?: boolean;
  canonicalOverride?: string;
  keywords?: string[];
  programType?: "UG" | "PG" | "Department";
}

function buildPageUrl(path: string): string {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Generates unified Next.js Metadata for any static or dynamic route entry,
 * enforcing unique titles, descriptions, self-referencing canonicals, OpenGraph,
 * Twitter Card metadata, and robots directives.
 */
export function buildSeoMetadata(entry: SeoRouteEntry): Metadata {
  const canonicalUrl = buildPageUrl(entry.canonicalOverride || entry.path);
  const ogUrl = buildPageUrl(entry.path);
  const ogImage = entry.ogImage || DEFAULT_OG_IMAGE;

  return {
    title: {
      absolute: entry.title,
    },
    description: entry.description,
    keywords: [
      entry.primaryKeyword,
      "St. Ann's College for Women Guntur",
      "Gorantla Guntur Women's College",
      ...(entry.keywords || []),
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    robots: entry.noindex
      ? {
          index: false,
          follow: true,
          googleBot: {
            index: false,
            follow: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      url: ogUrl,
      title: entry.title,
      description: entry.description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${entry.title} — ${SITE_NAME}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: entry.title,
      description: entry.description,
      images: [ogImage],
    },
  };
}

/**
 * Schema.org BreadcrumbList JSON-LD generator.
 */
export function buildBreadcrumbJsonLd(
  breadcrumbs: Array<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildPageUrl(item.path),
    })),
  };
}

/**
 * Schema.org EducationalOccupationalProgram / Course JSON-LD generator
 * for Academic Programme & Department pages.
 */
export function buildProgramJsonLd(params: {
  name: string;
  description: string;
  path: string;
  credential: string;
  mode?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOccupationalProgram",
    name: params.name,
    description: params.description,
    url: buildPageUrl(params.path),
    educationalCredentialAwarded: params.credential,
    programType: params.mode || "Full-time",
    provider: {
      "@type": "CollegeOrUniversity",
      name: "St. Ann's College for Women",
      url: SITE_URL,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Gorantla",
        addressLocality: "Guntur",
        addressRegion: "Andhra Pradesh",
        postalCode: "522034",
        addressCountry: "IN",
      },
    },
  };
}

export const NOINDEX_METADATA: Metadata = {
  title: {
    absolute: "Internal Portal | St. Ann's College for Women, Guntur",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

/**
 * Master SEO Registry covering all indexable static and dynamic pages
 * across the website. Every title targets ~50–60 chars and every
 * description targets ~140–160 chars with unique primary keywords.
 */
export const SEO_ROUTES: Record<string, SeoRouteEntry> = {
  "/": {
    path: "/",
    title: "St. Ann's College for Women, Guntur | Best Women's College",
    description:
      "Discover St. Ann's College for Women, Gorantla, Guntur. Explore undergraduate and postgraduate courses, admissions, campus facilities and academic excellence.",
    primaryKeyword: "Best Women's College in Guntur",
    h1: "St. Ann's College for Women – Empowering Women Through Quality Education in Guntur",
    section: "Homepage",
    breadcrumbs: [{ name: "Home", path: "/" }],
    priority: 1.0,
    changeFrequency: "daily",
    keywords: [
      "Women's College in Guntur",
      "Degree Colleges for Women in Guntur",
      "St. Ann's College for Women Guntur",
    ],
  },

  // ── 1. About Us & Subpages ─────────────────────────────────────────────────
  "/about": {
    path: "/about",
    title: "About St. Ann's College for Women | Women's College Guntur",
    description:
      "Learn about St. Ann's College for Women, Gorantla, Guntur — established in 1997, ANU affiliated, NAAC 'A' accredited, UGC 2(f) recognized and AICTE approved.",
    primaryKeyword: "Women's College in Guntur",
    h1: "About St. Ann's College for Women, Gorantla, Guntur",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
    ],
    priority: 0.9,
    changeFrequency: "monthly",
  },
  "/about/the-institution": {
    path: "/about/the-institution",
    title: "The Institution | St. Ann's College for Women, Guntur",
    description:
      "Overview of institutional heritage, history, vision, mission, recognitions and leadership at St. Ann's College for Women, Gorantla, Guntur since 1997.",
    primaryKeyword: "St. Ann's College for Women Guntur",
    h1: "The Institution — Heritage, Vision & Leadership",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      { name: "The Institution", path: "/about/the-institution" },
    ],
    priority: 0.8,
  },
  "/about/the-institution/basic-institutional-information": {
    path: "/about/the-institution/basic-institutional-information",
    title: "College Profile & Information | St. Ann's College Guntur",
    description:
      "Access basic institutional information, Society of St. Ann governance, ANU affiliation, AISHE details and campus address of St. Ann's College, Guntur.",
    primaryKeyword: "St. Ann's College for Women Profile Guntur",
    h1: "Basic Institutional Information — St. Ann's College for Women",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Basic Institutional Information",
        path: "/about/the-institution/basic-institutional-information",
      },
    ],
    priority: 0.8,
  },
  "/about/the-institution/history-of-the-college": {
    path: "/about/the-institution/history-of-the-college",
    title: "History & Milestones Since 1997 | St. Ann's College Guntur",
    description:
      "Explore the history and milestones of St. Ann's College for Women, Gorantla, Guntur since 1997, nurturing academic excellence and women's empowerment.",
    primaryKeyword: "History of St. Ann's College for Women",
    h1: "History and Milestones of St. Ann's College for Women",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "History & Milestones",
        path: "/about/the-institution/history-of-the-college",
      },
    ],
    priority: 0.8,
  },
  "/about/the-institution/vision-mission-and-core-values": {
    path: "/about/the-institution/vision-mission-and-core-values",
    title: "Vision, Mission & Core Values | St. Ann's College Guntur",
    description:
      "Discover the college emblem, motto, vision, mission and core values guiding holistic women's education at St. Ann's College for Women, Guntur.",
    primaryKeyword: "St. Ann's College Vision and Mission",
    h1: "Vision, Mission, Emblem & Core Values",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Vision & Mission",
        path: "/about/the-institution/vision-mission-and-core-values",
      },
    ],
    priority: 0.8,
  },
  "/about/the-institution/institutional-awards-recognitions": {
    path: "/about/the-institution/institutional-awards-recognitions",
    title: "Awards & Recognitions | St. Ann's College for Women Guntur",
    description:
      "View institutional awards, NAAC Grade 'A' honors, academic distinctions and recognitions earned by St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "St. Ann's College Awards and Recognitions",
    h1: "Institutional Awards and Recognitions",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Institutional Awards",
        path: "/about/the-institution/institutional-awards-recognitions",
      },
    ],
    priority: 0.75,
  },
  "/about/the-institution/student-laurels": {
    path: "/about/the-institution/student-laurels",
    title: "Student Laurels & Ranks | St. Ann's College for Women Guntur",
    description:
      "Celebrate university gold medals, academic ranks, sports trophies and state honors won by students of St. Ann's College for Women, Guntur.",
    primaryKeyword: "St. Ann's College Student Achievements",
    h1: "Student Achievements & University Laurels",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Student Laurels",
        path: "/about/the-institution/student-laurels",
      },
    ],
    priority: 0.75,
  },
  "/about/the-institution/head-of-the-institution": {
    path: "/about/the-institution/head-of-the-institution",
    title: "Principal's Profile & Message | St. Ann's College Guntur",
    description:
      "Read the Principal's message, academic leadership vision and administrative initiatives at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Principal St. Ann's College for Women Guntur",
    h1: "Head of the Institution — Principal's Desk",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Head of the Institution",
        path: "/about/the-institution/head-of-the-institution",
      },
    ],
    priority: 0.75,
  },
  "/about/the-institution/legacy-of-leadership": {
    path: "/about/the-institution/legacy-of-leadership",
    title: "Legacy of Leadership | St. Ann's College for Women Guntur",
    description:
      "Honoring former Principals, Correspondents and visionary Sisters of St. Ann who built St. Ann's College for Women, Guntur into a trusted institution.",
    primaryKeyword: "Legacy of St. Ann's College Guntur",
    h1: "Legacy of Institutional Leadership",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Legacy of Leadership",
        path: "/about/the-institution/legacy-of-leadership",
      },
    ],
    priority: 0.7,
  },
  "/about/statutory-affiliations-recognitions": {
    path: "/about/statutory-affiliations-recognitions",
    title: "NAAC, AICTE, ANU & UGC 2(f) | St. Ann's College Guntur",
    description:
      "Verify ANU affiliation orders, AICTE approvals for MBA and MCA, UGC Section 2(f) recognition and NAAC Grade 'A' accreditation of St. Ann's College.",
    primaryKeyword: "St. Ann's College Accreditation and Affiliation",
    h1: "Affiliations, Approvals, Accreditation & Recognitions",
    section: "Accreditation & Recognition",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Affiliations & Accreditation",
        path: "/about/statutory-affiliations-recognitions",
      },
    ],
    priority: 0.85,
  },
  "/about/governance-administration": {
    path: "/about/governance-administration",
    title: "Governance & Administration | St. Ann's College Guntur",
    description:
      "Explore the Governing Body, administrative hierarchy, statutory committees and policies of St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Governance at St. Ann's College Guntur",
    h1: "Governance & Institutional Administration",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Governance & Administration",
        path: "/about/governance-administration",
      },
    ],
    priority: 0.75,
  },
  "/about/governance-administration/governing-body": {
    path: "/about/governance-administration/governing-body",
    title: "Governing Body & Leadership | St. Ann's College Guntur",
    description:
      "Meet the Governing Body members, President, Secretary and academic representatives guiding St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Governing Body St. Ann's College Guntur",
    h1: "Governing Body — St. Ann's College for Women",
    section: "Governing Body",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Governing Body",
        path: "/about/governance-administration/governing-body",
      },
    ],
    priority: 0.75,
  },
  "/about/governance-administration/organogram": {
    path: "/about/governance-administration/organogram",
    title: "Institutional Organogram | St. Ann's College for Women Guntur",
    description:
      "View the organizational chart, administrative reporting structure and decision-making hierarchy at St. Ann's College for Women, Guntur.",
    primaryKeyword: "St. Ann's College Organogram",
    h1: "Institutional Organogram & Administrative Structure",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Organogram",
        path: "/about/governance-administration/organogram",
      },
    ],
    priority: 0.7,
  },
  "/about/governance-administration/key-functionaries": {
    path: "/about/governance-administration/key-functionaries",
    title: "Key Functionaries & Officers | St. Ann's College Guntur",
    description:
      "Directory of key institutional functionaries, Principal, Correspondent, Academic Coordinators and office heads at St. Ann's College, Guntur.",
    primaryKeyword: "Key Functionaries St. Ann's College Guntur",
    h1: "Key Institutional Functionaries",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Key Functionaries",
        path: "/about/governance-administration/key-functionaries",
      },
    ],
    priority: 0.7,
  },
  "/about/governance-administration/statutory-non-statutory-committees": {
    path: "/about/governance-administration/statutory-non-statutory-committees",
    title: "Statutory & College Committees | St. Ann's College Guntur",
    description:
      "Inspect statutory and non-statutory committees ensuring academic governance, student welfare and compliance at St. Ann's College for Women, Guntur.",
    primaryKeyword: "College Statutory Committees St. Ann's Guntur",
    h1: "Statutory & Non-Statutory Committees",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Committees",
        path: "/about/governance-administration/statutory-non-statutory-committees",
      },
    ],
    priority: 0.7,
  },
  "/about/governance-administration/institutional-policies": {
    path: "/about/governance-administration/institutional-policies",
    title: "Institutional Policy Documents | St. Ann's College Guntur",
    description:
      "Download official policy documents covering academics, scholarships, research promotion, ethics and campus governance at St. Ann's College.",
    primaryKeyword: "St. Ann's College Institutional Policies",
    h1: "Institutional Policies Compendium",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Institutional Policies",
        path: "/about/governance-administration/institutional-policies",
      },
    ],
    priority: 0.7,
  },
  "/about/governance-administration/code-of-conduct": {
    path: "/about/governance-administration/code-of-conduct",
    title: "Code of Conduct & Ethics | St. Ann's College for Women Guntur",
    description:
      "Review professional ethics, discipline standards and code of conduct guidelines for students, faculty and administrators at St. Ann's College.",
    primaryKeyword: "St. Ann's College Code of Conduct",
    h1: "Code of Conduct & Institutional Ethics",
    section: "About Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "About Us", path: "/about" },
      {
        name: "Code of Conduct",
        path: "/about/governance-administration/code-of-conduct",
      },
    ],
    priority: 0.7,
  },

  // ── 2. Strategic Plans & Future Directions ─────────────────────────────────
  "/strategic-plans-and-future-directions": {
    path: "/strategic-plans-and-future-directions",
    title: "Strategic Plans & Vision 2047 | St. Ann's College Guntur",
    description:
      "Explore strategic development plans, institutional performance indicators, academic priorities and Vision 2047 goals at St. Ann's College, Guntur.",
    primaryKeyword: "Strategic Plans St. Ann's College Guntur",
    h1: "Strategic Plans and Future Directions",
    section: "Strategic Plans",
    breadcrumbs: [
      { name: "Home", path: "/" },
      {
        name: "Strategic Plans & Future Directions",
        path: "/strategic-plans-and-future-directions",
      },
    ],
    priority: 0.75,
  },

  // ── 3. Academics, Programmes, Curriculum & Departments ─────────────────────
  "/academics": {
    path: "/academics",
    title: "Academics, Courses & Syllabus | St. Ann's College Guntur",
    description:
      "Explore ANU-affiliated UG Honours and AICTE-approved PG courses, departments, NEP 2020 syllabus, timetables and academic calendar in Guntur.",
    primaryKeyword: "Degree Colleges for Women in Guntur",
    h1: "Academics — Programmes, Departments & Curriculum",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
    ],
    priority: 0.9,
    changeFrequency: "weekly",
  },
  "/academics/academic-programmes/undergraduate-programmes": {
    path: "/academics/academic-programmes/undergraduate-programmes",
    title: "UG Courses in Guntur | B.Sc, B.Com & BCA at St. Ann's",
    description:
      "Explore Single Major NEP 2020 undergraduate courses in Guntur: B.Sc Honours (CS, AI, Biotech, Physics, Chemistry, Maths), BCA and B.Com Honours.",
    primaryKeyword: "UG Courses in Guntur",
    h1: "Undergraduate (UG) Programmes — B.Sc, B.Com & BCA Honours",
    section: "UG Programmes",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Undergraduate Programmes",
        path: "/academics/academic-programmes/undergraduate-programmes",
      },
    ],
    priority: 0.95,
    changeFrequency: "weekly",
    programType: "UG",
    keywords: [
      "B.Sc Colleges in Guntur",
      "B.Com Colleges in Guntur",
      "BCA Colleges in Guntur",
    ],
  },
  "/academics/academic-programmes/postgraduate-programmes": {
    path: "/academics/academic-programmes/postgraduate-programmes",
    title: "PG Courses in Guntur | MBA & MCA at St. Ann's College",
    description:
      "Pursue AICTE-approved, ANU-affiliated postgraduate courses in Guntur — Master of Business Administration (MBA) & MCA at St. Ann's College.",
    primaryKeyword: "PG Courses in Guntur",
    h1: "Postgraduate (PG) Programmes — MBA & MCA",
    section: "PG Programmes",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Postgraduate Programmes",
        path: "/academics/academic-programmes/postgraduate-programmes",
      },
    ],
    priority: 0.95,
    changeFrequency: "weekly",
    programType: "PG",
    keywords: ["MBA Colleges in Guntur", "MCA Colleges in Guntur"],
  },
  "/academics/curriculum-academic-planning/academic-calendar": {
    path: "/academics/curriculum-academic-planning/academic-calendar",
    title: "Academic Calendar & Schedule | St. Ann's College Guntur",
    description:
      "Download official ANU-aligned UG and PG academic calendars, semester commencement dates, working days and exam schedules at St. Ann's, Guntur.",
    primaryKeyword: "Academic Calendar St. Ann's College Guntur",
    h1: "Academic Calendar & Annual Institutional Plan",
    section: "Academic Calendar",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Academic Calendar",
        path: "/academics/curriculum-academic-planning/academic-calendar",
      },
    ],
    priority: 0.85,
    changeFrequency: "monthly",
  },
  "/academics/curriculum-academic-planning/timetables": {
    path: "/academics/curriculum-academic-planning/timetables",
    title: "UG & PG Class Time Tables | St. Ann's College Guntur",
    description:
      "Access semester-wise class time tables for B.Sc, B.Com, BCA, MBA and MCA programmes at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "St. Ann's College Time Tables Guntur",
    h1: "Semester-Wise UG & PG Time Tables",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Time Tables",
        path: "/academics/curriculum-academic-planning/timetables",
      },
    ],
    priority: 0.75,
  },
  "/academics/curriculum-academic-planning/curriculum-syllabus": {
    path: "/academics/curriculum-academic-planning/curriculum-syllabus",
    title: "UG & PG Curriculum & Syllabus | St. Ann's College Guntur",
    description:
      "View course-wise credits, NEP 2020 Single Major syllabus and ANU curriculum PDFs across Science, Commerce, Computer Applications and Management.",
    primaryKeyword: "St. Ann's College Curriculum and Syllabus",
    h1: "Curriculum & Programme Syllabus",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Curriculum & Syllabus",
        path: "/academics/curriculum-academic-planning/curriculum-syllabus",
      },
    ],
    priority: 0.8,
  },
  "/academics/curriculum-academic-planning/academic-regulations": {
    path: "/academics/curriculum-academic-planning/academic-regulations",
    title: "Academic Regulations & Norms | St. Ann's College Guntur",
    description:
      "Read ANU, UGC, AICTE and APSCHE academic regulations, attendance rules and credit transfer policies at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Academic Regulations St. Ann's College Guntur",
    h1: "Academic Regulations & Institutional Norms",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Academic Regulations",
        path: "/academics/curriculum-academic-planning/academic-regulations",
      },
    ],
    priority: 0.75,
  },
  "/academics/curriculum-academic-planning/ilms-system": {
    path: "/academics/curriculum-academic-planning/ilms-system",
    title: "ILMS Digital Learning Portal | St. Ann's College Guntur",
    description:
      "Explore St. Ann's Integrated Learning Management System (ILMS) supporting blended teaching, digital notes and student academic resources.",
    primaryKeyword: "ILMS Portal St. Ann's College Guntur",
    h1: "ILMS — Integrated Learning Management System",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "ILMS System",
        path: "/academics/curriculum-academic-planning/ilms-system",
      },
    ],
    priority: 0.7,
  },
  "/academics/departments": {
    path: "/academics/departments",
    title: "Academic Departments Hub | St. Ann's College Guntur",
    description:
      "Explore all 16 academic departments across Commerce, Computer Science, AI, BCA, Physical & Life Sciences, MBA, MCA and Languages in Guntur.",
    primaryKeyword: "Academic Departments St. Ann's College Guntur",
    h1: "Academic Departments — Hub of Specialized Learning",
    section: "Academic Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
    ],
    priority: 0.9,
    changeFrequency: "weekly",
  },
  "/academics/departments/department-of-commerce": {
    path: "/academics/departments/department-of-commerce",
    title: "Department of Commerce | B.Com Colleges in Guntur",
    description:
      "Study B.Com Honours (General & Computer Applications) at St. Ann's College, one of the leading B.Com colleges in Guntur with Tally & tax labs.",
    primaryKeyword: "B.Com Colleges in Guntur",
    h1: "Department of Commerce — B.Com Honours Programmes",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Commerce",
        path: "/academics/departments/department-of-commerce",
      },
    ],
    priority: 0.85,
    programType: "Department",
  },
  "/academics/departments/department-of-bca": {
    path: "/academics/departments/department-of-bca",
    title: "Department of BCA | Best BCA Colleges in Guntur",
    description:
      "Build software careers with BCA Honours at St. Ann's College for Women — among the top BCA colleges in Guntur with modern coding labs & placements.",
    primaryKeyword: "BCA Colleges in Guntur",
    h1: "Department of BCA — Bachelor of Computer Applications",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of BCA",
        path: "/academics/departments/department-of-bca",
      },
    ],
    priority: 0.85,
    programType: "Department",
  },
  "/academics/departments/department-of-computer-science": {
    path: "/academics/departments/department-of-computer-science",
    title: "Department of Computer Science | B.Sc CS in Guntur",
    description:
      "Explore B.Sc Honours in Computer Science at St. Ann's College, Guntur — full-stack labs, Python, Cloud, faculty expertise and campus placement drives.",
    primaryKeyword: "B.Sc Computer Science College in Guntur",
    h1: "Department of Computer Science",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Computer Science",
        path: "/academics/departments/department-of-computer-science",
      },
    ],
    priority: 0.85,
    programType: "Department",
  },
  "/academics/departments/department-of-artificial-intelligence": {
    path: "/academics/departments/department-of-artificial-intelligence",
    title: "Department of Artificial Intelligence | St. Ann's Guntur",
    description:
      "Learn Machine Learning, Data Analytics and AI computing at the Department of Artificial Intelligence, St. Ann's College for Women, Guntur.",
    primaryKeyword: "Artificial Intelligence Course in Guntur",
    h1: "Department of Artificial Intelligence (AI)",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Artificial Intelligence",
        path: "/academics/departments/department-of-artificial-intelligence",
      },
    ],
    priority: 0.8,
    programType: "Department",
  },
  "/academics/departments/department-of-mathematics": {
    path: "/academics/departments/department-of-mathematics",
    title: "Department of Mathematics | B.Sc Maths College Guntur",
    description:
      "Explore B.Sc Honours Mathematics at St. Ann's College for Women, Guntur featuring analytical problem-solving, aptitude coaching and research faculty.",
    primaryKeyword: "B.Sc Mathematics College in Guntur",
    h1: "Department of Mathematics",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Mathematics",
        path: "/academics/departments/department-of-mathematics",
      },
    ],
    priority: 0.8,
    programType: "Department",
  },
  "/academics/departments/department-of-physics": {
    path: "/academics/departments/department-of-physics",
    title: "Department of Physics | B.Sc Physics College in Guntur",
    description:
      "Discover B.Sc Honours Physics at St. Ann's College for Women, Guntur with optics, electronics laboratories and strong academic outcomes.",
    primaryKeyword: "B.Sc Physics College in Guntur",
    h1: "Department of Physics",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Physics",
        path: "/academics/departments/department-of-physics",
      },
    ],
    priority: 0.8,
    programType: "Department",
  },
  "/academics/departments/department-of-statistics": {
    path: "/academics/departments/department-of-statistics",
    title: "Department of Statistics | B.Sc Statistics Guntur",
    description:
      "Study B.Sc Honours Statistics and data science foundations at St. Ann's College for Women, Guntur with statistical computing lab sessions.",
    primaryKeyword: "B.Sc Statistics College in Guntur",
    h1: "Department of Statistics",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Statistics",
        path: "/academics/departments/department-of-statistics",
      },
    ],
    priority: 0.8,
    programType: "Department",
  },
  "/academics/departments/department-of-biotechnology": {
    path: "/academics/departments/department-of-biotechnology",
    title: "Department of Biotechnology | B.Sc Biotech Guntur",
    description:
      "Study B.Sc Honours Biotechnology at St. Ann's College for Women, Guntur equipped with genetic, molecular biology and life science instrumentation.",
    primaryKeyword: "B.Sc Biotechnology College in Guntur",
    h1: "Department of Biotechnology",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Biotechnology",
        path: "/academics/departments/department-of-biotechnology",
      },
    ],
    priority: 0.8,
    programType: "Department",
  },
  "/academics/departments/department-of-microbiology": {
    path: "/academics/departments/department-of-microbiology",
    title: "Department of Microbiology | B.Sc Microbiology Guntur",
    description:
      "Join B.Sc Honours Microbiology at St. Ann's College for Women, Guntur offering aseptic labs, clinical projects and pharma placement pathways.",
    primaryKeyword: "B.Sc Microbiology College in Guntur",
    h1: "Department of Microbiology",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Microbiology",
        path: "/academics/departments/department-of-microbiology",
      },
    ],
    priority: 0.8,
    programType: "Department",
  },
  "/academics/departments/department-of-botany": {
    path: "/academics/departments/department-of-botany",
    title: "Department of Botany | B.Sc Colleges in Guntur",
    description:
      "Explore plant sciences, botanical herbarium studies and eco-research in the Department of Botany at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Department of Botany St. Ann's Guntur",
    h1: "Department of Botany",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Botany",
        path: "/academics/departments/department-of-botany",
      },
    ],
    priority: 0.75,
    programType: "Department",
  },
  "/academics/departments/department-of-chemistry": {
    path: "/academics/departments/department-of-chemistry",
    title: "Department of Chemistry | B.Sc Chemistry Guntur",
    description:
      "Study B.Sc Honours Chemistry at St. Ann's College for Women, Guntur featuring organic, analytical labs and pharmaceutical career readiness.",
    primaryKeyword: "B.Sc Chemistry College in Guntur",
    h1: "Department of Chemistry",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Chemistry",
        path: "/academics/departments/department-of-chemistry",
      },
    ],
    priority: 0.8,
    programType: "Department",
  },
  "/academics/departments/department-of-mca": {
    path: "/academics/departments/department-of-mca",
    title: "Department of MCA | Top MCA Colleges in Guntur",
    description:
      "Enroll in our AICTE-approved MCA programme (120 intake) at St. Ann's College — among leading MCA colleges in Guntur with IT placement training.",
    primaryKeyword: "MCA Colleges in Guntur",
    h1: "Department of MCA — Master of Computer Applications",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of MCA",
        path: "/academics/departments/department-of-mca",
      },
    ],
    priority: 0.9,
    programType: "PG",
  },
  "/academics/departments/department-of-mba": {
    path: "/academics/departments/department-of-mba",
    title: "Department of MBA | Best MBA Colleges in Guntur",
    description:
      "Apply for our AICTE-approved MBA programme (60 intake) at St. Ann's College — one of the premier women's MBA colleges in Guntur for HR, Finance & Marketing.",
    primaryKeyword: "MBA Colleges in Guntur",
    h1: "Department of MBA — Master of Business Administration",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of MBA",
        path: "/academics/departments/department-of-mba",
      },
    ],
    priority: 0.9,
    programType: "PG",
  },
  "/academics/departments/department-of-english": {
    path: "/academics/departments/department-of-english",
    title: "Department of English | Communication Skills Guntur",
    description:
      "Strengthen academic English, soft skills and language lab fluency at the Department of English, St. Ann's College for Women, Guntur.",
    primaryKeyword: "Department of English St. Ann's College Guntur",
    h1: "Department of English",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of English",
        path: "/academics/departments/department-of-english",
      },
    ],
    priority: 0.75,
    programType: "Department",
  },
  "/academics/departments/department-of-telugu": {
    path: "/academics/departments/department-of-telugu",
    title: "Department of Telugu | Language Studies Guntur",
    description:
      "Explore classical and modern Telugu literature, cultural heritage and linguistic scholarship at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Department of Telugu St. Ann's Guntur",
    h1: "Department of Telugu",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Telugu",
        path: "/academics/departments/department-of-telugu",
      },
    ],
    priority: 0.7,
    programType: "Department",
  },
  "/academics/departments/department-of-sanskrit-hindi": {
    path: "/academics/departments/department-of-sanskrit-hindi",
    title: "Department of Sanskrit & Hindi | St. Ann's College Guntur",
    description:
      "Learn Sanskrit and Hindi language courses, literary traditions and communication fluency at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Department of Sanskrit Hindi St. Ann's Guntur",
    h1: "Department of Sanskrit & Hindi",
    section: "Departments",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      { name: "Departments", path: "/academics/departments" },
      {
        name: "Department of Sanskrit & Hindi",
        path: "/academics/departments/department-of-sanskrit-hindi",
      },
    ],
    priority: 0.7,
    programType: "Department",
  },
  "/academics/teaching-learning/teaching-learning-practices": {
    path: "/academics/teaching-learning/teaching-learning-practices",
    title: "Teaching & Learning Practices | St. Ann's College Guntur",
    description:
      "Discover structured classroom pedagogy, tutorials, seminars and mentoring practices at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Teaching Learning Practices St. Ann's College",
    h1: "Teaching-Learning Practices",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Teaching-Learning Practices",
        path: "/academics/teaching-learning/teaching-learning-practices",
      },
    ],
    priority: 0.7,
  },
  "/academics/teaching-learning/innovative-teaching-practices": {
    path: "/academics/teaching-learning/innovative-teaching-practices",
    title: "Innovative Teaching Methods | St. Ann's College Guntur",
    description:
      "Explore case studies, project-based pedagogies, interactive workshops and innovative classroom methods at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Innovative Teaching Methods St. Ann's Guntur",
    h1: "Innovative Teaching Practices",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Innovative Teaching Practices",
        path: "/academics/teaching-learning/innovative-teaching-practices",
      },
    ],
    priority: 0.7,
  },
  "/academics/teaching-learning/experiential-participative-learning": {
    path: "/academics/teaching-learning/experiential-participative-learning",
    title: "Experiential & Participative Learning | St. Ann's Guntur",
    description:
      "Learn about field visits, industrial tours, internships and lab-integrated experiential learning at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Experiential Learning St. Ann's College Guntur",
    h1: "Experiential & Participative Learning",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Experiential Learning",
        path: "/academics/teaching-learning/experiential-participative-learning",
      },
    ],
    priority: 0.7,
  },
  "/academics/teaching-learning/ict-enabled-teaching": {
    path: "/academics/teaching-learning/ict-enabled-teaching",
    title: "ICT-Enabled Smart Teaching | St. Ann's College Guntur",
    description:
      "Explore smart classrooms, multimedia resources, LMS integration and ICT-enabled pedagogy at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "ICT Enabled Teaching St. Ann's College",
    h1: "ICT-Enabled Teaching Infrastructure",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "ICT-Enabled Teaching",
        path: "/academics/teaching-learning/ict-enabled-teaching",
      },
    ],
    priority: 0.7,
  },
  "/academics/teaching-learning/student-centric-learning": {
    path: "/academics/teaching-learning/student-centric-learning",
    title: "Student-Centric Learning Support | St. Ann's College Guntur",
    description:
      "Discover individualized mentoring, remedial classes, peer learning and skill enrichment for women learners at St. Ann's College, Guntur.",
    primaryKeyword: "Student Centric Learning St. Ann's Guntur",
    h1: "Student-Centric Learning Initiatives",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Student-Centric Learning",
        path: "/academics/teaching-learning/student-centric-learning",
      },
    ],
    priority: 0.7,
  },
  "/academics/examination-evaluation/examination-system": {
    path: "/academics/examination-evaluation/examination-system",
    title: "Examination & Evaluation System | St. Ann's College Guntur",
    description:
      "Understand semester examination procedures, ANU evaluation norms and assessment transparency at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Examination System St. Ann's College Guntur",
    h1: "Examination & Evaluation System",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Examination System",
        path: "/academics/examination-evaluation/examination-system",
      },
    ],
    priority: 0.7,
  },
  "/academics/examination-evaluation/continuous-internal-assessment": {
    path: "/academics/examination-evaluation/continuous-internal-assessment",
    title: "Continuous Internal Assessment (CIA) | St. Ann's Guntur",
    description:
      "Learn how mid-semester exams, assignments, seminars and practical evaluations form Continuous Internal Assessment at St. Ann's College, Guntur.",
    primaryKeyword: "Continuous Internal Assessment St. Ann's College",
    h1: "Continuous Internal Assessment (CIA)",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Continuous Internal Assessment",
        path: "/academics/examination-evaluation/continuous-internal-assessment",
      },
    ],
    priority: 0.7,
  },
  "/academics/examination-evaluation/university-examinations": {
    path: "/academics/examination-evaluation/university-examinations",
    title: "ANU University Examinations | St. Ann's College Guntur",
    description:
      "View Acharya Nagarjuna University semester exam procedures, hall-ticket guidelines and exam cell support at St. Ann's College for Women, Guntur.",
    primaryKeyword: "ANU University Examinations St. Ann's Guntur",
    h1: "University Examinations — ANU Guidelines",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "University Examinations",
        path: "/academics/examination-evaluation/university-examinations",
      },
    ],
    priority: 0.7,
  },
  "/academics/examination-evaluation/results-performance": {
    path: "/academics/examination-evaluation/results-performance",
    title: "Academic Results & Pass Track Record | St. Ann's Guntur",
    description:
      "Review UG and PG semester examination results, university rank percentages and pass trends at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Exam Results St. Ann's College for Women Guntur",
    h1: "Examination Results & Academic Performance",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Results & Performance",
        path: "/academics/examination-evaluation/results-performance",
      },
    ],
    priority: 0.75,
  },
  "/academics/examination-evaluation/examination-regulations": {
    path: "/academics/examination-evaluation/examination-regulations",
    title: "Examination Regulations & Grievances | St. Ann's Guntur",
    description:
      "Check ANU exam eligibility criteria, malpractice prevention rules and revaluation grievance procedures at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Examination Regulations St. Ann's College",
    h1: "Examination Regulations & Assessment Rules",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Examination Regulations",
        path: "/academics/examination-evaluation/examination-regulations",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-enrichment/value-added-courses": {
    path: "/academics/academic-enrichment/value-added-courses",
    title: "Value-Added Courses | St. Ann's College for Women Guntur",
    description:
      "Explore industry-relevant value-added courses enhancing technical fluency, career readiness and multidisciplinary skills at St. Ann's College.",
    primaryKeyword: "Value Added Courses St. Ann's College Guntur",
    h1: "Value-Added Courses",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Value-Added Courses",
        path: "/academics/academic-enrichment/value-added-courses",
      },
    ],
    priority: 0.7,
  },
  "/academics/academic-enrichment/certificate-courses": {
    path: "/academics/academic-enrichment/certificate-courses",
    title: "Skill Certificate Courses | St. Ann's College Guntur",
    description:
      "Earn add-on academic certificate credentials alongside UG and PG degrees at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Certificate Courses St. Ann's College Guntur",
    h1: "Certificate Courses",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Certificate Courses",
        path: "/academics/academic-enrichment/certificate-courses",
      },
    ],
    priority: 0.7,
  },
  "/academics/academic-enrichment/skill-development-programmes": {
    path: "/academics/academic-enrichment/skill-development-programmes",
    title: "Skill Development Programmes | St. Ann's College Guntur",
    description:
      "Bridge campus-to-career readiness with communication, IT and employability skill programmes at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Skill Development Programmes Women's College Guntur",
    h1: "Skill Development Programmes",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Skill Development Programmes",
        path: "/academics/academic-enrichment/skill-development-programmes",
      },
    ],
    priority: 0.7,
  },
  "/academics/academic-enrichment/guest-lectures-workshops": {
    path: "/academics/academic-enrichment/guest-lectures-workshops",
    title: "Guest Lectures & Workshops | St. Ann's College Guntur",
    description:
      "Browse academic workshops, industry expert guest lectures and hands-on technical sessions organized at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Workshops and Guest Lectures St. Ann's Guntur",
    h1: "Guest Lectures & Hands-On Workshops",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Guest Lectures & Workshops",
        path: "/academics/academic-enrichment/guest-lectures-workshops",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-enrichment/seminars-conferences": {
    path: "/academics/academic-enrichment/seminars-conferences",
    title: "Seminars & Conferences | St. Ann's College Guntur",
    description:
      "Read reports on national and state seminars, academic symposiums and paper conferences hosted at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Academic Seminars St. Ann's College Guntur",
    h1: "Seminars & Academic Conferences",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Seminars & Conferences",
        path: "/academics/academic-enrichment/seminars-conferences",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-enrichment/academic-collaborations": {
    path: "/academics/academic-enrichment/academic-collaborations",
    title: "Academic Collaborations & MoUs | St. Ann's College Guntur",
    description:
      "Discover academic partnerships, inter-collegiate linkages and knowledge exchange initiatives at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Academic Collaborations St. Ann's College Guntur",
    h1: "Academic Collaborations & Institutional Linkages",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Academic Collaborations",
        path: "/academics/academic-enrichment/academic-collaborations",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-quality-outcomes/programme-outcomes": {
    path: "/academics/academic-quality-outcomes/programme-outcomes",
    title: "Programme Outcomes (POs) | St. Ann's College Guntur",
    description:
      "View Programme Outcomes (POs) defining graduate attributes across UG and PG degrees at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Programme Outcomes St. Ann's College Guntur",
    h1: "Programme Outcomes (POs)",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Programme Outcomes",
        path: "/academics/academic-quality-outcomes/programme-outcomes",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-quality-outcomes/programme-specific-outcomes": {
    path: "/academics/academic-quality-outcomes/programme-specific-outcomes",
    title: "Programme Specific Outcomes (PSOs) | St. Ann's Guntur",
    description:
      "Explore discipline-wise Programme Specific Outcomes (PSOs) across Sciences, Commerce, BCA, MBA and MCA at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Programme Specific Outcomes St. Ann's Guntur",
    h1: "Programme Specific Outcomes (PSOs)",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Programme Specific Outcomes",
        path: "/academics/academic-quality-outcomes/programme-specific-outcomes",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-quality-outcomes/course-outcomes": {
    path: "/academics/academic-quality-outcomes/course-outcomes",
    title: "Course Outcomes (COs) | St. Ann's College for Women Guntur",
    description:
      "Examine subject-wise Course Outcomes (COs) structured for Outcome-Based Education across UG and PG papers at St. Ann's College, Guntur.",
    primaryKeyword: "Course Outcomes St. Ann's College Guntur",
    h1: "Course Outcomes (COs)",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Course Outcomes",
        path: "/academics/academic-quality-outcomes/course-outcomes",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-quality-outcomes/co-po-pso-mapping": {
    path: "/academics/academic-quality-outcomes/co-po-pso-mapping",
    title: "CO–PO–PSO Curriculum Mapping | St. Ann's College Guntur",
    description:
      "Inspect Course Outcome to Programme Outcome mapping matrices supporting Outcome-Based Education at St. Ann's College for Women, Guntur.",
    primaryKeyword: "CO PO PSO Mapping St. Ann's College Guntur",
    h1: "CO–PO/PSO Attainment Mapping",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "CO–PO/PSO Mapping",
        path: "/academics/academic-quality-outcomes/co-po-pso-mapping",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-quality-outcomes/attainment-of-outcomes": {
    path: "/academics/academic-quality-outcomes/attainment-of-outcomes",
    title: "Attainment of Outcomes | St. Ann's College for Women Guntur",
    description:
      "Review direct and indirect outcome attainment evaluations measuring learning effectiveness at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Attainment of Outcomes St. Ann's Guntur",
    h1: "Attainment of Learning Outcomes",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Attainment of Outcomes",
        path: "/academics/academic-quality-outcomes/attainment-of-outcomes",
      },
    ],
    priority: 0.65,
  },
  "/academics/academic-quality-outcomes/academic-audit": {
    path: "/academics/academic-quality-outcomes/academic-audit",
    title: "Internal Academic Audit | St. Ann's College for Women Guntur",
    description:
      "Review periodic departmental academic audits, quality checks and curriculum enhancement actions at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Academic Audit St. Ann's College Guntur",
    h1: "Academic Audit Reports & Reviews",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
      {
        name: "Academic Audit",
        path: "/academics/academic-quality-outcomes/academic-audit",
      },
    ],
    priority: 0.65,
  },

  // ── 4. Admissions & Subpages ───────────────────────────────────────────────
  "/admissions": {
    path: "/admissions",
    title: "Women's College Admissions in Guntur | St. Ann's College",
    description:
      "Apply for UG Honours (B.Sc, B.Com, BCA) and PG (MBA, MCA) admissions at St. Ann's College for Women, Gorantla, Guntur. Check eligibility & helpline.",
    primaryKeyword: "Women's College Admissions in Guntur",
    h1: "Admissions — Undergraduate & Postgraduate Programmes in Guntur",
    section: "Admissions",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admissions", path: "/admissions" },
    ],
    priority: 0.95,
    changeFrequency: "weekly",
  },
  "/admissions/programmes-eligibility": {
    path: "/admissions/programmes-eligibility",
    title: "UG & PG Programmes & Intake | St. Ann's College Guntur",
    description:
      "View sanctioned seat intake, fee details and eligibility for B.Sc, B.Com, BCA, MBA and MCA courses at St. Ann's College for Women, Guntur.",
    primaryKeyword: "St. Ann's College Courses and Eligibility Guntur",
    h1: "Programmes Offered, Intake & Eligibility",
    section: "Admissions",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admissions", path: "/admissions" },
      {
        name: "Programmes & Eligibility",
        path: "/admissions/programmes-eligibility",
      },
    ],
    priority: 0.9,
  },
  "/admissions/programmes-offered": {
    path: "/admissions/programmes-offered",
    title: "Degree Programmes Offered | St. Ann's College for Women Guntur",
    description:
      "Explore every ANU-affiliated UG and AICTE-approved PG degree course offered for women students at St. Ann's College, Gorantla, Guntur.",
    primaryKeyword: "Degree Courses at St. Ann's College Guntur",
    h1: "Undergraduate & Postgraduate Programmes Offered",
    section: "Admissions",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admissions", path: "/admissions" },
      {
        name: "Programmes Offered",
        path: "/admissions/programmes-offered",
      },
    ],
    priority: 0.85,
  },
  "/admissions/eligibility-criteria": {
    path: "/admissions/eligibility-criteria",
    title: "Admission Eligibility Criteria | St. Ann's College Guntur",
    description:
      "Check Intermediate and degree eligibility criteria, AP OAMDC and AP ICET norms for UG & PG admissions at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Admission Eligibility Criteria St. Ann's Guntur",
    h1: "Admission Eligibility Criteria",
    section: "Eligibility Criteria",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admissions", path: "/admissions" },
      {
        name: "Eligibility Criteria",
        path: "/admissions/eligibility-criteria",
      },
    ],
    priority: 0.85,
  },
  "/admissions/admission-policy-process": {
    path: "/admissions/admission-policy-process",
    title: "Admission Policy & Application Process | St. Ann's Guntur",
    description:
      "Review transparent admission policy, step-by-step application guidelines and required certificates for St. Ann's College for Women, Guntur.",
    primaryKeyword: "Admission Policy St. Ann's College Guntur",
    h1: "Admission Policy & Application Process",
    section: "Admission Policy",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admissions", path: "/admissions" },
      {
        name: "Admission Policy & Process",
        path: "/admissions/admission-policy-process",
      },
    ],
    priority: 0.85,
  },
  "/admissions/prospectus-brochures": {
    path: "/admissions/prospectus-brochures",
    title: "College Prospectus & Course Brochures | St. Ann's Guntur",
    description:
      "Download official digital prospectus, UG & PG course pamphlets and student information handbook from St. Ann's College for Women, Guntur.",
    primaryKeyword: "St. Ann's College Prospectus Guntur",
    h1: "Digital Prospectus & Course Brochures",
    section: "Admissions",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admissions", path: "/admissions" },
      {
        name: "Prospectus & Brochures",
        path: "/admissions/prospectus-brochures",
      },
    ],
    priority: 0.8,
  },
  "/admissions/admission-desk": {
    path: "/admissions/admission-desk",
    title: "Admission Helpdesk & Contact | St. Ann's College Guntur",
    description:
      "Connect with the Admissions Counselling Desk at St. Ann's College for Women, Gorantla, Guntur for course guidance, office timings and campus visits.",
    primaryKeyword: "Admission Helpline St. Ann's College Guntur",
    h1: "Admission Desk & Helpline Directory",
    section: "Admissions",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admissions", path: "/admissions" },
      { name: "Admission Desk", path: "/admissions/admission-desk" },
    ],
    priority: 0.8,
  },
  "/admissions/admission-information": {
    path: "/admissions/admission-information",
    title: "Statutory Admission Records & Intake | St. Ann's Guntur",
    description:
      "Verify year-wise sanctioned intake and admission statistics submitted under statutory transparency norms at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Sanctioned Intake St. Ann's College Guntur",
    h1: "Statutory Admission Records & Enrolment Data",
    section: "Admissions",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Admissions", path: "/admissions" },
      {
        name: "Admission Information",
        path: "/admissions/admission-information",
      },
    ],
    priority: 0.7,
  },

  // ── 5. Faculty ─────────────────────────────────────────────────────────────
  "/faculty": {
    path: "/faculty",
    title: "Faculty Directory & Academic Staff | St. Ann's Guntur",
    description:
      "Meet experienced Professors, Heads of Department, research guides and support staff at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Faculty at St. Ann's College for Women Guntur",
    h1: "Faculty Information & Academic Directory",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
    ],
    priority: 0.85,
    changeFrequency: "weekly",
  },
  "/faculty/teaching-staff": {
    path: "/faculty/teaching-staff",
    title: "Teaching Staff Directory | St. Ann's College for Women Guntur",
    description:
      "Browse qualified teaching faculty members, designations and academic credentials across UG & PG streams at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Teaching Faculty Directory St. Ann's Guntur",
    h1: "Teaching Staff Directory",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      { name: "Teaching Staff", path: "/faculty/teaching-staff" },
    ],
    priority: 0.8,
  },
  "/faculty/department-wise": {
    path: "/faculty/department-wise",
    title: "Department-Wise Faculty Profiles | St. Ann's College Guntur",
    description:
      "Explore department-wise faculty profiles spanning Science, Computer Applications, Commerce, MBA, MCA and Languages at St. Ann's College, Guntur.",
    primaryKeyword: "Department Faculty Profiles St. Ann's Guntur",
    h1: "Department-Wise Faculty Profiles",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      { name: "Department-Wise Faculty", path: "/faculty/department-wise" },
    ],
    priority: 0.8,
  },
  "/faculty/non-teaching-staff": {
    path: "/faculty/non-teaching-staff",
    title: "Non-Teaching & Lab Support Staff | St. Ann's College Guntur",
    description:
      "View administrative, technical and laboratory support staff supporting campus operations at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Non-Teaching Staff St. Ann's College Guntur",
    h1: "Administrative & Technical Support Staff",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      { name: "Non-Teaching Staff", path: "/faculty/non-teaching-staff" },
    ],
    priority: 0.65,
  },
  "/faculty/visiting-professors": {
    path: "/faculty/visiting-professors",
    title: "Visiting & Adjunct Scholars | St. Ann's College Guntur",
    description:
      "Discover visiting professors, subject experts and industry adjunct resource persons mentoring students at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Visiting Professors St. Ann's College Guntur",
    h1: "Visiting & Adjunct Faculty Scholars",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      {
        name: "Visiting Professors",
        path: "/faculty/visiting-professors",
      },
    ],
    priority: 0.65,
  },
  "/faculty/recruitment-policy": {
    path: "/faculty/recruitment-policy",
    title: "Faculty Recruitment Policy | St. Ann's College Guntur",
    description:
      "Read UGC and ANU aligned faculty selection norms, qualification standards and recruitment transparency at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Faculty Recruitment Policy St. Ann's Guntur",
    h1: "Faculty Recruitment Policy & Norms",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      {
        name: "Recruitment Policy",
        path: "/faculty/recruitment-policy",
      },
    ],
    priority: 0.65,
  },
  "/faculty/faculty-development": {
    path: "/faculty/faculty-development",
    title: "Faculty Development Programmes (FDP) | St. Ann's Guntur",
    description:
      "View Faculty Development Programmes (FDPs), orientation workshops and research skill upgrades at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Faculty Development Programmes St. Ann's Guntur",
    h1: "Faculty Development Programmes (FDP)",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      {
        name: "Faculty Development",
        path: "/faculty/faculty-development",
      },
    ],
    priority: 0.65,
  },
  "/faculty/faculty-achievements": {
    path: "/faculty/faculty-achievements",
    title: "Faculty Honors & Research Awards | St. Ann's College Guntur",
    description:
      "Celebrate doctoral awards, research publications, patents and state recognitions achieved by faculty at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Faculty Awards St. Ann's College Guntur",
    h1: "Faculty Honors, Awards & Achievements",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      {
        name: "Faculty Achievements",
        path: "/faculty/faculty-achievements",
      },
    ],
    priority: 0.7,
  },
  "/faculty/faculty-exchange": {
    path: "/faculty/faculty-exchange",
    title: "Faculty Exchange & Collaborations | St. Ann's College Guntur",
    description:
      "Explore faculty exchange programmes, invited lectures and inter-institutional collaborations at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Faculty Exchange St. Ann's College Guntur",
    h1: "Faculty Exchange & Academic Collaborations",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      { name: "Faculty Exchange", path: "/faculty/faculty-exchange" },
    ],
    priority: 0.65,
  },
  "/faculty/performance-appraisal": {
    path: "/faculty/performance-appraisal",
    title: "Faculty Appraisal & ASAR System | St. Ann's College Guntur",
    description:
      "Learn about annual self-appraisal (ASAR), student feedback and 360-degree academic review processes at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Faculty Appraisal System St. Ann's Guntur",
    h1: "Faculty Performance Appraisal System",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      {
        name: "Performance Appraisal",
        path: "/faculty/performance-appraisal",
      },
    ],
    priority: 0.65,
  },
  "/faculty/faculty-welfare": {
    path: "/faculty/faculty-welfare",
    title: "Faculty Welfare Schemes | St. Ann's College for Women Guntur",
    description:
      "Discover employee welfare initiatives, professional research seed support and staff facilities at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Faculty Welfare Schemes St. Ann's Guntur",
    h1: "Faculty Welfare Measures & Staff Support",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      { name: "Faculty Welfare", path: "/faculty/faculty-welfare" },
    ],
    priority: 0.65,
  },
  "/faculty/faculty-gallery": {
    path: "/faculty/faculty-gallery",
    title: "Faculty Events & FDP Gallery | St. Ann's College Guntur",
    description:
      "Browse photos from faculty development workshops, seminars, celebrations and honours at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Faculty Gallery St. Ann's College Guntur",
    h1: "Faculty Activity & Event Gallery",
    section: "Faculty Information",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Faculty", path: "/faculty" },
      { name: "Faculty Gallery", path: "/faculty/faculty-gallery" },
    ],
    priority: 0.6,
  },

  // ── 6. Training & Placements ───────────────────────────────────────────────
  "/placements": {
    path: "/placements",
    title: "Training & Placements | St. Ann's College for Women Guntur",
    description:
      "Explore campus recruitment drives, top IT & corporate recruiters, APSSDC skill training and placement statistics at St. Ann's College, Guntur.",
    primaryKeyword: "Campus Placements St. Ann's College Guntur",
    h1: "Training, Placements & Industry Linkages",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
    ],
    priority: 0.9,
    changeFrequency: "weekly",
  },
  "/placements/about-cell": {
    path: "/placements/about-cell",
    title: "About Training & Placement Cell | St. Ann's College Guntur",
    description:
      "Learn about the Career Guidance and Placement Cell objectives, aptitude training and corporate outreach at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Training and Placement Cell St. Ann's Guntur",
    h1: "About the Training & Placement Cell",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      { name: "About Placement Cell", path: "/placements/about-cell" },
    ],
    priority: 0.8,
  },
  "/placements/placements-recruitment": {
    path: "/placements/placements-recruitment",
    title: "Campus Recruitment & Recruiters | St. Ann's College Guntur",
    description:
      "See top recruiters including TCS, Infosys, Wipro, Capgemini, HCL, ICICI Bank and placement milestones at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Top Recruiters St. Ann's College Guntur",
    h1: "Campus Placements & Corporate Recruitment Drives",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      {
        name: "Placements & Recruitment",
        path: "/placements/placements-recruitment",
      },
    ],
    priority: 0.85,
  },
  "/placements/apssdc": {
    path: "/placements/apssdc",
    title: "APSSDC Skill Development Centre | St. Ann's College Guntur",
    description:
      "Explore APSSDC industry training programmes, technical certifications and coding bootcamps offered at St. Ann's College for Women, Guntur.",
    primaryKeyword: "APSSDC Skill Training St. Ann's College Guntur",
    h1: "APSSDC Skill Development Programmes",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      { name: "APSSDC Programmes", path: "/placements/apssdc" },
    ],
    priority: 0.75,
  },
  "/placements/skill-development-areas": {
    path: "/placements/skill-development-areas",
    title: "Career & Soft Skills Training | St. Ann's College Guntur",
    description:
      "Discover aptitude, quantitative reasoning, interview preparation and soft skills training modules at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Placement Skill Training St. Ann's Guntur",
    h1: "Skill Development Training Areas",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      {
        name: "Skill Development Areas",
        path: "/placements/skill-development-areas",
      },
    ],
    priority: 0.75,
  },
  "/placements/internships-industry-exposure": {
    path: "/placements/internships-industry-exposure",
    title: "Student Internships & Projects | St. Ann's College Guntur",
    description:
      "Learn about UG & PG internships, industrial visits and real-world live projects building job readiness at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Internships St. Ann's College for Women Guntur",
    h1: "Internships & Industry Exposure",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      {
        name: "Internships & Industry Exposure",
        path: "/placements/internships-industry-exposure",
      },
    ],
    priority: 0.75,
  },
  "/placements/competitive-exam-coaching": {
    path: "/placements/competitive-exam-coaching",
    title: "Competitive Exam Coaching | St. Ann's College Guntur",
    description:
      "Prepare for AP ICET, PG entrance, banking, SSC and government job exams with structured coaching at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Competitive Exam Coaching Women's College Guntur",
    h1: "Competitive Exam & Career Guidance",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      {
        name: "Competitive Exam Coaching",
        path: "/placements/competitive-exam-coaching",
      },
    ],
    priority: 0.75,
  },
  "/placements/industry-professional-engagement": {
    path: "/placements/industry-professional-engagement",
    title: "Industry Engagement & Corporate Drives | St. Ann's Guntur",
    description:
      "Explore HR summits, industry expert panels and corporate networking programmes organized by St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Industry Engagement St. Ann's College Guntur",
    h1: "Industry & Professional Engagement",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      {
        name: "Industry Engagement",
        path: "/placements/industry-professional-engagement",
      },
    ],
    priority: 0.7,
  },
  "/placements/mous": {
    path: "/placements/mous",
    title: "Industry MoUs & Partnerships | St. Ann's College Guntur",
    description:
      "View active Memoranda of Understanding (MoUs) with IT firms, training institutes and corporates benefiting students at St. Ann's College, Guntur.",
    primaryKeyword: "Corporate MoUs St. Ann's College Guntur",
    h1: "MoUs — Memoranda of Understanding",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      { name: "MoUs", path: "/placements/mous" },
    ],
    priority: 0.7,
  },
  "/placements/international-collaborations-global-engagement": {
    path: "/placements/international-collaborations-global-engagement",
    title: "Global Collaborations & Outreach | St. Ann's College Guntur",
    description:
      "Discover global higher-education pathways and international outreach initiatives for women students at St. Ann's College, Gorantla, Guntur.",
    primaryKeyword: "Global Collaborations St. Ann's College Guntur",
    h1: "International Collaborations & Global Engagement",
    section: "Training and Placements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Training & Placements", path: "/placements" },
      {
        name: "International Collaborations",
        path: "/placements/international-collaborations-global-engagement",
      },
    ],
    priority: 0.7,
  },

  // ── 7. Campus Infrastructure ───────────────────────────────────────────────
  "/infrastructure": {
    path: "/infrastructure",
    title: "Campus Facilities & Infrastructure | St. Ann's Guntur",
    description:
      "Tour smart classrooms, science & computer labs, central library, safe women's hostel, sports grounds and green campus at St. Ann's, Guntur.",
    primaryKeyword: "Women's College Campus Facilities in Guntur",
    h1: "Campus Infrastructure & Learning Facilities",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
    ],
    priority: 0.85,
    changeFrequency: "monthly",
  },
  "/infrastructure/campus-buildings": {
    path: "/infrastructure/campus-buildings",
    title: "Academic Campus & Buildings | St. Ann's College Guntur",
    description:
      "Explore spacious academic blocks, auditoriums and serene campus architecture in Gorantla, Guntur at St. Ann's College for Women.",
    primaryKeyword: "St. Ann's College Campus Buildings Guntur",
    h1: "Campus & Academic Buildings",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Campus & Buildings", path: "/infrastructure/campus-buildings" },
    ],
    priority: 0.75,
  },
  "/infrastructure/classrooms": {
    path: "/infrastructure/classrooms",
    title: "Smart Classrooms & Seminar Halls | St. Ann's College Guntur",
    description:
      "View ICT-equipped classrooms, interactive boards and ventilated seminar halls supporting focused learning at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Smart Classrooms St. Ann's College Guntur",
    h1: "Classrooms & Seminar Halls",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Classrooms", path: "/infrastructure/classrooms" },
    ],
    priority: 0.75,
  },
  "/infrastructure/library": {
    path: "/infrastructure/library",
    title: "Central Library & Digital Resources | St. Ann's Guntur",
    description:
      "Access thousands of academic volumes, N-LIST / DELNET digital journals and reading rooms at the Central Library of St. Ann's College, Guntur.",
    primaryKeyword: "Central Library St. Ann's College Guntur",
    h1: "Central Library & Information Centre",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Library", path: "/infrastructure/library" },
    ],
    priority: 0.8,
  },
  "/infrastructure/ict-digital": {
    path: "/infrastructure/ict-digital",
    title: "ICT & High-Speed Digital Campus | St. Ann's College Guntur",
    description:
      "Explore Wi-Fi connectivity, computer workstations and digital infrastructure powering modern courses at St. Ann's College for Women, Guntur.",
    primaryKeyword: "ICT Digital Infrastructure St. Ann's Guntur",
    h1: "ICT & Digital Infrastructure",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "ICT & Digital Infra", path: "/infrastructure/ict-digital" },
    ],
    priority: 0.75,
  },
  "/infrastructure/laboratories": {
    path: "/infrastructure/laboratories",
    title: "Science & Computer Laboratories | St. Ann's College Guntur",
    description:
      "Discover dedicated Physics, Chemistry, Biotechnology, Microbiology and Computer Science laboratories at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Science and Computer Labs St. Ann's Guntur",
    h1: "Science & Computing Laboratories",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Laboratories", path: "/infrastructure/laboratories" },
    ],
    priority: 0.8,
  },
  "/infrastructure/skill-development": {
    path: "/infrastructure/skill-development",
    title: "Skill Development Centre | St. Ann's College for Women Guntur",
    description:
      "Train at campus career labs, communication hubs and employability skill rooms at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Skill Development Centre St. Ann's Guntur",
    h1: "Campus Skill Development Centre",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      {
        name: "Skill Development Centre",
        path: "/infrastructure/skill-development",
      },
    ],
    priority: 0.7,
  },
  "/infrastructure/hostel": {
    path: "/infrastructure/hostel",
    title: "Safe Women's Hostel Facilities | St. Ann's College Guntur",
    description:
      "Explore secure on-campus women's hostel accommodation, nutritious dining, warden care and 24/7 security at St. Ann's College, Gorantla, Guntur.",
    primaryKeyword: "Women's College with Hostel in Guntur",
    h1: "On-Campus Women's Hostel & Dining Facilities",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Women's Hostel", path: "/infrastructure/hostel" },
    ],
    priority: 0.85,
  },
  "/infrastructure/canteen": {
    path: "/infrastructure/canteen",
    title: "Hygienic Campus Canteen | St. Ann's College for Women Guntur",
    description:
      "Visit the clean, affordable campus cafeteria serving fresh meals and refreshments for students and staff at St. Ann's College, Guntur.",
    primaryKeyword: "Campus Canteen St. Ann's College Guntur",
    h1: "Campus Canteen & Refreshment Facilities",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Canteen", path: "/infrastructure/canteen" },
    ],
    priority: 0.65,
  },
  "/infrastructure/health-centre": {
    path: "/infrastructure/health-centre",
    title: "Campus Health & First-Aid Centre | St. Ann's Guntur",
    description:
      "Learn about campus health room, first-aid care, periodic health check-ups and wellness support at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Campus Health Centre St. Ann's Guntur",
    h1: "Health Centre & Medical First-Aid",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Health Centre", path: "/infrastructure/health-centre" },
    ],
    priority: 0.65,
  },
  "/infrastructure/sports-games": {
    path: "/infrastructure/sports-games",
    title: "Sports Grounds, Games & Gym | St. Ann's College Guntur",
    description:
      "Explore outdoor courts, indoor games, yoga studio and fitness facilities supporting athletics at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Sports Facilities St. Ann's College Guntur",
    h1: "Sports, Games & Gymnasium Facilities",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Sports, Games & Gym", path: "/infrastructure/sports-games" },
    ],
    priority: 0.75,
  },
  "/infrastructure/cultural-recreation": {
    path: "/infrastructure/cultural-recreation",
    title: "Auditorium & Cultural Spaces | St. Ann's College Guntur",
    description:
      "Discover seminar halls, open-air stage and cultural activity hubs nurturing creative student talent at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Cultural Auditorium St. Ann's College Guntur",
    h1: "Cultural & Recreational Spaces",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      {
        name: "Cultural & Recreation",
        path: "/infrastructure/cultural-recreation",
      },
    ],
    priority: 0.65,
  },
  "/infrastructure/safety-security": {
    path: "/infrastructure/safety-security",
    title: "Campus Safety & 24/7 Security | St. Ann's College Guntur",
    description:
      "Explore CCTV monitoring, gated campus access, security personnel and disaster preparedness at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Safe Women's College Campus in Guntur",
    h1: "Campus Safety, Security & Disaster Management",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Safety & Security", path: "/infrastructure/safety-security" },
    ],
    priority: 0.75,
  },
  "/infrastructure/green-campus": {
    path: "/infrastructure/green-campus",
    title: "Green Campus & Solar Energy | St. Ann's College Guntur",
    description:
      "Learn about rainwater harvesting, solar power, plastic-free drives and eco-friendly lush landscaping at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Green Campus Initiatives St. Ann's Guntur",
    h1: "Green Campus & Environmental Sustainability",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Green Campus", path: "/infrastructure/green-campus" },
    ],
    priority: 0.7,
  },
  "/infrastructure/inclusive-access": {
    path: "/infrastructure/inclusive-access",
    title: "Barrier-Free Campus Access | St. Ann's College Guntur",
    description:
      "Explore ramps, elevators, accessible restrooms and Divyangjan-friendly infrastructure across St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Barrier Free Campus Access St. Ann's Guntur",
    h1: "Barrier-Free & Inclusive Campus Access",
    section: "Campus Facilities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Infrastructure", path: "/infrastructure" },
      { name: "Barrier-Free Access", path: "/infrastructure/inclusive-access" },
    ],
    priority: 0.65,
  },

  // ── 8. Student Support Services ────────────────────────────────────────────
  "/student-support": {
    path: "/student-support",
    title: "Student Support, NSS & Welfare | St. Ann's College Guntur",
    description:
      "Explore Anti-Ragging, ICC, Counselling, Scholarships, Mentor-Mentee care, Sports, NCC & NSS at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Student Support Services St. Ann's Guntur",
    h1: "Student Support, Welfare & Co-Curricular Activities",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
    ],
    priority: 0.85,
    changeFrequency: "monthly",
  },
  "/student-support/anti-ragging": {
    path: "/student-support/anti-ragging",
    title: "Anti-Ragging Committee & Policy | St. Ann's College Guntur",
    description:
      "Learn about zero-tolerance anti-ragging compliance, UGC helpline contacts and campus safety monitoring at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Anti Ragging Committee St. Ann's College",
    h1: "Anti-Ragging Committee & Zero-Tolerance Policy",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      { name: "Anti-Ragging Committee", path: "/student-support/anti-ragging" },
    ],
    priority: 0.75,
  },
  "/student-support/grievance-redressal": {
    path: "/student-support/grievance-redressal",
    title: "Student Grievance Redressal Cell | St. Ann's College Guntur",
    description:
      "Access fair, prompt student grievance resolution mechanisms, committee details and online reporting at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Student Grievance Redressal St. Ann's Guntur",
    h1: "Student Grievance Redressal Cell",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Grievance Redressal",
        path: "/student-support/grievance-redressal",
      },
    ],
    priority: 0.75,
  },
  "/student-support/internal-complaints": {
    path: "/student-support/internal-complaints",
    title: "Internal Complaints Committee (ICC) | St. Ann's Guntur",
    description:
      "Review Internal Complaints Committee (ICC) guidelines ensuring workplace and campus dignity at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Internal Complaints Committee St. Ann's Guntur",
    h1: "Internal Complaints Committee (ICC)",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Internal Complaints Committee",
        path: "/student-support/internal-complaints",
      },
    ],
    priority: 0.75,
  },
  "/student-support/women-empowerment": {
    path: "/student-support/women-empowerment",
    title: "Women Empowerment Cell | St. Ann's College for Women Guntur",
    description:
      "Explore leadership workshops, legal awareness, self-confidence drives and gender equity programmes at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Women Empowerment Cell St. Ann's Guntur",
    h1: "Women Empowerment Cell",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Women Empowerment Cell",
        path: "/student-support/women-empowerment",
      },
    ],
    priority: 0.75,
  },
  "/student-support/equal-opportunity": {
    path: "/student-support/equal-opportunity",
    title: "Equal Opportunity & SC/ST Cell | St. Ann's College Guntur",
    description:
      "Discover inclusive equity initiatives, SC/ST/OBC/Minority scholarship guidance and Equal Opportunity Cell support at St. Ann's College, Guntur.",
    primaryKeyword: "Equal Opportunity Cell St. Ann's Guntur",
    h1: "Equal Opportunity (SC/ST/OBC & Minority) Cell",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Equal Opportunity Cell",
        path: "/student-support/equal-opportunity",
      },
    ],
    priority: 0.7,
  },
  "/student-support/student-counselling": {
    path: "/student-support/student-counselling",
    title: "Student Counselling & Wellness Cell | St. Ann's Guntur",
    description:
      "Access confidential academic, career and mental wellness counselling support for students at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Student Counselling Cell St. Ann's Guntur",
    h1: "Student Counselling & Mental Wellness Cell",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Student Counselling",
        path: "/student-support/student-counselling",
      },
    ],
    priority: 0.7,
  },
  "/student-support/mentor-mentee": {
    path: "/student-support/mentor-mentee",
    title: "Mentor–Mentee Guidance System | St. Ann's College Guntur",
    description:
      "Learn how dedicated faculty mentors track attendance, academic goals and holistic growth for each student at St. Ann's College, Guntur.",
    primaryKeyword: "Mentor Mentee System St. Ann's College",
    h1: "Mentor–Mentee Student Support System",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      { name: "Mentor–Mentee System", path: "/student-support/mentor-mentee" },
    ],
    priority: 0.7,
  },
  "/student-support/parent-association": {
    path: "/student-support/parent-association",
    title: "Parent Association & Meets | St. Ann's College Guntur",
    description:
      "Explore collaborative parent-teacher meetings, progress feedback and family engagement at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Parent Association St. Ann's College Guntur",
    h1: "Parent–Teacher Association & Engagement",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Parent Association",
        path: "/student-support/parent-association",
      },
    ],
    priority: 0.65,
  },
  "/student-support/scholarships-welfare": {
    path: "/student-support/scholarships-welfare",
    title: "Scholarships & Financial Aid | St. Ann's College Guntur",
    description:
      "Explore AP Jagananna Vidya Deevena, merit freeships and institutional welfare scholarships for women students at St. Ann's College, Guntur.",
    primaryKeyword: "Scholarships at St. Ann's College for Women Guntur",
    h1: "Student Welfare & Scholarship Assistance",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Scholarships & Welfare",
        path: "/student-support/scholarships-welfare",
      },
    ],
    priority: 0.8,
  },
  "/student-support/divyangjan-support": {
    path: "/student-support/divyangjan-support",
    title: "Divyangjan Support & Accessibility | St. Ann's Guntur",
    description:
      "View barrier-free learning assistance, scribe provisions and inclusive support services for differently-abled students at St. Ann's College.",
    primaryKeyword: "Divyangjan Support St. Ann's College Guntur",
    h1: "Support for Divyangjan Students",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Divyangjan Support",
        path: "/student-support/divyangjan-support",
      },
    ],
    priority: 0.65,
  },
  "/student-support/student-feedback": {
    path: "/student-support/student-feedback",
    title: "Student Feedback & Satisfaction | St. Ann's College Guntur",
    description:
      "Examine structured student feedback collection and academic improvement actions implemented at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Student Feedback St. Ann's College Guntur",
    h1: "Student Feedback & Satisfaction Surveys",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Student Feedback",
        path: "/student-support/student-feedback",
      },
    ],
    priority: 0.65,
  },
  "/student-support/sports-facilities": {
    path: "/student-support/sports-facilities",
    title: "Physical Education & Sports Hub | St. Ann's College Guntur",
    description:
      "Discover athletics courts, indoor play zones and physical education mentoring for women athletes at St. Ann's College, Gorantla, Guntur.",
    primaryKeyword: "College Sports Facilities Women Guntur",
    h1: "Physical Education & Sports Playing Areas",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Sports Facilities",
        path: "/student-support/sports-facilities",
      },
    ],
    priority: 0.7,
  },
  "/student-support/sports-competitions": {
    path: "/student-support/sports-competitions",
    title: "Intramural Sports Meets | St. Ann's College for Women Guntur",
    description:
      "View annual intra-college sports competitions, house tournaments and athletic festivals at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Intramural Sports St. Ann's College Guntur",
    h1: "Intramural & Campus Sports Competitions",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Sports Competitions",
        path: "/student-support/sports-competitions",
      },
    ],
    priority: 0.65,
  },
  "/student-support/sports-achievements": {
    path: "/student-support/sports-achievements",
    title: "Sports Laurels & University Medals | St. Ann's Guntur",
    description:
      "Celebrate ANU inter-collegiate, state and national athletic medals earned by students of St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Sports Achievements St. Ann's College Guntur",
    h1: "Inter-Collegiate & State Sports Achievements",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Sports Achievements",
        path: "/student-support/sports-achievements",
      },
    ],
    priority: 0.7,
  },
  "/student-support/self-defense-safety": {
    path: "/student-support/self-defense-safety",
    title: "Self-Defense & Safety Training | St. Ann's College Guntur",
    description:
      "Explore martial arts, self-defense workshops and personal empowerment camps organized for women students at St. Ann's College, Guntur.",
    primaryKeyword: "Women Self Defense Training St. Ann's Guntur",
    h1: "Self-Defense & Personal Safety Training",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Self-Defense Training",
        path: "/student-support/self-defense-safety",
      },
    ],
    priority: 0.65,
  },
  "/student-support/fitness-wellness": {
    path: "/student-support/fitness-wellness",
    title: "Yoga, Fitness & Wellness Activities | St. Ann's Guntur",
    description:
      "Join International Yoga Day sessions, aerobics and holistic wellness initiatives for students at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Yoga and Fitness St. Ann's College Guntur",
    h1: "Fitness, Yoga & Wellness Programmes",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Fitness & Wellness",
        path: "/student-support/fitness-wellness",
      },
    ],
    priority: 0.65,
  },
  "/student-support/sports-gallery": {
    path: "/student-support/sports-gallery",
    title: "Sports Photo Gallery | St. Ann's College for Women Guntur",
    description:
      "Explore action photos from annual sports days, prize distributions and campus tournaments at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Sports Gallery St. Ann's College Guntur",
    h1: "Sports Events & Activity Gallery",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      { name: "Sports Gallery", path: "/student-support/sports-gallery" },
    ],
    priority: 0.6,
  },
  "/student-support/nss-activities": {
    path: "/student-support/nss-activities",
    title: "National Service Scheme (NSS) | St. Ann's College Guntur",
    description:
      "Explore blood donation camps, rural outreach and community leadership led by NSS units at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "NSS Activities St. Ann's College Guntur",
    h1: "National Service Scheme (NSS) Activities",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      { name: "NSS Activities", path: "/student-support/nss-activities" },
    ],
    priority: 0.75,
  },
  "/student-support/ncc-activities": {
    path: "/student-support/ncc-activities",
    title: "National Cadet Corps (NCC) | St. Ann's College Guntur",
    description:
      "Discover NCC parades, Republic Day camps, discipline training and cadet leadership at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "NCC Wing St. Ann's College for Women Guntur",
    h1: "National Cadet Corps (NCC) Wing",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      { name: "NCC Activities", path: "/student-support/ncc-activities" },
    ],
    priority: 0.75,
  },
  "/student-support/red-ribbon-club": {
    path: "/student-support/red-ribbon-club",
    title: "Red Ribbon Club (RRC) | St. Ann's College for Women Guntur",
    description:
      "Learn about health awareness drives, blood grouping camps and youth outreach led by Red Ribbon Club at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Red Ribbon Club St. Ann's College Guntur",
    h1: "Red Ribbon Club (RRC)",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      { name: "Red Ribbon Club", path: "/student-support/red-ribbon-club" },
    ],
    priority: 0.65,
  },
  "/student-support/mother-gnanamma": {
    path: "/student-support/mother-gnanamma",
    title: "Mother Gnanamma Outreach Forum | St. Ann's College Guntur",
    description:
      "Explore compassionate social service and community empowerment programmes inspired by Servant of God Mother Gnanamma at St. Ann's, Guntur.",
    primaryKeyword: "Mother Gnanamma Outreach St. Ann's Guntur",
    h1: "Mother Gnanamma Social Outreach",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Mother Gnanamma Outreach",
        path: "/student-support/mother-gnanamma",
      },
    ],
    priority: 0.65,
  },
  "/student-support/eco-club": {
    path: "/student-support/eco-club",
    title: "Eco Club & Green Initiatives | St. Ann's College Guntur",
    description:
      "View tree plantation drives, zero-plastic awareness and sustainability campaigns led by Eco Club at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Eco Club St. Ann's College Guntur",
    h1: "Eco Club & Environmental Awareness",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      { name: "Eco Club", path: "/student-support/eco-club" },
    ],
    priority: 0.65,
  },
  "/student-support/unnat-bharat-abhiyan": {
    path: "/student-support/unnat-bharat-abhiyan",
    title: "Unnat Bharat Abhiyan (UBA) | St. Ann's College Guntur",
    description:
      "Explore adopted village surveys, literacy campaigns and rural development drives under Unnat Bharat Abhiyan at St. Ann's College, Guntur.",
    primaryKeyword: "Unnat Bharat Abhiyan St. Ann's Guntur",
    h1: "Unnat Bharat Abhiyan (UBA) Community Outreach",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Unnat Bharat Abhiyan",
        path: "/student-support/unnat-bharat-abhiyan",
      },
    ],
    priority: 0.65,
  },
  "/student-support/workshops-seminars": {
    path: "/student-support/workshops-seminars",
    title: "Student Capacity Building Workshops | St. Ann's Guntur",
    description:
      "Explore student leadership seminars, life-skill workshops and personality development sessions at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Capacity Building Workshops St. Ann's Guntur",
    h1: "Student Workshops & Capacity Building",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Workshops & Seminars",
        path: "/student-support/workshops-seminars",
      },
    ],
    priority: 0.65,
  },
  "/student-support/student-achievements": {
    path: "/student-support/student-achievements",
    title: "University Ranks & Student Distinctions | St. Ann's Guntur",
    description:
      "Celebrate academic top rankers, inter-collegiate winners and outstanding students of St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "University Ranks St. Ann's College Guntur",
    h1: "Student Laurels & University Ranks",
    section: "Student Support",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Student Support", path: "/student-support" },
      {
        name: "Student Achievements",
        path: "/student-support/student-achievements",
      },
    ],
    priority: 0.75,
  },

  // ── 9. Research & Publications ─────────────────────────────────────────────
  "/research-innovation": {
    path: "/research-innovation",
    title: "Research, Publications & IPR | St. Ann's College Guntur",
    description:
      "Explore the Research & Development Cell (RDC), faculty publications, patents, IPR Cell, EDC and IIC innovations at St. Ann's College, Guntur.",
    primaryKeyword: "Research and Publications St. Ann's College Guntur",
    h1: "Research, Publications & Innovation Ecosystem",
    section: "Research and Publications",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Research & Innovation", path: "/research-innovation" },
    ],
    priority: 0.85,
    changeFrequency: "monthly",
  },

  // ── 10. Alumni ─────────────────────────────────────────────────────────────
  "/alumni": {
    path: "/alumni",
    title: "Alumni Association & Network | St. Ann's College Guntur",
    description:
      "Connect with the registered St. Ann's Alumni Association (Reg. 307/2022), notable alumnae, reunions and mentorship in Gorantla, Guntur.",
    primaryKeyword: "Alumni Network St. Ann's College Guntur",
    h1: "St. Ann's College Alumni Association & Network",
    section: "Alumni",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Alumni", path: "/alumni" },
    ],
    priority: 0.8,
    changeFrequency: "monthly",
  },

  // ── 11. Quality Assurance / IQAC / NAAC ────────────────────────────────────
  "/quality-assurance": {
    path: "/quality-assurance",
    title: "IQAC Cell & Quality Assurance | St. Ann's College Guntur",
    description:
      "Explore the Internal Quality Assurance Cell (IQAC), NAAC Cycle I Grade 'A', AQAR reports, audits and best practices at St. Ann's College, Guntur.",
    primaryKeyword: "IQAC St. Ann's College for Women Guntur",
    h1: "Internal Quality Assurance Cell (IQAC)",
    section: "IQAC",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance (IQAC)", path: "/quality-assurance" },
    ],
    priority: 0.85,
    changeFrequency: "monthly",
  },
  "/quality-assurance/about-iqac": {
    path: "/quality-assurance/about-iqac",
    title: "About IQAC Objectives & Team | St. Ann's College Guntur",
    description:
      "Learn about IQAC objectives, committee composition and continuous academic quality benchmarks at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "About IQAC St. Ann's College Guntur",
    h1: "About the Internal Quality Assurance Cell (IQAC)",
    section: "IQAC",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      { name: "About IQAC", path: "/quality-assurance/about-iqac" },
    ],
    priority: 0.8,
  },
  "/quality-assurance/iqac-meetings-planning": {
    path: "/quality-assurance/iqac-meetings-planning",
    title: "IQAC Meetings & Quality Planning | St. Ann's Guntur",
    description:
      "Review IQAC meeting minutes, action plans and academic quality resolutions implemented at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "IQAC Meeting Minutes St. Ann's College Guntur",
    h1: "IQAC Meetings & Quality Planning",
    section: "IQAC",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      {
        name: "IQAC Meetings",
        path: "/quality-assurance/iqac-meetings-planning",
      },
    ],
    priority: 0.7,
  },
  "/quality-assurance/iqac-audits-enhancement": {
    path: "/quality-assurance/iqac-audits-enhancement",
    title: "AAA Audits & Student Surveys | St. Ann's College Guntur",
    description:
      "Examine Academic & Administrative Audits (AAA), stakeholder feedback analyses and quality initiatives at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Academic Administrative Audit St. Ann's Guntur",
    h1: "IQAC Audits & Quality Enhancement",
    section: "IQAC",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      {
        name: "IQAC Audits",
        path: "/quality-assurance/iqac-audits-enhancement",
      },
    ],
    priority: 0.7,
  },
  "/quality-assurance/best-practices": {
    path: "/quality-assurance/best-practices",
    title: "Institutional Best Practices | St. Ann's College Guntur",
    description:
      "Discover signature educational and community best practices driving holistic women's excellence at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Best Practices St. Ann's College Guntur",
    h1: "Institutional Best Practices",
    section: "IQAC",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      { name: "Best Practices", path: "/quality-assurance/best-practices" },
    ],
    priority: 0.75,
  },
  "/quality-assurance/institutional-distinctiveness": {
    path: "/quality-assurance/institutional-distinctiveness",
    title: "Institutional Distinctiveness | St. Ann's College Guntur",
    description:
      "Learn how rural and semi-urban women's empowerment sets St. Ann's College for Women, Gorantla, Guntur apart in higher education.",
    primaryKeyword: "Institutional Distinctiveness St. Ann's Guntur",
    h1: "Institutional Distinctiveness",
    section: "IQAC",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      {
        name: "Institutional Distinctiveness",
        path: "/quality-assurance/institutional-distinctiveness",
      },
    ],
    priority: 0.75,
  },
  "/quality-assurance/naac-cycle-1": {
    path: "/quality-assurance/naac-cycle-1",
    title: "NAAC Accreditation Cycle I (Grade A) | St. Ann's Guntur",
    description:
      "Inspect NAAC Cycle I SSR records, Grade 'A' (CGPA 3.09) certification and peer assessment reports of St. Ann's College for Women, Guntur.",
    primaryKeyword: "NAAC Accreditation St. Ann's College Guntur",
    h1: "NAAC Accreditation — Cycle I Records",
    section: "Accreditation",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      { name: "NAAC Cycle I", path: "/quality-assurance/naac-cycle-1" },
    ],
    priority: 0.85,
  },
  "/quality-assurance/aqar-reports": {
    path: "/quality-assurance/aqar-reports",
    title: "AQAR Annual Quality Reports | St. Ann's College Guntur",
    description:
      "Download Annual Quality Assurance Reports (AQAR) submitted by the IQAC of St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "AQAR Reports St. Ann's College Guntur",
    h1: "AQAR — Annual Quality Assurance Reports",
    section: "IQAC",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      { name: "AQAR Reports", path: "/quality-assurance/aqar-reports" },
    ],
    priority: 0.75,
  },
  "/quality-assurance/iqac-gallery": {
    path: "/quality-assurance/iqac-gallery",
    title: "IQAC Quality Activity Gallery | St. Ann's College Guntur",
    description:
      "View photo documentation of IQAC seminars, quality workshops and accreditation reviews at St. Ann's College for Women, Guntur.",
    primaryKeyword: "IQAC Gallery St. Ann's College Guntur",
    h1: "IQAC & Accreditation Activity Gallery",
    section: "IQAC",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      { name: "IQAC Gallery", path: "/quality-assurance/iqac-gallery" },
    ],
    priority: 0.6,
  },
  "/naac-peer-team": {
    path: "/naac-peer-team",
    title: "NAAC Peer Team Visit Report & Gallery | St. Ann's Guntur",
    description:
      "Explore the NAAC Peer Team Visit documentation, exit meeting highlights and photo gallery at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "NAAC Peer Team Visit St. Ann's College Guntur",
    h1: "NAAC Peer Team Visit — Gallery & Documentation",
    section: "Gallery",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Quality Assurance", path: "/quality-assurance" },
      { name: "NAAC Peer Team Visit", path: "/naac-peer-team" },
    ],
    priority: 0.8,
  },

  // ── 12. Mandatory Disclosures, Events, Notices & Contact ───────────────────
  "/mandatory-disclosures": {
    path: "/mandatory-disclosures",
    title: "AICTE, ANU & UGC Disclosures | St. Ann's College Guntur",
    description:
      "Review mandatory statutory disclosures, AICTE approvals, ANU orders, UGC 2(f), RTI cell and audited statements of St. Ann's College, Guntur.",
    primaryKeyword: "Mandatory Disclosures St. Ann's College Guntur",
    h1: "Mandatory Statutory Disclosures & Compliance",
    section: "Accreditation & Compliance",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Mandatory Disclosures", path: "/mandatory-disclosures" },
    ],
    priority: 0.8,
    changeFrequency: "monthly",
  },
  "/events": {
    path: "/events",
    title: "Campus Events, Workshops & Gallery | St. Ann's Guntur",
    description:
      "Discover upcoming college events, seminars, cultural fests, NSS drives and activity photo galleries at St. Ann's College for Women, Guntur.",
    primaryKeyword: "College Events and Activities Guntur",
    h1: "Events & Activities — St. Ann's College for Women",
    section: "Events and Activities",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Events & Activities", path: "/events" },
    ],
    priority: 0.85,
    changeFrequency: "weekly",
  },
  "/notices": {
    path: "/notices",
    title: "Official Notices & Circulars | St. Ann's College Guntur",
    description:
      "Check latest exam notifications, admission dates, timetable circulars and announcements from St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "College Notices and Circulars St. Ann's Guntur",
    h1: "Notices, Circulars & Announcements",
    section: "News and Announcements",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Notices & Circulars", path: "/notices" },
    ],
    priority: 0.85,
    changeFrequency: "daily",
  },
  "/contact": {
    path: "/contact",
    title: "Contact Us & Campus Location | St. Ann's College Guntur",
    description:
      "Contact St. Ann's College for Women, Gorantla, Guntur – 522034. Call 0863-2236470 or +91 7382104655 for admissions, campus map and enquiries.",
    primaryKeyword: "Contact St. Ann's College for Women Guntur",
    h1: "Contact St. Ann's College for Women, Guntur",
    section: "Contact Us",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact" },
    ],
    priority: 0.9,
    changeFrequency: "monthly",
  },

  // ── 13. Courses Routes (Legacy / Course Detail Pages) ──────────────────────
  "/courses": {
    path: "/courses",
    title: "Courses Directory | St. Ann's College for Women Guntur",
    description:
      "Explore undergraduate and postgraduate programmes offered by St. Ann's College for Women, Gorantla, Guntur affiliated to Acharya Nagarjuna University.",
    primaryKeyword: "Courses at St. Ann's College Guntur",
    h1: "Academic Courses Overview",
    section: "Courses",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Courses", path: "/courses" },
    ],
    noindex: true,
    canonicalOverride: "/academics/academic-programmes/undergraduate-programmes",
  },
  "/courses/bachelor-of-computer-science": {
    path: "/courses/bachelor-of-computer-science",
    title: "B.Sc Computer Science Course | St. Ann's College Guntur",
    description:
      "Study B.Sc Computer Science (Honours) in Guntur at St. Ann's College for Women with programming labs, database systems and IT placement support.",
    primaryKeyword: "B.Sc Computer Science Course in Guntur",
    h1: "B.Sc Computer Science (Honours)",
    section: "Individual UG Course",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics/academic-programmes/undergraduate-programmes" },
      {
        name: "B.Sc Computer Science",
        path: "/courses/bachelor-of-computer-science",
      },
    ],
    priority: 0.8,
    programType: "UG",
  },
  "/courses/master-of-business-administration": {
    path: "/courses/master-of-business-administration",
    title: "MBA Programme in Guntur | St. Ann's College for Women",
    description:
      "Pursue an AICTE-approved MBA in Finance, HR or Marketing at St. Ann's College for Women, Guntur with case-based learning and placement drives.",
    primaryKeyword: "MBA Course in Guntur for Women",
    h1: "Master of Business Administration (MBA)",
    section: "Individual PG Course",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics/academic-programmes/postgraduate-programmes" },
      {
        name: "MBA Programme",
        path: "/courses/master-of-business-administration",
      },
    ],
    priority: 0.8,
    programType: "PG",
  },
  "/courses/bcom-computer-applications": {
    path: "/courses/bcom-computer-applications",
    title: "B.Com Computer Applications | St. Ann's College Guntur",
    description:
      "Enroll in B.Com Computer Applications (Honours) in Guntur combining accounting, ERP Tally, DBMS and corporate banking preparation for women.",
    primaryKeyword: "B.Com Computer Applications College in Guntur",
    h1: "B.Com (Computer Applications) Honours",
    section: "Individual UG Course",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics/academic-programmes/undergraduate-programmes" },
      {
        name: "B.Com Computer Applications",
        path: "/courses/bcom-computer-applications",
      },
    ],
    priority: 0.8,
    programType: "UG",
  },
  "/courses/ba-psychology-literature": {
    path: "/courses/ba-psychology-literature",
    title: "BA Psychology & Literature | St. Ann's College Guntur",
    description:
      "Explore Psychology and English Literature degree studies at St. Ann's College for Women, Gorantla, Guntur fostering analytical communication.",
    primaryKeyword: "BA Psychology Literature Guntur",
    h1: "BA Psychology & Literature",
    section: "Individual UG Course",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics/academic-programmes/undergraduate-programmes" },
      {
        name: "BA Psychology & Literature",
        path: "/courses/ba-psychology-literature",
      },
    ],
    priority: 0.7,
    programType: "UG",
  },
};

/**
 * Alias slug normalization maps so friendly/legacy URLs resolve metadata cleanly
 * while setting self/canonical URLs without creating duplicate-content issues.
 */
const ADMISSIONS_ALIASES: Record<string, string> = {
  programmes: "programmes-eligibility",
  intake: "programmes-eligibility",
  "fee-structure": "programmes-eligibility",
  "scholarships-freeships": "programmes-eligibility",
  eligibility: "eligibility-criteria",
  "policy-process": "admission-policy-process",
  process: "admission-policy-process",
  guidelines: "admission-policy-process",
  procedure: "admission-policy-process",
  "rules-regulations": "admission-policy-process",
  prospectus: "prospectus-brochures",
  brochures: "prospectus-brochures",
  "student-handbook": "prospectus-brochures",
  desk: "admission-desk",
  contact: "admission-desk",
  information: "admission-information",
  records: "admission-information",
  "admission-statistics": "admission-information",
};

const PLACEMENTS_ALIASES: Record<string, string> = {
  "apssdc-skill-programs": "apssdc",
};

const INFRASTRUCTURE_ALIASES: Record<string, string> = {
  "sports-facilities": "sports-games",
  "hostel-amenities": "hostel",
};

const STUDENT_SUPPORT_ALIASES: Record<string, string> = {
  "anti-ragging-cell": "anti-ragging",
  "grievance-redressal-cell": "grievance-redressal",
  "internal-complaints-committee": "internal-complaints",
  "women-empowerment-cell": "women-empowerment",
  "sc-st-minority-cell": "equal-opportunity",
  "counseling-centre": "student-counselling",
  "environmental-social": "eco-club",
  "capacity-building": "workshops-seminars",
  "academic-achievements": "student-achievements",
};

const QA_ALIASES: Record<string, string> = {
  iqac: "about-iqac",
  naac: "naac-cycle-1",
  aqar: "aqar-reports",
  meetings: "iqac-meetings-planning",
  audit: "iqac-audits-enhancement",
  "quality-initiatives": "iqac-audits-enhancement",
  feedback: "iqac-audits-enhancement",
  surveys: "iqac-audits-enhancement",
  gallery: "iqac-gallery",
};

const DEPARTMENT_ALIASES: Record<string, string> = {
  "department-of-computer-applications-bca": "department-of-bca",
  "department-of-computer-science-applications": "department-of-computer-science",
  "department-of-computer-science-cs-artificial-intelligence":
    "department-of-artificial-intelligence",
  "department-of-telugu-wing": "department-of-telugu",
  "department-of-oriental-languages": "department-of-telugu",
  "department-of-sanskrit-hindi-wing": "department-of-sanskrit-hindi",
  "department-of-oriental-languages-telugu-sanskrit-hindi":
    "department-of-sanskrit-hindi",
};

const ACADEMICS_CATEGORY_META: Record<string, SeoRouteEntry> = {
  "academic-programmes": {
    path: "/academics/academic-programmes/undergraduate-programmes",
    title: "UG & PG Academic Programmes | St. Ann's College Guntur",
    description:
      "Explore ANU-affiliated UG Honours and AICTE-approved PG degree programmes at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "UG and PG Programmes in Guntur",
    h1: "Academic Programmes — UG & PG",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
    ],
    canonicalOverride:
      "/academics/academic-programmes/undergraduate-programmes",
  },
  "curriculum-academic-planning": {
    path: "/academics/curriculum-academic-planning/academic-calendar",
    title: "Curriculum & Academic Planning | St. Ann's College Guntur",
    description:
      "Access Academic Calendars, Timetables, Syllabus documents, Regulations and ILMS resources at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Academic Calendar and Syllabus Guntur",
    h1: "Curriculum & Academic Planning",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
    ],
    canonicalOverride:
      "/academics/curriculum-academic-planning/academic-calendar",
  },
  "teaching-learning": {
    path: "/academics/teaching-learning/teaching-learning-practices",
    title: "Teaching & Learning Process | St. Ann's College Guntur",
    description:
      "Explore innovative, ICT-enabled and student-centric teaching practices at St. Ann's College for Women, Gorantla, Guntur.",
    primaryKeyword: "Teaching Learning St. Ann's College Guntur",
    h1: "Teaching-Learning Practices",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
    ],
    canonicalOverride:
      "/academics/teaching-learning/teaching-learning-practices",
  },
  "examination-evaluation": {
    path: "/academics/examination-evaluation/examination-system",
    title: "Examinations & Assessment | St. Ann's College Guntur",
    description:
      "Review Continuous Internal Assessment (CIA), ANU examination rules and academic performance records at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Examination Evaluation St. Ann's College",
    h1: "Examination & Evaluation System",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
    ],
    canonicalOverride: "/academics/examination-evaluation/examination-system",
  },
  "academic-enrichment": {
    path: "/academics/academic-enrichment/value-added-courses",
    title: "Value-Added & Enrichment Courses | St. Ann's Guntur",
    description:
      "Browse certificate courses, skill programmes, guest lectures and seminars enriching student careers at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Value Added Courses St. Ann's Guntur",
    h1: "Academic Enrichment & Skill Programmes",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
    ],
    canonicalOverride: "/academics/academic-enrichment/value-added-courses",
  },
  "academic-quality-outcomes": {
    path: "/academics/academic-quality-outcomes/programme-outcomes",
    title: "Academic Quality & Outcomes | St. Ann's College Guntur",
    description:
      "Explore Programme Outcomes (POs), PSOs, Course Outcomes (COs) and outcome attainment audits at St. Ann's College for Women, Guntur.",
    primaryKeyword: "Academic Quality Outcomes St. Ann's Guntur",
    h1: "Academic Quality & Learning Outcomes",
    section: "Academics",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Academics", path: "/academics" },
    ],
    canonicalOverride:
      "/academics/academic-quality-outcomes/programme-outcomes",
  },
};

export function resolveAboutSeo(slug?: string[]): SeoRouteEntry {
  if (!slug || slug.length === 0) return SEO_ROUTES["/about"];
  const cat = slug[0];
  const item = slug[1];

  if (item) {
    const exactPath = `/about/${cat}/${item}`;
    if (SEO_ROUTES[exactPath]) return SEO_ROUTES[exactPath];
    // Handle statutory item links / legacy anchors mapped to statutory card page
    if (
      [
        "apsche-orders",
        "anu-affiliation-orders-ug-pg",
        "aicte-approvals",
        "ugc-2f",
        "aishe-certificates",
        "naac-accreditation",
        "nirf",
        "anu",
        "aicte",
        "ugc",
        "naac",
      ].includes(item)
    ) {
      return {
        ...SEO_ROUTES["/about/statutory-affiliations-recognitions"],
        path: exactPath,
        canonicalOverride: "/about/statutory-affiliations-recognitions",
      };
    }
    if (item === "key-functionaries-iqac") {
      return {
        ...SEO_ROUTES[
          "/about/governance-administration/key-functionaries"
        ],
        path: exactPath,
        canonicalOverride:
          "/about/governance-administration/key-functionaries",
      };
    }
  }

  const catPath = `/about/${cat}`;
  if (SEO_ROUTES[catPath]) return SEO_ROUTES[catPath];

  return {
    ...SEO_ROUTES["/about"],
    path: `/about/${slug.join("/")}`,
    canonicalOverride: "/about",
  };
}

export function resolveAcademicsSeo(slug?: string[]): SeoRouteEntry {
  if (!slug || slug.length === 0) return SEO_ROUTES["/academics"];
  const rawCat = slug[0];
  const catAliasMap: Record<string, string> = {
    "academic-regulations-resources": "curriculum-academic-planning",
    "value-added-learning": "academic-enrichment",
    "outcome-based-education": "academic-quality-outcomes",
    "academic-quality-indicators": "academic-quality-outcomes",
  };
  const cat = catAliasMap[rawCat] || rawCat;
  const rawItem = slug[1];

  if (cat === "departments") {
    if (!rawItem) return SEO_ROUTES["/academics/departments"];
    const canonicalItem = DEPARTMENT_ALIASES[rawItem] || rawItem;
    const deptPath = `/academics/departments/${canonicalItem}`;
    if (SEO_ROUTES[deptPath]) {
      return {
        ...SEO_ROUTES[deptPath],
        path: `/academics/departments/${rawItem}`,
        canonicalOverride:
          canonicalItem !== rawItem ? deptPath : undefined,
      };
    }
  }

  if (rawItem) {
    const exactPath = `/academics/${cat}/${rawItem}`;
    if (SEO_ROUTES[exactPath]) {
      return {
        ...SEO_ROUTES[exactPath],
        path: `/academics/${slug.join("/")}`,
        canonicalOverride: rawCat !== cat ? exactPath : undefined,
      };
    }
  }

  if (ACADEMICS_CATEGORY_META[cat]) {
    return {
      ...ACADEMICS_CATEGORY_META[cat],
      path: `/academics/${slug.join("/")}`,
    };
  }

  return {
    ...SEO_ROUTES["/academics"],
    path: `/academics/${slug.join("/")}`,
    canonicalOverride: "/academics",
  };
}

export function resolveAdmissionsSeo(slug?: string[]): SeoRouteEntry {
  const raw = slug?.[0];
  if (!raw) return SEO_ROUTES["/admissions"];
  const canonicalSlug = ADMISSIONS_ALIASES[raw] || raw;
  const target = SEO_ROUTES[`/admissions/${canonicalSlug}`];
  if (target) {
    return {
      ...target,
      path: `/admissions/${raw}`,
      canonicalOverride:
        canonicalSlug !== raw ? `/admissions/${canonicalSlug}` : undefined,
    };
  }
  return {
    ...SEO_ROUTES["/admissions"],
    path: `/admissions/${raw}`,
    canonicalOverride: "/admissions",
  };
}

export function resolveFacultySeo(slug?: string[]): SeoRouteEntry {
  const raw = slug?.[0];
  if (!raw) return SEO_ROUTES["/faculty"];
  const target = SEO_ROUTES[`/faculty/${raw}`];
  if (target) return target;
  return {
    ...SEO_ROUTES["/faculty"],
    path: `/faculty/${raw}`,
    canonicalOverride: "/faculty",
  };
}

export function resolvePlacementsSeo(slug?: string[]): SeoRouteEntry {
  const raw = slug?.[0];
  if (!raw) return SEO_ROUTES["/placements"];
  const canonicalSlug = PLACEMENTS_ALIASES[raw] || raw;
  const target = SEO_ROUTES[`/placements/${canonicalSlug}`];
  if (target) {
    return {
      ...target,
      path: `/placements/${raw}`,
      canonicalOverride:
        canonicalSlug !== raw ? `/placements/${canonicalSlug}` : undefined,
    };
  }
  return {
    ...SEO_ROUTES["/placements"],
    path: `/placements/${raw}`,
    canonicalOverride: "/placements",
  };
}

export function resolveInfrastructureSeo(slug?: string[]): SeoRouteEntry {
  const raw = slug?.[0];
  if (!raw) return SEO_ROUTES["/infrastructure"];
  const canonicalSlug = INFRASTRUCTURE_ALIASES[raw] || raw;
  const target = SEO_ROUTES[`/infrastructure/${canonicalSlug}`];
  if (target) {
    return {
      ...target,
      path: `/infrastructure/${raw}`,
      canonicalOverride:
        canonicalSlug !== raw ? `/infrastructure/${canonicalSlug}` : undefined,
    };
  }
  return {
    ...SEO_ROUTES["/infrastructure"],
    path: `/infrastructure/${raw}`,
    canonicalOverride: "/infrastructure",
  };
}

export function resolveStudentSupportSeo(slug?: string[]): SeoRouteEntry {
  const raw = slug?.[0];
  if (!raw) return SEO_ROUTES["/student-support"];
  const canonicalSlug = STUDENT_SUPPORT_ALIASES[raw] || raw;
  const target = SEO_ROUTES[`/student-support/${canonicalSlug}`];
  if (target) {
    return {
      ...target,
      path: `/student-support/${raw}`,
      canonicalOverride:
        canonicalSlug !== raw ? `/student-support/${canonicalSlug}` : undefined,
    };
  }
  return {
    ...SEO_ROUTES["/student-support"],
    path: `/student-support/${raw}`,
    canonicalOverride: "/student-support",
  };
}

export function resolveQaSeo(slug?: string[]): SeoRouteEntry {
  const raw = slug?.[0];
  if (!raw) return SEO_ROUTES["/quality-assurance"];
  const canonicalSlug = QA_ALIASES[raw] || raw;
  const target = SEO_ROUTES[`/quality-assurance/${canonicalSlug}`];
  if (target) {
    return {
      ...target,
      path: `/quality-assurance/${raw}`,
      canonicalOverride:
        canonicalSlug !== raw || slug.length > 1
          ? `/quality-assurance/${canonicalSlug}`
          : undefined,
    };
  }
  return {
    ...SEO_ROUTES["/quality-assurance"],
    path: `/quality-assurance/${slug.join("/")}`,
    canonicalOverride: "/quality-assurance",
  };
}

export function resolveResearchSeo(slug?: string[]): SeoRouteEntry {
  if (!slug || slug.length === 0) return SEO_ROUTES["/research-innovation"];
  return {
    ...SEO_ROUTES["/research-innovation"],
    path: `/research-innovation/${slug.join("/")}`,
    canonicalOverride: "/research-innovation",
  };
}

export function resolveAlumniSeo(slug?: string[]): SeoRouteEntry {
  if (!slug || slug.length === 0) return SEO_ROUTES["/alumni"];
  return {
    ...SEO_ROUTES["/alumni"],
    path: `/alumni/${slug.join("/")}`,
    canonicalOverride: "/alumni",
  };
}

export function resolveCourseDetailSeo(slug: string): SeoRouteEntry {
  const exact = SEO_ROUTES[`/courses/${slug}`];
  if (exact) return exact;
  return {
    ...SEO_ROUTES["/academics/academic-programmes/undergraduate-programmes"],
    path: `/courses/${slug}`,
    canonicalOverride: `/academics/academic-programmes/undergraduate-programmes`,
    noindex: true,
  };
}

export function getSitemapEntries(): SeoRouteEntry[] {
  return Object.values(SEO_ROUTES).filter(
    (entry) => !entry.noindex && !entry.canonicalOverride
  );
}
