import { Sparkles, Award, Users, CheckCircle, GraduationCap, ArrowRight, ShieldCheck, Mail, Phone, Calendar } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getFaculty, getAffiliations, getApscheOrders, getAnuAffiliations, getAicteApprovals, getNirfReports, getNaacCertificates, getAisheCertifications, getCommittees, getCommitteeYearwiseLists } from "@/lib/sanity";
import { buildBreadcrumbJsonLd, buildSeoMetadata, resolveAboutSeo } from "@/lib/seo";
import { SeoHiddenH1, SeoJsonLd } from "@/components/seo/SeoJsonLd";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildSeoMetadata(resolveAboutSeo(slug));
}

// Modularized individual page components for Category I
import { BasicInstitutionalInfo } from "@/components/about/the-institution/BasicInstitutionalInfo";
import { HistoryOfTheCollege } from "@/components/about/the-institution/HistoryOfTheCollege";
import { VisionMissionCoreValues } from "@/components/about/the-institution/VisionMissionCoreValues";
import { InstitutionalAwards } from "@/components/about/the-institution/InstitutionalAwards";
import { StudentLaurels } from "@/components/about/the-institution/StudentLaurels";
import { HeadOfTheInstitution } from "@/components/about/the-institution/HeadOfTheInstitution";
import { LegacyOfLeadership } from "@/components/about/the-institution/LegacyOfLeadership";
import AboutClientFallback from "@/components/about/AboutClientFallback";
import AboutSidebar from "@/components/about/AboutSidebar";

import { StatutoryAffiliations } from "@/components/about/StatutoryAffiliations";
import { GovernanceAdministration } from "@/components/about/GovernanceAdministration";
import { ApscheOrders } from "@/components/about/statutory-affiliations-recognitions/ApscheOrders";
import { AnuAffiliations } from "@/components/about/statutory-affiliations-recognitions/AnuAffiliations";
import { AicteApprovals } from "@/components/about/statutory-affiliations-recognitions/AicteApprovals";
import { NirfReports } from "@/components/about/statutory-affiliations-recognitions/NirfReports";
import { NaacCertificates } from "@/components/about/statutory-affiliations-recognitions/NaacCertificates";
import { AisheCertifications } from "@/components/about/statutory-affiliations-recognitions/AisheCertifications";
import { Ugc2f } from "@/components/about/statutory-affiliations-recognitions/Ugc2f";
import { SubtextBox } from "@/components/ui/Heading1Notch";

const aboutSubtexts: Record<string, string> = {
  "basic-institutional-information": "Official profiles, legal mandates, and recognized affiliations of St. Ann's College for Women.",
  "history-of-the-college": "A distinguished legacy of higher education, empowerment, and holistic values since 1997.",
  "vision-mission-and-core-values": "Guiding principles, aspirational horizons, and enduring values of St. Ann's College for Women.",
  "institutional-awards-recognitions": "Honors, recognitions, and accolades celebrating institutional excellence.",
  "student-laurels": "Exemplary triumphs and distinguished achievements of our scholars in state, national, and international arenas.",
  "head-of-the-institution": "Leadership and administrative guidance steering St. Ann's College for Women towards excellence.",
  "legacy-of-leadership": "Honoring the visionary leaders whose dedication and wisdom shaped our institutional heritage.",
  "apsche-orders": "Statutory state government orders and higher education council approvals.",
  "anu-affiliation-orders-ug-pg": "Official affiliation orders for Undergraduate and Postgraduate programs from Acharya Nagarjuna University.",
  "aicte-approvals": "All India Council for Technical Education (AICTE) Extension of Approval (EoA) documents.",
  "ugc-2f": "University Grants Commission 2(f) and 12(B) statutory recognition certificates.",
  "aishe-certificates": "All India Survey on Higher Education (AISHE) MHRD statutory certificates.",
  "naac-accreditation": "National Assessment and Accreditation Council (NAAC) Grade A+ accreditation records.",
  "nirf": "National Institutional Ranking Framework (NIRF) annual data reports.",
  "governing-body": "Constitution, members, and meeting resolutions of the Governing Body.",
  "organogram": "Institutional governance structure and administrative hierarchy.",
  "key-functionaries": "Visionary leaders, provincial superiors, and administrative officers steering St. Ann's College for Women.",
  "key-functionaries-iqac": "Visionary leaders, provincial superiors, and administrative officers steering St. Ann's College for Women.",
  "statutory-affiliations-recognitions": "St. Ann’s College for Women, Gorantla, Guntur is a recognized higher education institution committed to academic quality, regulatory compliance and institutional excellence.",
  "statutory-non-statutory-committees": "Statutory and non-statutory committees ensuring effective institutional governance.",
  "institutional-policies": "Official policy documents governing academics, research, admissions, and administration.",
  "code-of-conduct": "Professional ethics, behavioural guidelines, and code of conduct for faculty, staff, and students."
};

const categoryMapping: Record<string, string> = {
  "the-institution": "A. The Institution",
  "statutory-affiliations-recognitions": "B. Affiliations, Approvals, Accreditation & Recognitions",
  "governance-administration": "C. Governance & Administration"
};

const itemsMapping: Record<string, string> = {
  "basic-institutional-information": "Basic Institutional Information",
  "history-of-the-college": "History & Milestones",
  "vision-mission-and-core-values": "Emblem, Motto, Tagline, Vision, Mission & Core Values",
  "institutional-awards-recognitions": "Institutional Awards & Recognitions",
  "student-laurels": "Student Achievements & Laurels",
  "head-of-the-institution": "Head of the Institution",
  "legacy-of-leadership": "Legacy of Leadership",
  "apsche-orders": "APSCHE Orders",
  "anu-affiliation-orders-ug-pg": "ANU Affiliation Orders (UG & PG)",
  "aicte-approvals": "AICTE Approvals",
  "ugc-2f": "UGC 2(f)",
  "aishe-certificates": "AISHE Certificates",
  "naac-accreditation": "NAAC Accreditation",
  "nirf": "NIRF",
  "governing-body": "Governing Body",
  "organogram": "Organogram",
  "key-functionaries": "Key Functionaries",
  "key-functionaries-iqac": "Key Functionaries",
  "anu": "Affiliated to Acharya Nagarjuna University (ANU)",
  "aicte": "Approved by AICTE",
  "ugc": "Recognised under Section 2(f) of UGC Act",
  "naac": "Accredited by NAAC",
  "statutory-non-statutory-committees": "Statutory & Non-Statutory Committees",
  "institutional-policies": "Institutional Policies",
  "strategic-development-plan": "Strategic Development Plan",
  "code-of-conduct": "Code of Conduct"
};

function SidebarWidget() {
  return (
    <div className="flex flex-col gap-6 sticky top-24 select-none">
      {/* Visual Identity & Accreditation Badge */}
      <div className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-purple-950 p-6 rounded-3xl text-white shadow-xl shadow-indigo-100/10 border border-indigo-800/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.1),transparent)] pointer-events-none"></div>
        <div className="relative z-10 flex flex-col gap-4">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 backdrop-blur-md border border-indigo-400/30 px-3.5 py-1 text-xs font-bold text-indigo-200 tracking-wider uppercase w-fit">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" /> Certified
          </span>
          <div>
            <h4 className="font-outfit text-xl font-black tracking-tight leading-snug">
              Accredited A+ by NAAC
            </h4>
            <p className="mt-1 text-indigo-200/80 text-xs md:text-sm font-normal leading-relaxed">
              Highest academic compliance & standards in every program of study.
            </p>
          </div>
          <div className="flex items-center gap-2 border-t border-indigo-800/40 pt-4 mt-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-500/10 border border-indigo-400/30 text-indigo-200 backdrop-blur-md shadow-inner text-xs font-bold">
              AICTE
            </span>
            <span className="font-sans text-xs font-semibold text-indigo-100/80">Approved Professional Programs</span>
          </div>
        </div>
      </div>

      {/* Quick Links & Contact Card */}
      <div className="bg-white border border-slate-200/60 p-6 rounded-3xl shadow-sm flex flex-col gap-5 hover:shadow-md transition-all">
        <h4 className="font-outfit text-base font-black text-slate-800 border-b border-slate-100 pb-3">
          Quick Contacts
        </h4>
        <div className="flex flex-col gap-4">
          <div className="flex items-start gap-3">
            <Phone className="h-4 w-4 text-indigo-600 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Help Desk</span>
              <p className="font-sans text-sm font-semibold text-slate-700">0863-2236470, 7382104655</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="h-4 w-4 text-indigo-600 mt-0.5" />
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wide">Admissions Email</span>
              <p className="font-sans text-sm font-semibold text-slate-700 leading-snug break-all">
                st_anns_coll@yahoo.co.in
              </p>
            </div>
          </div>
        </div>

        <Link href="/admission" className="mt-2 flex items-center justify-center gap-2 w-full rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-sans font-bold text-sm py-3.5 px-4 shadow-md transition-all duration-300">
          Apply Now <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

export default async function AboutPage({ params }: { params: Promise<{ slug?: string[] }> }) {
  const { slug } = await params;

  const catSlug = slug?.[0];
  const itemSlug = slug?.[1];

  if (itemSlug === "strategic-development-plan") {
    redirect("/strategic-plans-and-future-directions");
  }

  if (itemSlug === "institutional-distinctiveness") {
    redirect("/about/the-institution/basic-institutional-information");
  }

  const seo = resolveAboutSeo(slug);

  const activeCategory = catSlug ? categoryMapping[catSlug] || catSlug : null;
  const activeItem = itemSlug ? itemsMapping[itemSlug] || itemSlug : null;

  const coreValues = [
    {
      title: "Vision",
      desc: "To be an innovative beacon of academic distinction, cultivating creative problem solvers and ethical leaders who shape the world with compassion and knowledge.",
    },
    {
      title: "Mission",
      desc: "To provide quality, research-infused programs, build high-performance infrastructure, and empower women in all disciplines of arts, commerce, and advanced sciences.",
    },
  ];

  const facultyList = await getFaculty();
  const affiliationsList = await getAffiliations();
  const apscheOrdersList = await getApscheOrders();
  const anuAffiliationsList = await getAnuAffiliations();
  const aicteApprovalsList = await getAicteApprovals();
  const nirfReportsList = await getNirfReports();
  const naacCertificatesList = await getNaacCertificates();
  const aisheCertificationsList = await getAisheCertifications();
  const committeesList = await getCommittees();
  const committeeYearwiseLists = await getCommitteeYearwiseLists();

  // Dynamic 2-column Grid Layout for Sections to maximize right-hand empty space
  // Dynamic Grid Layout for Sections with Sidebar
  // Section B: Unified single page with anchor scrolling
  if (catSlug === "statutory-affiliations-recognitions") {
    const pageSubtext = "St. Ann’s College for Women, Gorantla, Guntur is a recognized higher education institution committed to academic quality, regulatory compliance and institutional excellence.";

    return (
      <div className="bg-slate-50/40 min-h-screen select-none animate-fadeIn">
        <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
        <SeoHiddenH1 title={seo.h1} />
        <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-8 pt-3 pb-8 sm:py-6 md:py-7 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">
            {/* Desktop Sidebar */}
            <div className="hidden lg:block lg:col-span-3">
              <AboutSidebar currentCatSlug="statutory-affiliations-recognitions" currentItemSlug={itemSlug || "anu"} />
            </div>

            {/* Unified Section B Content */}
            <div className="lg:col-span-9 mb-8 sm:mb-16 flex flex-col justify-between">
              <div>
                <SubtextBox subtext={pageSubtext} className="mb-4 sm:mb-6" />
                <StatutoryAffiliations
                  anuAffiliations={anuAffiliationsList}
                  aicteApprovals={aicteApprovalsList}
                  naacCertificates={naacCertificatesList}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (catSlug && itemSlug) {
    const pageTitle = itemsMapping[itemSlug] || activeItem || "About Us";
    const pageSubtext = aboutSubtexts[itemSlug] || "St. Ann’s College for Women, Gorantla, Guntur, established in 1997, is committed to higher educational distinction, moral integrity, academic rigor, and the holistic empowerment of young women.";

    return (
      <div className="bg-slate-50/40 min-h-screen select-none animate-fadeIn">
        <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
        {itemSlug !== "statutory-non-statutory-committees" && <SeoHiddenH1 title={seo.h1} />}
        <div className="mx-auto max-w-[1600px] px-3 sm:px-6 lg:px-8 pt-3 pb-8 sm:py-6 md:py-7 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">

            {/* Desktop Sidebar with All Pages */}
            <div className="hidden lg:block lg:col-span-3">
              <AboutSidebar currentCatSlug={catSlug} currentItemSlug={itemSlug} />
            </div>

            {/* Individual Section Content */}
            <div className="lg:col-span-9 mb-8 sm:mb-16 flex flex-col justify-between">
              <div>
                {/* Sub-text Box */}
                <SubtextBox subtext={pageSubtext} className="mb-4 sm:mb-6" />
                <div>
                  {catSlug === "the-institution" && (
                    <>
                      {itemSlug === "basic-institutional-information" && <BasicInstitutionalInfo />}
                      {itemSlug === "history-of-the-college" && <HistoryOfTheCollege />}
                      {itemSlug === "vision-mission-and-core-values" && <VisionMissionCoreValues />}
                      {itemSlug === "institutional-awards-recognitions" && <InstitutionalAwards />}
                      {itemSlug === "student-laurels" && <StudentLaurels />}
                      {itemSlug === "head-of-the-institution" && <HeadOfTheInstitution />}
                      {itemSlug === "legacy-of-leadership" && <LegacyOfLeadership />}
                    </>
                  )}
                  {catSlug === "governance-administration" && (
                    <GovernanceAdministration
                      itemSlug={itemSlug}
                      committeesList={committeesList}
                      committeeYearwiseLists={committeeYearwiseLists}
                    />
                  )}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <SeoJsonLd data={buildBreadcrumbJsonLd(seo.breadcrumbs)} />
      <SeoHiddenH1 title={seo.h1} />
      <AboutClientFallback />
    </>
  );
}
