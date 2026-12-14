import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { verifyAdminSessionToken } from "@/lib/admin-auth";
import {
  tpoOfficer,
  annualReportsList,
  placementAboutDoc,
  skillDomains,
  apssdcSupportAreas,
  competitiveExamsList,
  defaultInternshipGalleries,
  defaultCompetitiveGalleries,
  defaultInternshipAlbums,
  defaultCompetitiveAlbums,
  defaultPlacementExternalLinks
} from "@/components/placements/staticData";

const PROJECT_ID = "fhjwqub5";
const DATASET = "production";
const COOKIE_NAME = "stanns_admin_session";
const PLACEMENTS_DOC_ID = "placements-singleton";

export const dynamic = "force-dynamic";
export const revalidate = 0;

function getSanityClient() {
  const token = process.env.SANITY_WRITE_TOKEN;
  return createClient({
    projectId: PROJECT_ID,
    dataset: DATASET,
    apiVersion: "2024-03-01",
    token: token || undefined,
    useCdn: false,
  });
}

function checkAdminAuth(req: NextRequest): boolean {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return false;
  const session = verifyAdminSessionToken(token);
  return !!session;
}

const DEFAULT_PLACEMENTS_DATA = {
  _id: PLACEMENTS_DOC_ID,
  _type: "placements-singleton",
  tpoOfficer: { ...tpoOfficer },
  aboutOverview: {
    title: "About the Training & Placement Cell Overview",
    description: "The Training & Placement (T&P) Cell of St. Ann’s College for Women, Gorantla, Guntur supports students in developing employability, career readiness and professional skills.",
    vision: "To empower women students with knowledge, skills, confidence and professional competence for successful careers and responsible citizenship.",
    mission: "To provide systematic training, career guidance, industry exposure and placement support, enabling students to confidently pursue employment, higher education, entrepreneurship and lifelong learning.",
    aboutPdfUrl: placementAboutDoc.fileUrl,
    objectives: [
      "Enhance students’ employability and career readiness.",
      "Facilitate campus placements, internships and industry interactions.",
      "Develop communication, aptitude, technical and soft skills.",
      "Provide training in resume preparation, GDs and interviews.",
      "Offer guidance for higher education and competitive examinations.",
      "Encourage entrepreneurship, innovation and self-employment.",
      "Strengthen interaction with recruiters, industries, alumni and professionals.",
      "Maintain placement and training records for quality improvement and institutional development."
    ]
  },
  statistics: {
    highestPackage: "₹ 8.50 LPA",
    averagePackage: "₹ 3.80 LPA",
    placementRate: "85%+",
    recruitingCompaniesCount: "50+",
    selections2024_25: "173 Placed",
    selections2025_26: "207 Placed",
    companyWiseStats: [
      {
        year: "2025-2026",
        title: "Company-wise Placed Students 2025–2026",
        fileUrl: "https://cdn.sanity.io/images/fhjwqub5/production/4080fef1bcf6df14fa64cbc04b310f4bf29a6126-1743x902.png"
      },
      {
        year: "2024-2025",
        title: "Placement Statistics Summary 2024–2025",
        fileUrl: "https://cdn.sanity.io/images/fhjwqub5/production/b9fac3a09dadb7ecc05024514990b6a59c8dfe25-1791x878.png"
      }
    ],
    programmeWiseStats: [
      {
        year: "2025-2026",
        title: "Programme-wise Placement Statistics 2025–2026",
        fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/69f1f51fec5bf078d99e4f55e54ae260f7f88f13.pdf"
      },
      {
        year: "2024-2025",
        title: "Programme-wise Placement Statistics 2024–2025",
        fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/6e3fcda2c9257a482c9f551b9b37d3a442ce79d7.pdf"
      }
    ]
  },
  recruiters: [
    { id: "tcs", name: "Tata Consultancy Services", short: "TCS", sector: "IT & Digital Services", roles: "Software Trainee / Associate", color: "from-blue-900 to-indigo-950", tag: "IT Services" },
    { id: "infosys", name: "Infosys Limited", short: "INF", sector: "IT & Enterprise Consulting", roles: "Systems Engineer Trainee", color: "from-sky-700 to-blue-900", tag: "IT Services" },
    { id: "wipro", name: "Wipro Technologies", short: "WIP", sector: "Cloud & Digital Solutions", roles: "Project Engineer / Analyst", color: "from-emerald-700 to-teal-900", tag: "IT Services" },
    { id: "capgemini", name: "Capgemini", short: "CAP", sector: "Global IT Services", roles: "Senior Analyst / Tech Associate", color: "from-blue-600 to-indigo-800", tag: "IT Services" },
    { id: "techm", name: "Tech Mahindra", short: "TM", sector: "Telecom & Software Solutions", roles: "Associate Software Engineer", color: "from-rose-700 to-red-900", tag: "IT Services" },
    { id: "cts", name: "Cognizant Technology Solutions", short: "CTS", sector: "Digital Transformation", roles: "Programmer Analyst Trainee", color: "from-blue-800 to-cyan-900", tag: "IT Services" },
    { id: "accenture", name: "Accenture", short: "ACN", sector: "Strategy & Technology", roles: "Application Development Associate", color: "from-purple-800 to-indigo-950", tag: "IT Services" },
    { id: "hcl", name: "HCL Technologies", short: "HCL", sector: "IT Infrastructure & Cloud", roles: "Graduate Trainee Engineer", color: "from-blue-700 to-blue-950", tag: "IT Services" },
    { id: "icici", name: "ICICI Bank", short: "ICICI", sector: "Banking & Financial Services", roles: "Relationship Manager / Officer", color: "from-amber-700 to-orange-900", tag: "Banking & Finance" },
    { id: "hdfc", name: "HDFC Bank", short: "HDFC", sector: "Retail & Corporate Banking", roles: "Branch Operations Executive", color: "from-blue-900 to-sky-950", tag: "Banking & Finance" },
    { id: "hetero", name: "Hetero Drugs Ltd.", short: "HET", sector: "Pharmaceuticals & Healthcare", roles: "QC / QA Trainee Analyst", color: "from-teal-800 to-emerald-950", tag: "Pharma & Science" },
    { id: "divis", name: "Divi's Laboratories", short: "DIV", sector: "Life Sciences & Biotech", roles: "Chemist / Research Associate", color: "from-indigo-800 to-slate-900", tag: "Pharma & Science" },
    { id: "genpact", name: "Genpact", short: "GEN", sector: "Analytics & Digital Operations", roles: "Process Associate / Finance", color: "from-amber-600 to-red-900", tag: "EdTech & Analytics" },
    { id: "sutherland", name: "Sutherland Global", short: "SUTH", sector: "Customer Experience & ITES", roles: "Associate / Digital Support", color: "from-blue-700 to-indigo-900", tag: "EdTech & Analytics" },
    { id: "omega", name: "Omega Healthcare", short: "OMG", sector: "Healthcare IT & RCM", roles: "Medical Coding Trainee", color: "from-cyan-800 to-blue-950", tag: "Pharma & Science" },
    { id: "chaitanya", name: "Sri Chaitanya Institutions", short: "SCI", sector: "Academic & EdTech", roles: "Faculty Trainee / Coordinator", color: "from-red-800 to-amber-950", tag: "EdTech & Analytics" },
    { id: "ilm", name: "Institute of Language Management (ILM)", short: "ILM", sector: "Language & Communication Skills", roles: "Professional Language Trainer", color: "from-blue-800 to-red-800", tag: "EdTech & Analytics", logoUrl: "/images/recruiters/ilm.png" },
    { id: "english-for-you", name: "English For You Institution", short: "E4U", sector: "English Language & Professional Training", roles: "Faculty & Communication Consultant", color: "from-blue-700 to-indigo-950", tag: "EdTech & Analytics", logoUrl: "/images/recruiters/english-for-you.png" }
  ],
  mous: [
    { id: "mou-1", title: "EXCER Edtech Pvt. Ltd. (Skill & Placement Integration)", department: "Institutional / Placement Cell", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-2", title: "Dimensions Coaching Centre (Competitive Exams Coaching)", department: "Career Development Cell", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-3", title: "Datavalley India Pvt. Ltd. (Long Term Digital Internships)", department: "Computer Science & IT", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-4", title: "Ala Hospital (Healthcare Sciences & Clinical Exposure)", department: "Life Sciences / Biotech", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-5", title: "APSSDC (Skill Hub & Employability Support)", department: "All Departments", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-6", title: "EXCER Edtech Pvt. Ltd. (2023-2024 & 2024-2025)", department: "Institution / Placement Cell", year: "2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-7", title: "Dimensions Coaching Centre 2020-2025", department: "Career Development Cell", year: "2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-8", title: "Datavalley India Pvt. Ltd. (Long Term Internship)", department: "Computer Applications", year: "2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-9", title: "Ala Hospital 2017-2026", department: "Botany & Zoology", year: "2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: "mou-10", title: "Pidilite Industries Ltd., Guntur", department: "Chemistry & Commerce", year: "2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" }
  ],
  mousMasterPdfUrl: "https://cdn.sanity.io/files/fhjwqub5/production/376b081e8968bcb7387bc3bf73f4ce4273ea25bd.pdf",
  mouActivities: [
    { id: 1, title: "Industry 4.0 & Cloud Tech Training Workshop", partner: "EXCER Edtech Pvt. Ltd.", dept: "Institutional Placement Cell", date: "Dec 2025", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: 2, title: "6-Month Full Stack Web Development Internship", partner: "Datavalley India Pvt. Ltd.", dept: "Computer Science & IT", date: "Nov 2025", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: 3, title: "Banking & SSC Fast-Track Coaching Modules", partner: "Dimensions Coaching Centre", dept: "Career Development Cell", date: "Oct 2025", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: 4, title: "Clinical Diagnostics & Biochemical Testing Exposure", partner: "Ala Hospital", dept: "Life Sciences / Zoology", date: "Sep 2025", year: "2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: 5, title: "Industrial Chemistry Workshop & Polymer Demo", partner: "Pidilite Industries Ltd., Guntur", dept: "Chemistry & Commerce", date: "Aug 2024", year: "2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { id: 6, title: "Faculty & Student Botanical Field Exposure", partner: "Hindu College Collaboration", dept: "Botany", date: "Jul 2024", year: "2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" }
  ],
  annualReports: [...annualReportsList],
  skillDomains: [...skillDomains],
  skillTrainingPdfUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  apssdcSupportAreas: [...apssdcSupportAreas],
  apssdcPdfUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  apssdcReports: [
    { year: "2025-2026", title: "APSSDC Activity Report 2025–2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/7fec694cb5765dc8fb1fb3e0e3ccf1a51474959e.pdf" },
    { year: "2024-2025", title: "APSSDC Activity Report 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/f1186357efa73af586292267d45ba845273daeaa.pdf" }
  ],
  internshipReports: [
    { year: "2025-2026", title: "Internships & Industry Exposure 2025–2026 Report", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { year: "2024-2025", title: "Internships & Industry Exposure 2024–2025 Report", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" }
  ],
  internshipGalleries: [...defaultInternshipGalleries],
  internshipAlbums: [...defaultInternshipAlbums],
  competitiveExamsList: [...competitiveExamsList],
  competitiveExamReports: [
    { year: "2025-2026", title: "Competitive Exam Coaching 2025–2026 Syllabus & Report", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { year: "2024-2025", title: "Competitive Exam Coaching 2024–2025 Syllabus & Report", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" }
  ],
  competitiveExamGalleries: [...defaultCompetitiveGalleries],
  competitiveAlbums: [...defaultCompetitiveAlbums],
  externalLinks: { ...defaultPlacementExternalLinks },
  industryEngagementPdfUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  internationalPolicyPdfUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf"
};

/**
 * GET /api/admin/placements
 * Returns current Placements data from Sanity or default fallback
 */
export async function GET(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized. Active admin session required." },
      { status: 401 }
    );
  }

  const noStoreHeaders = {
    "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
  };

  try {
    const client = getSanityClient();
    const query = `*[_type == "placements-singleton" && !(_id in path("drafts.**"))][0] {
      _id,
      tpoOfficer,
      aboutOverview,
      statistics,
      recruiters,
      mous,
      mousMasterPdfUrl,
      mouActivities,
      annualReports,
      skillDomains,
      skillTrainingPdfUrl,
      apssdcSupportAreas,
      apssdcPdfUrl,
      apssdcReports,
      internshipReports,
      internshipGalleries,
      internshipAlbums,
      competitiveExamsList,
      competitiveExamReports,
      competitiveExamGalleries,
      competitiveAlbums,
      externalLinks,
      industryEngagementPdfUrl,
      internationalPolicyPdfUrl
    }`;

    const sanityDoc = await client.fetch(query);
    if (sanityDoc && sanityDoc._id) {
      return NextResponse.json(
        {
          success: true,
          data: {
            ...DEFAULT_PLACEMENTS_DATA,
            ...sanityDoc,
            recruiters: Array.isArray(sanityDoc.recruiters) ? sanityDoc.recruiters : [],
            internshipGalleries: Array.isArray(sanityDoc.internshipGalleries)
              ? sanityDoc.internshipGalleries
              : DEFAULT_PLACEMENTS_DATA.internshipGalleries,
            internshipAlbums: Array.isArray(sanityDoc.internshipAlbums)
              ? sanityDoc.internshipAlbums
              : DEFAULT_PLACEMENTS_DATA.internshipAlbums,
            competitiveExamGalleries: Array.isArray(sanityDoc.competitiveExamGalleries)
              ? sanityDoc.competitiveExamGalleries
              : DEFAULT_PLACEMENTS_DATA.competitiveExamGalleries,
            competitiveAlbums: Array.isArray(sanityDoc.competitiveAlbums)
              ? sanityDoc.competitiveAlbums
              : DEFAULT_PLACEMENTS_DATA.competitiveAlbums,
            externalLinks: {
              ...DEFAULT_PLACEMENTS_DATA.externalLinks,
              ...(sanityDoc.externalLinks || {})
            }
          }
        },
        { headers: noStoreHeaders }
      );
    }

    // Return default template
    return NextResponse.json({ success: true, data: DEFAULT_PLACEMENTS_DATA }, { headers: noStoreHeaders });
  } catch (err: any) {
    console.error("GET /api/admin/placements error:", err);
    return NextResponse.json({ success: true, data: DEFAULT_PLACEMENTS_DATA, fallback: true }, { headers: noStoreHeaders });
  }
}

/**
 * POST /api/admin/placements
 * Saves / updates Placements singleton document in Sanity
 */
export async function POST(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized. Active admin session required." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    const client = getSanityClient();

    const docToSave = {
      _id: PLACEMENTS_DOC_ID,
      _type: "placements-singleton",
      tpoOfficer: body.tpoOfficer ?? DEFAULT_PLACEMENTS_DATA.tpoOfficer,
      aboutOverview: body.aboutOverview ?? DEFAULT_PLACEMENTS_DATA.aboutOverview,
      statistics: body.statistics ?? DEFAULT_PLACEMENTS_DATA.statistics,
      recruiters: body.recruiters ?? DEFAULT_PLACEMENTS_DATA.recruiters,
      mous: body.mous ?? DEFAULT_PLACEMENTS_DATA.mous,
      mousMasterPdfUrl: body.mousMasterPdfUrl ?? DEFAULT_PLACEMENTS_DATA.mousMasterPdfUrl,
      mouActivities: body.mouActivities ?? DEFAULT_PLACEMENTS_DATA.mouActivities,
      annualReports: body.annualReports ?? DEFAULT_PLACEMENTS_DATA.annualReports,
      skillDomains: body.skillDomains ?? DEFAULT_PLACEMENTS_DATA.skillDomains,
      skillTrainingPdfUrl: body.skillTrainingPdfUrl ?? DEFAULT_PLACEMENTS_DATA.skillTrainingPdfUrl,
      apssdcSupportAreas: body.apssdcSupportAreas ?? DEFAULT_PLACEMENTS_DATA.apssdcSupportAreas,
      apssdcPdfUrl: body.apssdcPdfUrl ?? DEFAULT_PLACEMENTS_DATA.apssdcPdfUrl,
      apssdcReports: body.apssdcReports ?? DEFAULT_PLACEMENTS_DATA.apssdcReports,
      internshipReports: body.internshipReports ?? DEFAULT_PLACEMENTS_DATA.internshipReports,
      internshipGalleries: body.internshipGalleries ?? DEFAULT_PLACEMENTS_DATA.internshipGalleries,
      internshipAlbums: Array.isArray(body.internshipAlbums) ? body.internshipAlbums : DEFAULT_PLACEMENTS_DATA.internshipAlbums,
      competitiveExamsList: body.competitiveExamsList ?? DEFAULT_PLACEMENTS_DATA.competitiveExamsList,
      competitiveExamReports: body.competitiveExamReports ?? DEFAULT_PLACEMENTS_DATA.competitiveExamReports,
      competitiveExamGalleries: body.competitiveExamGalleries ?? DEFAULT_PLACEMENTS_DATA.competitiveExamGalleries,
      competitiveAlbums: Array.isArray(body.competitiveAlbums) ? body.competitiveAlbums : DEFAULT_PLACEMENTS_DATA.competitiveAlbums,
      externalLinks: body.externalLinks ?? DEFAULT_PLACEMENTS_DATA.externalLinks,
      industryEngagementPdfUrl: body.industryEngagementPdfUrl ?? DEFAULT_PLACEMENTS_DATA.industryEngagementPdfUrl,
      internationalPolicyPdfUrl: body.internationalPolicyPdfUrl ?? DEFAULT_PLACEMENTS_DATA.internationalPolicyPdfUrl,
      updatedAt: new Date().toISOString()
    };

    await client.createOrReplace(docToSave);

    return NextResponse.json({
      success: true,
      message: "Placements data successfully saved to Sanity.",
      data: docToSave
    });
  } catch (err: any) {
    console.error("POST /api/admin/placements error:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to save placements data." },
      { status: 500 }
    );
  }
}
