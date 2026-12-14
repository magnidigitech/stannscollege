import { createClient } from "@sanity/client";
import { cache } from "react";
import academicsData from "@/components/academics/academics-data.json";

export const sanityClient = createClient({
  projectId: "fhjwqub5",
  dataset: "production",
  apiVersion: "2024-03-01",
  token: process.env.SANITY_READ_TOKEN || undefined,
  useCdn: false,
});

// Default/mock data fallback functions
export async function getFaculty() {
  try {
    const data = await sanityClient.fetch(`*[_type == "faculty"] | order(_createdAt desc)`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (faculty):", err);
  }
  return [
    {
      name: "Dr. K. Swaroopa Rani",
      role: "Principal & Head of Commerce",
      department: "Commerce",
      bio: "Distinguished academician with over 25 years of educational and administrative leadership.",
    },
    {
      name: "Mrs. V. Lakshmi Devi",
      role: "Dean of Academic Affairs",
      department: "Science",
      bio: "Leading advanced research in computing and physical sciences over the past two decades.",
    },
    {
      name: "Dr. P. Mary Sunanda",
      role: "Professor of Psychology",
      department: "Humanities",
      bio: "Focusing on community, mental health, cognitive mapping, and behavioral patterns.",
    },
  ];
}

export async function getEvents() {
  try {
    const data = await sanityClient.fetch(`*[_type == "event" && !(_id in path("drafts.**"))] | order(displayOrder asc, coalesce(eventDate, startDate) asc, date desc) {
      _id,
      title,
      startDate,
      "eventDate": coalesce(eventDate, startDate),
      eventEndDate,
      date,
      organizer,
      location,
      description,
      link,
      linkLabel,
      isNew,
      displayOrder,
      "bannerUrl": coalesce(banner.asset->url, image.asset->url, bannerUrl, imageUrl, null),
      "pdfUrl": pdfFile.asset->url,
      "documents": documents[]{
        "title": title,
        "url": coalesce(asset->url, url),
        "originalFilename": asset->originalFilename
      }
    }`);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Sanity fetch error (events):", err);
    return null;
  }
}

export async function getNotices() {
  try {
    const data = await sanityClient.fetch(`*[_type == "notice" && !(_id in path("drafts.**"))] | order(date desc, _createdAt desc) {
      _id,
      _createdAt,
      title,
      date,
      category,
      description,
      isNew,
      newUntil,
      displayOrder,
      linkUrl,
      linkLabel,
      links[] {
        title,
        url
      },
      "imageUrl": coalesce(image.asset->url, imageUrl),
      "imageAssetId": image.asset->_id,
      "pdfUrl": pdfFile.asset->url,
      documents[] {
        title,
        "url": coalesce(asset->url, url),
        "originalFilename": asset->originalFilename,
        "assetId": asset->_id,
        "mimeType": asset->mimeType
      }
    }`);
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Sanity fetch error (notices):", err);
    return null;
  }
}

export async function getAffiliations() {
  try {
    const data = await sanityClient.fetch(`*[_type == "affiliation"] | order(_createdAt desc)`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (affiliations):", err);
  }
  return [
    {
      name: "Acharya Nagarjuna University",
      details: "Official Academic and Examination Affiliation",
    },
    {
      name: "UGC (University Grants Commission)",
      details: "Recognized Higher Educational Standards",
    },
    {
      name: "NAAC A+ Accreditation",
      details: "Premier Assessment & Academic Grade",
    },
  ];
}

export async function getLaurels() {
  try {
    const data = await sanityClient.fetch(`*[_type == "studentLaurel"] | order(year desc)`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (laurels):", err);
  }
  return [
    { sNo: 1, year: "2022-2025", group: "B.Com (G)", hallTicketNumber: "Y222158013", studentName: "Gundala Usha Rani", achievement: "2 Place in Top 5(512 + 2172)" },
    { sNo: 2, year: "2020-2023", group: "BCA", hallTicketNumber: "Y205158012", studentName: "Gunji Kusuma", achievement: "4 Place in Top 5 (521 +3298)" },
    { sNo: 3, year: "2018-2021", group: "B.Com (G)", hallTicketNumber: "Y182158026", studentName: "Pomulapati Ramya", achievement: "1 Place in Top 5(240 +2639)" },
    { sNo: 4, year: "2015-2018", group: "BBC", hallTicketNumber: "Y153158018", studentName: "K. Anuja", achievement: "Pratibha Puraskar Award" },
    { sNo: 5, year: "2015-2018", group: "BBC", hallTicketNumber: "Y153158030", studentName: "V Bala Sri", achievement: "Pratibha Puraskar Award" },
    { sNo: 6, year: "2015-2018", group: "B.Com (G)", hallTicketNumber: "Y152158015", studentName: "K Pratima", achievement: "Pratibha Puraskar Award" },
    { sNo: 7, year: "2015-2018", group: "MCA", hallTicketNumber: "Y16MC58018", studentName: "Sk.Mastanbi", achievement: "Pratibha Puraskar Award" },
    { sNo: 8, year: "2015-2018", group: "MCA", hallTicketNumber: "Y16MC58044", studentName: "N. Suchandrika", achievement: "Pratibha Puraskar Award" },
    { sNo: 9, year: "2014-2017", group: "MCA", hallTicketNumber: "Y15MC58020", studentName: "S.Ravali", achievement: "Gold Medals (03)" },
    { sNo: 10, year: "2014-2017", group: "B.Com(G)", hallTicketNumber: "Y142158008", studentName: "D.Sai Swetha", achievement: "Pratibha Puraskar Award" },
    { sNo: 11, year: "2013-2016", group: "MBC", hallTicketNumber: "Y133158030", studentName: "Gayathri Thirumala", achievement: "Pratibha Puraskar Award" },
    { sNo: 12, year: "2012-2015", group: "MCA", hallTicketNumber: "Y13MC58010", studentName: "K.Naga Lakshmi", achievement: "Pratibha Puraskar Award" },
    { sNo: 13, year: "2012-2015", group: "BBC", hallTicketNumber: "—", studentName: "S Hima Bindu", achievement: "Gold Medal" },
    { sNo: 14, year: "2012-2015", group: "B.Com (G)", hallTicketNumber: "Y122158049", studentName: "Y Satya Vani", achievement: "Pratibha Puraskar Award" },
    { sNo: 15, year: "2011-2014", group: "MBC", hallTicketNumber: "Y113158051", studentName: "V Anitha", achievement: "Pratibha Puraskar Award" },
    { sNo: 16, year: "2011-2014", group: "BBC", hallTicketNumber: "Y113158001", studentName: "P. Amala Mary", achievement: "Pratibha Puraskar Award" },
    { sNo: 17, year: "2011-2014", group: "MBC", hallTicketNumber: "Y113158033", studentName: "B. Maha Lakshmi", achievement: "Pratibha Puraskar Award" },
    { sNo: 18, year: "2011-2014", group: "MBC", hallTicketNumber: "Y113158050", studentName: "V.Sivaparvathi Devi", achievement: "Pratibha Puraskar Award" },
    { sNo: 19, year: "2011-2014", group: "MPC", hallTicketNumber: "—", studentName: "P Hemalatha", achievement: "Pratibha Puraskar Award" },
    { sNo: 20, year: "1998-2001", group: "BCA", hallTicketNumber: "—", studentName: "G. Neelima", achievement: "University Rank Holder" }
  ];
}

export async function getLaurelImages() {
  try {
    const data = await sanityClient.fetch(`*[_type == "laurelImage"]{ "imageUrl": image.asset->url, title }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (laurel images):", err);
  }
  return [];
}

export async function getApscheOrders() {
  try {
    const data = await sanityClient.fetch(`*[_type == "apscheOrder"]{
      _id,
      title,
      academicYear,
      "fileUrl": file.asset->url
    }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (apsche orders):", err);
  }
  return [
    {
      _id: "mock1",
      title: "APSCHE Orders 2025–2026",
      academicYear: "2025–2026",
      fileUrl: "/pdf-placeholder.pdf"
    },
    {
      _id: "mock2",
      title: "APSCHE Orders 2023–2024",
      academicYear: "2023–2024",
      fileUrl: "/pdf-placeholder.pdf"
    }
  ];
}

export async function getAnuAffiliations() {
  try {
    const data = await sanityClient.fetch(`*[_type == "anuAffiliation"]{
      _id,
      title,
      academicYear,
      "fileUrl": file.asset->url
    }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (anu affiliations):", err);
  }
  return [];
}

export async function getAicteApprovals() {
  try {
    const data = await sanityClient.fetch(`*[_type == "aicteApproval"]{
      _id,
      title,
      academicYear,
      "fileUrl": file.asset->url
    }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (aicte approvals):", err);
  }
  return [];
}

export async function getNirfReports() {
  try {
    const data = await sanityClient.fetch(`*[_type == "nirfReport"]{
      _id,
      title,
      academicYear,
      category,
      "fileUrl": file.asset->url
    }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (nirf reports):", err);
  }
  return [];
}

export async function getNaacCertificates() {
  try {
    const data = await sanityClient.fetch(`*[_type == "naacCertificate"]{
      _id,
      title,
      "imageUrl": image.asset->url
    }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (naac certificates):", err);
  }
  return [];
}

export async function getAisheCertifications() {
  try {
    const data = await sanityClient.fetch(`*[_type == "aisheCertification"]{
      _id,
      title,
      academicYear,
      "fileUrl": file.asset->url
    }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (aishe certifications):", err);
  }
  return [];
}

const DEPT_SLUG_ALIASES: Record<string, string[]> = {
  "department-of-bca": [
    "department-of-bca",
    "department-of-computer-applications-bca",
    "department-department-of-computer-applications-bca",
    "bca"
  ],
  "department-of-computer-applications-bca": [
    "department-of-bca",
    "department-of-computer-applications-bca",
    "department-department-of-computer-applications-bca"
  ],
  "department-of-artificial-intelligence": [
    "department-of-artificial-intelligence",
    "department-of-computer-science-cs-artificial-intelligence",
    "department-department-of-computer-science-cs-artificial-intelligence",
    "ai"
  ],
  "department-of-computer-science-cs-artificial-intelligence": [
    "department-of-artificial-intelligence",
    "department-of-computer-science-cs-artificial-intelligence",
    "department-department-of-computer-science-cs-artificial-intelligence"
  ],
  "department-of-computer-science": [
    "department-of-computer-science",
    "department-of-computer-science-applications",
    "department-department-of-computer-science-applications",
    "cs"
  ],
  "department-of-computer-science-applications": [
    "department-of-computer-science",
    "department-of-computer-science-applications",
    "department-department-of-computer-science-applications"
  ],
  "department-of-telugu": [
    "department-of-telugu",
    "department-of-telugu-wing",
    "department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-of-oriental-languages",
    "telugu"
  ],
  "department-of-telugu-wing": [
    "department-of-telugu",
    "department-of-telugu-wing",
    "department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-of-oriental-languages"
  ],
  "department-of-sanskrit-hindi": [
    "department-of-sanskrit-hindi",
    "department-of-sanskrit-hindi-wing",
    "department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-of-oriental-languages",
    "sanskirthindi"
  ],
  "department-of-sanskrit-hindi-wing": [
    "department-of-sanskrit-hindi",
    "department-of-sanskrit-hindi-wing",
    "department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-of-oriental-languages"
  ],
  "department-of-oriental-languages": [
    "department-of-oriental-languages",
    "department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-of-telugu",
    "department-of-sanskrit-hindi"
  ],
  "department-of-oriental-languages-telugu-sanskrit-hindi": [
    "department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-department-of-oriental-languages-telugu-sanskrit-hindi",
    "department-of-oriental-languages",
    "department-of-telugu",
    "department-of-sanskrit-hindi"
  ],
  "department-of-english": [
    "department-of-english",
    "english"
  ]
};

export async function getDepartment(slug: string) {
  const rawSlug = (slug || "").trim();
  const aliases = DEPT_SLUG_ALIASES[rawSlug] || [];
  const slugList = Array.from(new Set([
    rawSlug,
    `department-${rawSlug}`,
    `department-department-${rawSlug.replace(/^department-/, "")}`,
    `department-${rawSlug.replace(/^department-/, "")}`,
    rawSlug.replace(/^department-/, ""),
    rawSlug.replace(/^department-of-/, ""),
    ...aliases
  ])).filter(Boolean);

  try {
    const query = `*[_type == "department" && (slug.current in $slugList || _id in $slugList)] | order(_updatedAt desc)[0]{
      name,
      established,
      tagline,
      description,
      vision,
      mission,
      overviewDocUrl,
      programmes,
      curriculumDocuments,
      curriculumByYear,
      curriculumByYearJson,
      facultyMembers,
      passPercentage,
      placements,
      higherEducation,
      competitiveExams,
      bestPractices,
      certificateCourses,
      mous,
      activities,
      activitiesList,
      annualReports,
      activitiesSummary,
      studentAchievements,
      academicAchievements,
      universityRanks,
      customTables,
      "gallery": gallery[]{
        _key,
        caption,
        year,
        title,
        date,
        "url": coalesce(image.asset->url, url),
        "assetId": image.asset._ref
      }
    }`;
    const data = await sanityClient.fetch(query, { slugList }, { useCdn: false });
    if (data && data.name) return data;
  } catch (err) {
    console.error("Sanity fetch error (department):", err);
  }

  // Fallback to local academics-data.json
  const staticDept = (academicsData.departments as any[]).find(
    (d: any) => slugList.includes(d.id) || d.id === rawSlug
  );
  if (staticDept) {
    return {
      ...staticDept,
      curriculumByYear: staticDept.curriculumByYear,
      curriculumByYearJson: staticDept.curriculumByYearJson || (staticDept.curriculumByYear ? JSON.stringify(staticDept.curriculumByYear) : undefined),
    };
  }

  return null;
}

export async function getAllDepartments() {
  try {
    const query = `*[_type == "department" && !(_id in path("drafts.**"))]{
      _id,
      "slug": slug.current,
      name,
      established,
      tagline,
      description,
      "coverImageUrl": gallery[0].image.asset->url,
      "coverFallbackUrl": gallery[0].url
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return Array.isArray(data) ? data : [];
  } catch (err) {
    console.error("Sanity fetch error (all departments):", err);
    return [];
  }
}

export async function getFacultyMembers() {
  try {
    const data = await sanityClient.fetch(
      `*[_type == "facultyProfileNew" && showOnWebsite != false && !(_id in path("drafts.**"))] | order(displayOrder asc, sNo asc, facultyName asc) {
        _id,
        sNo,
        displayOrder,
        "name": facultyName,
        staffType,
        designation,
        department,
        "employeeId": facultyId,
        "qualification": highestQualification,
        dateOfJoining,
        rejoiningDate,
        "experience": totalExperience,
        "profilePdfUrl": coalesce(facultyProfilePdf.asset->url, cvPdf.asset->url),
        "imageUrl": profilePhoto.asset->url,
        "slug": slug.current,
        frsId,
        aicteId,
        institutionalRole,
        committeeRoles,
        areaOfExpertise,
        showOnWebsite
      }`,
      {},
      { useCdn: false }
    );
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (facultyMembers):", err);
    return [];
  }
}

export async function getFacultySections() {
  try {
    const data = await sanityClient.fetch(`*[_type == "facultySection"] {
      category,
      title,
      content,
      "images": images[].asset->url,
      "files": files[] {
        description,
        "url": asset->url
      }
    }`);
    return data;
  } catch (err) {
    console.error("Sanity fetch error (facultySections):", err);
    return [];
  }
}

// NAAC Accreditation Data Fetcher with Local JSON Fallback
export async function getNaacData() {
  try {
    const data = await sanityClient.fetch(`*[_type == "naacCriterion" && !(_id in path("drafts.**"))] | order(id asc) {
      id,
      title,
      sections[] {
        number,
        title,
        metrics[] {
          number,
          title,
          documents[] {
            label,
            documentUrl,
            subDocuments[] {
              name,
              year,
              url,
              subDocuments[] {
                name,
                year,
                url
              }
            }
          }
        }
      }
    }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (naacCriterion):", err);
  }
  
  // Dynamic fallback to the crawled local backup naac-data.json
  try {
    const localData = require("../components/quality-assurance/naac-data.json");
    return localData;
  } catch (err) {
    console.error("Error loading local NAAC data backup:", err);
    return [];
  }
}

// AQAR Reports Data Fetcher with Local JSON Fallback
export async function getAqarData() {
  try {
    const data = await sanityClient.fetch(`*[_type == "aqarCriterion" && !(_id in path("drafts.**"))] | order(id asc) {
      id,
      title,
      sections[] {
        number,
        title,
        metrics[] {
          number,
          title,
          documents[] {
            label,
            documentUrl,
            subDocuments[] {
              name,
              year,
              url,
              subDocuments[] {
                name,
                year,
                url
              }
            }
          }
        }
      }
    }`);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (aqarCriterion):", err);
  }
  
  // Dynamic fallback to the crawled local backup aqar-data.json
  try {
    const localData = require("../components/quality-assurance/aqar-data.json");
    return localData;
  } catch (err) {
    console.error("Error loading local AQAR data backup:", err);
    return [];
  }
}

export async function getAcademicProgrammes() {
  try {
    const query = `*[_type == "academicProgramme" && !(_id in path("drafts.**"))] | order(sNo asc) {
      sNo,
      programmeType,
      name,
      convenerQuota,
      managementQuota,
      totalIntake,
      "aboutDocumentUrl": aboutDocument.asset->url,
      "brochureUrl": brochure.asset->url
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (academic programmes):", err);
    return [];
  }
}

export async function getCommittees() {
  try {
    const query = `*[_type == "committee" && !(_id in path("drafts.**"))] | order(sNo asc) {
      sNo,
      name,
      "constitutionOrderUrl": constitutionOrder.asset->url,
      activitiesReports[] {
        title,
        "fileUrl": asset->url
      }
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (committees):", err);
    return [];
  }
}

export async function getCommitteeYearwiseLists() {
  try {
    const query = `*[_type == "committeeYearwiseList" && !(_id in path("drafts.**"))] | order(order asc) {
      academicYear,
      "fileUrl": file.asset->url,
      order
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (committee year-wise lists):", err);
    return [];
  }
}

export async function getStrategicPlan() {
  try {
    const query = `*[_type == "strategicPlan" && !(_id in path("drafts.**"))][0]{
      title,
      executiveSummary,
      googleFormUrl,
      studentFeedbackFormUrl,
      facultyFeedbackFormUrl,
      parentFeedbackFormUrl,
      alumniFeedbackFormUrl,
      communityFeedbackFormUrl,
      employerFeedbackFormUrl,
      frameworkData,
      vision2047Data,
      documents[] {
        _key,
        title,
        "fileUrl": coalesce(file.asset->url, fileUrl),
        "assetId": file.asset->_id
      }
    }`;
    const data = await sanityClient.fetch(query);
    return data || null;
  } catch (err) {
    console.error("Sanity fetch error (strategic plan):", err);
    return null;
  }
}

export async function getStudentHandbooks() {
  try {
    const query = `*[_type == "studentHandbook" && !(_id in path("drafts.**"))] | order(year desc, order asc) {
      _id,
      year,
      title,
      "fileUrl": file.asset->url,
      order
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (student handbooks):", err);
    return [];
  }
}

export async function getCollegeBrochures() {
  try {
    const query = `*[_type == "collegeBrochure" && !(_id in path("drafts.**"))] | order(displayOrder asc) {
      _id,
      title,
      subtitle,
      academicYear,
      category,
      description,
      "fileUrl": file.asset->url,
      "coverUrl": coverImage.asset->url,
      isImage,
      displayOrder
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (college brochures):", err);
    return [];
  }
}

export async function getCollegeProspectus() {
  try {
    const query = `*[_type == "collegeProspectus" && !(_id in path("drafts.**"))] | order(displayOrder asc) {
      _id,
      title,
      academicYear,
      description,
      "fileUrl": file.asset->url,
      isCurrent,
      highlights,
      displayOrder
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (college prospectus):", err);
    return [];
  }
}

export async function getPlacementSections() {
  try {
    const query = `*[_type == "placementSection" && !(_id in path("drafts.**"))] {
      id,
      title,
      content
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (placementSection):", err);
    return [];
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// FACULTY PROFILE FUNCTIONS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Returns minimal data for all published faculty profiles.
 * Used to build the name → slug mapping for "View Profile" links in the roster.
 */
export async function getAllFacultyProfiles() {
  try {
    const query = `*[_type == "facultyProfileNew" && showOnWebsite == true && !(_id in path("drafts.**"))] | order(sNo asc) {
      "facultyName": facultyName,
      "slug": slug.current,
      designation,
      department,
      facultyId,
      "profilePhotoUrl": profilePhoto.asset->url,
      "facultyProfilePdfUrl": facultyProfilePdf.asset->url,
      "cvPdfUrl": cvPdf.asset->url,
      frsId,
      aicteId,
      institutionalRole,
      committeeRoles,
      dateOfJoining,
      totalExperience,
      teachingExperience,
      highestQualification,
      featuredFaculty,
      sNo
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (getAllFacultyProfiles):", err);
    return [];
  }
}

/**
 * Returns the full profile for a single faculty member by slug.
 * Used by the individual profile page /faculty/profile/[slug].
 */
export const getFacultyProfile = cache(async (slug: string) => {
  try {
    const query = `*[_type == "facultyProfileNew" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
      facultyName,
      "slug": slug.current,
      "profilePhotoUrl": profilePhoto.asset->url,
      designation,
      department,
      facultyId,
      gender,
      dateOfBirth,
      dateOfJoining,
      employmentType,
      officialEmail,
      contactNumber,
      officeLocation,
      facultyStatus,
      highestQualification,
      qualifications,
      totalExperience,
      teachingExperience,
      industryExperience,
      professionalExperience,
      shortBio,
      careerObjective,
      teachingPhilosophy,
      areaOfExpertise,
      languagesKnown,
      subjectsHandled,
      researchAreas,
      researchInterests,
      ongoingProjects,
      completedProjects,
      publications[] {
        publicationTitle,
        journalName,
        publicationType,
        authors,
        year,
        volumeIssuePages,
        doiLink,
        indexing,
        "publicationPdfUrl": publicationPdf.asset->url
      },
      booksPublished,
      patents,
      conferencesAttended[] {
        eventTitle,
        organizedBy,
        location,
        fromDate,
        toDate,
        "certificateUrl": certificate.asset->url
      },
      seminarsAttended[] {
        eventTitle,
        organizedBy,
        location,
        fromDate,
        toDate,
        "certificateUrl": certificate.asset->url
      },
      fdpsAttended[] {
        eventTitle,
        organizedBy,
        location,
        fromDate,
        toDate,
        "certificateUrl": certificate.asset->url
      },
      workshopsAttended[] {
        eventTitle,
        organizedBy,
        location,
        fromDate,
        toDate,
        "certificateUrl": certificate.asset->url
      },
      awards[] {
        awardTitle,
        awardedBy,
        awardYear,
        description,
        "certificateUrl": certificate.asset->url
      },
      currentAdministrativeRole,
      departmentResponsibilities,
      committeeMemberships,
      projectsGuided,
      researchScholars,
      professionalMemberships,
      linkedinUrl,
      googleScholarUrl,
      orcidId,
      scopusId,
      researchGateUrl,
      personalWebsite,
      "cvPdfUrl": cvPdf.asset->url,
      "facultyProfilePdfUrl": facultyProfilePdf.asset->url,
      certificates[] {
        description,
        "fileUrl": asset->url
      },
      metaTitle,
      metaDescription,
      metaKeywords,
      imageAltText,
      displayOrder,
      featuredFaculty,
      showOnWebsite
    }`;
    const data = await sanityClient.fetch(query, { slug });
    return data || null;
  } catch (err) {
    console.error("Sanity fetch error (getFacultyProfile):", err);
    return null;
  }
});

/**
 * Returns all faculty PDF documents (e.g. FDP and Seminars PDFs) sorted by displayOrder.
 */
export async function getFacultyPdfDocuments() {
  try {
    const query = `*[_type in ["facultyPolicyDocument", "facultyPdfDocument"] && !(_id in path("drafts.**"))] | order(displayOrder asc, _createdAt asc) {
      "id": documentId,
      "documentId": documentId,
      "_id": _id,
      "_type": _type,
      title,
      subtitle,
      category,
      year,
      "fileUrl": coalesce(fileUrl, pdfFile.asset->url),
      certificatesUrl,
      displayOrder
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (getFacultyPdfDocuments):", err);
    return [];
  }
}

export async function getNaacPeerTeam() {
  try {
    const data = await sanityClient.fetch(`*[_type == "naacPeerTeam" && !(_id in path("drafts.**"))][0] {
      title,
      description,
      "certificatePdfUrl": certificatePdf.asset->url,
      "certificateImageUrl": certificateImage.asset->url,
      gallery[] {
        "url": asset->url,
        caption
      },
      videos[] {
        title,
        "videoFileUrl": videoFile.asset->url,
        videoUrl
      }
    }`);
    return data || null;
  } catch (err) {
    console.error("Sanity fetch error (getNaacPeerTeam):", err);
    return null;
  }
}

export async function getStudentSupportImages(category: string) {
  try {
    const query = `*[_type == "studentSupportImages" && category == $category && !(_id in path("drafts.**"))][0] {
      category,
      images[] {
        "url": asset->url,
        caption
      }
    }`;
    const data = await sanityClient.fetch(query, { category });
    return data || null;
  } catch (err) {
    console.error(`Sanity fetch error (getStudentSupportImages) for ${category}:`, err);
    return null;
  }
}

export async function getPlacementsImages(category: string) {
  try {
    const query = `*[_type == "placementsImages" && category == $category && !(_id in path("drafts.**"))][0] {
      category,
      images[] {
        "url": asset->url,
        caption
      }
    }`;
    const data = await sanityClient.fetch(query, { category });
    return data || null;
  } catch (err) {
    console.error(`Sanity fetch error (getPlacementsImages) for ${category}:`, err);
    return null;
  }
}

export async function getPlacementsData(slug: string) {
  try {
    const query = `*[_type == "placements" && slug.current == $slug && !(_id in path("drafts.**"))][0] {
      title,
      "slug": slug.current,
      "policyUrl": policy.asset->url,
      annualReports[] {
        year,
        "fileUrl": file.asset->url
      },
      "cellConstitutionOrderUrl": cellConstitutionOrder.asset->url,
      workshopReports[] {
        description,
        "fileUrl": file.asset->url
      },
      awarenessReports[] {
        description,
        "fileUrl": file.asset->url
      },
      skillDevelopmentReports[] {
        description,
        "fileUrl": file.asset->url
      },
      startupActivities[] {
        description,
        "fileUrl": file.asset->url
      },
      certificateReports[] {
        description,
        "fileUrl": file.asset->url
      },
      mouAgreements[] {
        academicYear,
        mous[] {
          sNo,
          department,
          organization,
          yearOfSigning,
          duration,
          purpose,
          years,
          "fileUrl": file.asset->url
        }
      },
      mouActivities[] {
        academicYear,
        activities[] {
          sNo,
          department,
          organization,
          yearOfSigning,
          duration,
          purpose,
          years,
          "fileUrl": file.asset->url
        }
      }
    }`;
    const data = await sanityClient.fetch(query, { slug });
    return data || null;
  } catch (err) {
    console.error(`Sanity fetch error (getPlacementsData) for ${slug}:`, err);
    return null;
  }
}

export async function getAlumniGallery() {
  try {
    const query = `*[_type == "alumniGallery" && !(_id in path("drafts.**"))] | order(eventDate desc, _createdAt desc, order asc) {
      _id,
      folderName,
      "slug": slug.current,
      eventDate,
      order,
      images[] {
        "url": asset->url,
        caption
      }
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (getAlumniGallery):", err);
    return [];
  }
}

export async function getResearchPublications() {
  try {
    const query = `*[_type == "researchPublications" && !(_id in path("drafts.**"))][0] {
      title,
      description,
      documents[] {
        title,
        category,
        "fileUrl": file.asset->url
      }
    }`;
    const data = await sanityClient.fetch(query);
    return data || null;
  } catch (err) {
    console.error("Sanity fetch error (getResearchPublications):", err);
    return null;
  }
}

export async function getResearchSection(slug: string) {
  try {
    const query = `*[_type == "researchSection" && sectionSlug == $slug && !(_id in path("drafts.**"))][0] {
      title,
      sectionSlug,
      description,
      content,
      documents[] {
        title,
        "fileUrl": file.asset->url
      }
    }`;
    const data = await sanityClient.fetch(query, { slug });
    return data || null;
  } catch (err) {
    console.error(`Sanity fetch error (getResearchSection) for ${slug}:`, err);
    return null;
  }
}

export async function getStudentSupportDocuments(sectionSlug: string) {
  try {
    const query = `*[_type == "studentSupport" && section == $sectionSlug && !(_id in path("drafts.**"))][0] {
      "policyUrl": policy.asset->url,
      reports[] {
        title,
        academicYear,
        "fileUrl": file.asset->url
      }
    }`;
    const data = await sanityClient.fetch(query, { sectionSlug });
    return data || null;
  } catch (err) {
    console.error(`Sanity fetch error (getStudentSupportDocuments) for ${sectionSlug}:`, err);
    return null;
  }
}

export async function getUniversityRankHolders() {
  try {
    const query = `*[_type == "universityRankHolder" && !(_id in path("drafts.**"))] | order(academicYear desc, displayOrder asc) {
      _id,
      academicYear,
      programme,
      studentName,
      achievement,
      displayOrder
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (getUniversityRankHolders):", err);
    return [];
  }
}

export async function getPlacementYearlyStats() {
  try {
    const query = `*[_type == "placementYearlyStats" && !(_id in path("drafts.**"))] | order(academicYear desc) {
      _id,
      academicYear,
      outgoingOverview,
      packages,
      programmePlacements,
      higherEducation,
      internships
    }`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    return data || [];
  } catch (err) {
    console.error("Sanity fetch error (getPlacementYearlyStats):", err);
    return [];
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// HOME PAGE QUERY FUNCTIONS (Magazines, Newsletters, Banners, Gallery)
// ─────────────────────────────────────────────────────────────────────────────

export async function getCollegeMagazines() {
  try {
    const query = `*[_type == "collegeMagazine" && !(_id in path("drafts.**"))] | order(academicYear desc, displayOrder asc) {
      _id,
      title,
      academicYear,
      displayOrder,
      "pdfUrl": pdfFile.asset->url,
      "coverUrl": coverImage.asset->url
    }`;
    const data = await sanityClient.fetch(query);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (getCollegeMagazines):", err);
  }
  return [];
}

export async function getNewsletters() {
  try {
    const query = `*[_type == "newsletter" && !(_id in path("drafts.**"))] | order(academicYear desc, displayOrder desc) {
      _id,
      title,
      academicYear,
      month,
      displayOrder,
      "pdfUrl": pdfFile.asset->url
    }`;
    const data = await sanityClient.fetch(query);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (getNewsletters):", err);
  }
  return [];
}

export async function getHomeBanners() {
  try {
    const query = `*[_type == "homeBanner" && !(_id in path("drafts.**"))] | order(displayOrder asc) {
      _id,
      title,
      displayOrder,
      "linkUrl": coalesce(linkUrl, cta1Link, null),
      "imageUrl": image.asset->url,
      "assetId": image.asset._ref
    }`;
    const data = await sanityClient.fetch(query);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (getHomeBanners):", err);
  }
  return [];
}

export async function getHomeGalleries() {
  try {
    const query = `*[_type == "homeGallery" && !(_id in path("drafts.**"))] | order(displayOrder asc) {
      _id,
      title,
      academicYear,
      category,
      displayOrder,
      images[] {
        caption,
        "imageUrl": asset->url
      }
    }`;
    const data = await sanityClient.fetch(query);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (getHomeGalleries):", err);
  }
  return [];
}

export async function getRtiDocuments() {
  try {
    const query = `*[_type == "rtiDocument" && !(_id in path("drafts.**"))] | order(displayOrder asc) {
      _id,
      title,
      tag,
      badge,
      description,
      displayOrder,
      "fileUrl": file.asset->url
    }`;
    const data = await sanityClient.fetch(query);
    if (data && data.length > 0) return data;
  } catch (err) {
    console.error("Sanity fetch error (getRtiDocuments):", err);
  }
  return [
    {
      id: "rti-act-2005",
      title: "Official Gazette / Government Notification – Right to Information Act, 2005",
      tag: "STATUTORY ACT",
      badge: "ACT NO. 22 OF 2005",
      description: "The complete Right to Information Act, 2005 enacted by the Parliament of India, setting out the practical regime of right to information for citizens to secure access to information under the control of public authorities.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/32a3d5b540315384535c90682d86a0b23c71d808.pdf"
    },
    {
      id: "rti-office-order",
      title: "RTI Committee / Authority Constitution Order",
      tag: "INSTITUTIONAL ORDER",
      badge: "OFFICE ORDER",
      description: "Official administrative office order of St. Ann's College for Women designating the First Appellate Authority, Public Information Officer (PIO), and Assistant PIO to ensure adherence to statutory disclosure standards.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/cd25e5f7d45a56b103d932b451c31b914238be8b.pdf"
    }
  ];
}

/**
 * Default fallback data matching Mandatory Disclosures Content & Data PDFs
 */
export const DEFAULT_MANDATORY_DISCLOSURES = {
  title: "Mandatory Disclosures & Compliance",
  lastUpdated: "15 September 2026",
  verifiedBy: "Principal / IQAC Coordinator",
  mandatoryDisclosureDocs: [
    { _key: "md_1", sNo: 1, title: "Mandatory Disclosure", description: "Official prescribed mandatory institutional disclosure", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", redirectUrl: "" },
    { _key: "md_2", sNo: 2, title: "Institutional Profile", description: "Comprehensive profile, history, and statutory status of the institution", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", redirectUrl: "" },
    { _key: "md_3", sNo: 3, title: "Programme Details", description: "Academic programmes, curriculum, and course structures", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", redirectUrl: "" },
    { _key: "md_4", sNo: 4, title: "Approved Intake / Sanctioned Strength", description: "Statutory approved intake capacity and student strength", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", redirectUrl: "" },
    { _key: "md_5", sNo: 5, title: "Faculty and Infrastructure Details", description: "Faculty directory, campus infrastructure, and laboratory facilities", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", redirectUrl: "" },
  ],
  institutionalProfile: {
    title: "2. Institutional Profile & Programme Details",
    subtitle: "Academic programmes, duration, eligibility, and sanctioned intake",
    description: "This section provides comprehensive information about the institution and its academic programmes, including programme names, duration, eligibility, sanctioned intake and other relevant academic particulars.",
    programmesBtnLabel: "View All Academic Programmes",
    programmesLink: "/courses",
    sanctionedOrderBtnLabel: "Institutional Profile",
    sanctionedOrderFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    buttonOrder: "profileFirst",
  },
  aicteApprovals: [
    { _key: "aicte_1", year: "2026–2027", title: "AICTE Extension of Approval (EoA) 2026-2027", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/6a837eb58fec75095d094e419f2972c5d65b82e6.pdf" },
    { _key: "aicte_2", year: "2025–2026", title: "AICTE Extension of Approval (EoA) 2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/c8a5a13fddb915b6105d6f9277278a7b24bc378c.pdf" },
    { _key: "aicte_3", year: "2024–2025", title: "AICTE Extension of Approval (EoA) 2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/3ef63f0a640b0796f0c9facd361669975ee8d918.pdf" },
    { _key: "aicte_4", year: "2023–2024", title: "AICTE Extension of Approval (EoA) 2023-2024", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/eaa2c99e042312b89b54185a7013519da97bb923.pdf" },
    { _key: "aicte_5", year: "2022–2023", title: "AICTE Extension of Approval (EoA) 2022-2023", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/5461885c231644784264263c678e1b13f116cc39.pdf" },
    { _key: "aicte_6", year: "2021–2022", title: "AICTE Extension of Approval (EoA) 2021-2022", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/581b7b1e6cc5545d931e21e752a85236081b2f46.pdf" },
    { _key: "aicte_7", year: "Previous Years", title: "AICTE Approval / EoA Archive", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
  ],
  ugcDocuments: [
    { _key: "ugc_1", sNo: 1, title: "UGC Section 2(f) Recognition Order & Certificate", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/9d7fd25464dcf4ab16e04b4f547101b3a930c61b.pdf" },
  ],
  cceOrders: [
    { _key: "cce_1", year: "2025–2026", title: "COMMISSIONER OF HIGHER EDUCATION (CHE) Order & Proceedings 2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/595dbe1813e328c041e8b5cd3748a92870ed9516.pdf" },
  ],
  apscheOrders: [
    { _key: "apsche_1", year: "2025–2026", title: "APSCHE Proceedings & Sanction Order 2025-2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/ca42d4597749a774db23e2e480d1beb7cc968f9b.pdf" },
    { _key: "apsche_2", year: "2024–2025", title: "APSCHE Proceedings & Communication 2024-2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/2a7ad07c1941856572985b027aba94d592a81361.pdf" },
    { _key: "apsche_3", year: "2023–2024", title: "APSCHE Proceedings & Communication 2023-2024", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/2a7ad07c1941856572985b027aba94d592a81361.pdf" },
    { _key: "apsche_4", year: "2022–2023", title: "APSCHE Proceedings & Communication 2022-2023", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/37d5f956fddbaa12907c0c21c022a9871e55d8d8.pdf" },
    { _key: "apsche_5", year: "2021–2022", title: "APSCHE Proceedings & Communication 2021-2022", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/37d5f956fddbaa12907c0c21c022a9871e55d8d8.pdf" },
    { _key: "apsche_6", year: "Previous Years", title: "APSCHE Orders & Communications Archive", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
  ],
  anuAffiliations: [
    { _key: "anu_ug_1", programmeType: "ug", year: "2025–2026", title: "UG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/6e999b4d857b50c00958241db1db5909075246cc.pdf" },
    { _key: "anu_ug_2", programmeType: "ug", year: "2024–2025", title: "UG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/10eba9e294235eef1d3a3674065fa1ffa85e4ba3.pdf" },
    { _key: "anu_ug_3", programmeType: "ug", year: "2023–2024", title: "UG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/beb32374b60f160208a9887282015897b4823c1a.pdf" },
    { _key: "anu_ug_4", programmeType: "ug", year: "2022–2023", title: "UG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "anu_ug_5", programmeType: "ug", year: "2021–2022", title: "UG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "anu_ug_6", programmeType: "ug", year: "Previous Years", title: "UG Affiliation Orders Archive", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "anu_pg_1", programmeType: "pg", year: "2025–2026", title: "PG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/c237b2af227bad4e482d53a0b6b0870fddb7856c.pdf" },
    { _key: "anu_pg_2", programmeType: "pg", year: "2024–2025", title: "PG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/98ddb2d8dd70ce346d0cb9b6418bfb0403a6067d.pdf" },
    { _key: "anu_pg_3", programmeType: "pg", year: "2023–2024", title: "PG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/436573b12e67418bfdb0986d3786047d139680f9.pdf" },
    { _key: "anu_pg_4", programmeType: "pg", year: "2022–2023", title: "PG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "anu_pg_5", programmeType: "pg", year: "2021–2022", title: "PG Affiliation Order", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "anu_pg_6", programmeType: "pg", year: "Previous Years", title: "PG Affiliation Orders Archive", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
  ],
  aisheReports: [
    { _key: "aishe_1", sNo: 1, year: "2024–2025", title: "AISHE Certificate 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/5be68f101bfc54d15a48d059d14e776aff077a49.pdf" },
    { _key: "aishe_2", sNo: 2, year: "2023–2024", title: "AISHE Certificate 2023–2024", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/4998c7fee0ceee39be7d3799e23f9049b5dd8e8b.pdf" },
    { _key: "aishe_3", sNo: 3, year: "2022–2023", title: "AISHE Certificate 2022–2023", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/75c258c9ae0a4f6f89bc3eaa06904e5849f04e5f.pdf" },
    { _key: "aishe_4", sNo: 4, year: "2021–2022", title: "AISHE Certificate 2021–2022", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/0302370f7d092839a78bfcfa9cb37f5ed8818bd9.pdf" },
    { _key: "aishe_5", sNo: 5, year: "2020–2021", title: "AISHE Certificate 2020–2021", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/917a356b1f58516e308e847ea84eb9e7f0661e71.pdf" },
  ],
  nirfSubmissions: [
    { _key: "nirf_1", year: "2025–2026", collegeDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40cc0461816b1d68044d21478fef235cafa59bca.pdf", managementDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/3945fb58e4a3b549531daf3b323a69fe2cd7844b.pdf", overallDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/b507c948e55aa7b522b96eba665341f9367badf4.pdf" },
    { _key: "nirf_2", year: "2024–2025", collegeDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/df0b212e46c50cc09818a21ad96bf144925e4b64.pdf", managementDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/52be8b755aff1e7ab3b2c15d917d0daf6aa7e9b3.pdf", overallDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/0baa90f449cc54956d4bccd159783bcedd7a1500.pdf" },
    { _key: "nirf_3", year: "2023–2024", collegeDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/f00d7670dd835f8dd5ead2ee486a208330b78d50.pdf", managementDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/2552e280c2f772f0f417163d406d0f7ea668c351.pdf", overallDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/8fc6ecc86b2a7c1e638249fdf022b1295e5583ff.pdf" },
    { _key: "nirf_4", year: "2022–2023", collegeDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/f0124e681d8aa61cf6fe0d331f2327bb2740ea10.pdf", managementDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/fa9bc8baf50e29d2e66e4d2347d4bddfa93c7024.pdf", overallDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/dfcd7cce2ec0d1a90a1cf89d1e5121fa574dd1ec.pdf" },
    { _key: "nirf_5", year: "2021–2022", collegeDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/a30f5ffce6a0ddda920750ca2507eaf1820b6a34.pdf", managementDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/f1d3cd0e845c7fbebde011a1adbbe97a80bd22ac.pdf", overallDataUrl: "https://cdn.sanity.io/files/fhjwqub5/production/b36be36ab0d7f4c35139cc13d1fb98a4a134e97e.pdf" },
  ],
  regulatoryComplianceDocs: [
    { _key: "reg_aicte", code: "aicte", title: "AICTE Compliance", description: "Relevant compliance information and documents relating to AICTE requirements are provided wherever applicable.", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/6a837eb58fec75095d094e419f2972c5d65b82e6.pdf" },
    { _key: "reg_ugc", code: "ugc", title: "UGC Compliance", description: "Applicable UGC regulations, guidelines, declarations and compliance-related information are maintained and made available for reference.", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/9d7fd25464dcf4ab16e04b4f547101b3a930c61b.pdf" },
    { _key: "reg_apsche", code: "apsche", title: "APSCHE Compliance", description: "Relevant APSCHE-related compliance information, orders and institutional submissions are provided as applicable.", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/ca42d4597749a774db23e2e480d1beb7cc968f9b.pdf" },
    { _key: "reg_other", code: "other", title: "Other Statutory / Regulatory Compliance", description: "Other compliance documents, declarations and information required by competent government, statutory and regulatory authorities are provided wherever applicable.", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
  ],
  financialDocuments: [
    {
      _key: "fin_budget",
      sNo: 1,
      code: "budget",
      title: "Annual Budget",
      btnLabel: "Annual Budget",
      description: "The annual budget reflects the institution's financial planning and allocation of resources towards academic, administrative, infrastructure, student welfare and other institutional activities.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/376e8e48bede655284f49f429eb36f62a537a59b.pdf"
    },
    {
      _key: "fin_audit",
      sNo: 2,
      code: "audit",
      title: "Audited Financial Statements",
      btnLabel: "Audited Financial Statements",
      description: "Audited financial statements and relevant financial records are maintained in accordance with applicable accounting and statutory requirements.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf"
    },
    {
      _key: "fin_income",
      sNo: 3,
      code: "income",
      title: "Financial Resources / Sources of Income",
      btnLabel: "Financial Resources / Sources of Income",
      description: "Relevant information regarding the institution's financial resources and applicable sources of income is maintained and disclosed wherever required.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf"
    },
    {
      _key: "fin_corpus",
      sNo: 4,
      code: "corpus",
      title: "Endowment & Corpus Funds",
      btnLabel: "Endowment & Corpus Funds",
      description: "Details relating to endowment and corpus funds, wherever applicable, are maintained in accordance with institutional financial procedures.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf"
    },
    {
      _key: "fin_utilization",
      sNo: 5,
      code: "utilization",
      title: "Utilization Certificates",
      btnLabel: "Utilization Certificates",
      description: "Relevant Utilization Certificates relating to grants or funds received from competent authorities are maintained and provided wherever applicable.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf"
    },
    {
      _key: "fin_policy",
      sNo: 6,
      code: "finance_policy",
      title: "Finance Policy",
      btnLabel: "Finance Policy",
      description: "The institution follows appropriate financial procedures relating to budgeting, expenditure, accounting, financial control and resource management.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/149f35ab80231b2f08ef919ad991438c907e577d.pdf"
    },
    {
      _key: "fin_procurement",
      sNo: 7,
      code: "procurement",
      title: "Purchase & Procurement Policy",
      btnLabel: "Purchase & Procurement Policy",
      description: "The institution follows transparent and appropriate procedures for the purchase and procurement of goods, services, equipment and other institutional requirements.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/eb4cf8c957e99848d8acc6b3b71b5ce7da02882b.pdf"
    },
    {
      _key: "fin_fee_afrc",
      sNo: 8,
      code: "fee_structure",
      title: "Approved Fee Structure / AFRC Orders",
      btnLabel: "Approved Fee Structure",
      secondBtnLabel: "AFRC Orders",
      description: "Applicable approved fee structures and relevant AFRC orders are provided for the information of students and stakeholders, wherever applicable.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
      secondFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf"
    },
    {
      _key: "fin_scholarship",
      sNo: 9,
      code: "scholarship",
      title: "Scholarship Details",
      btnLabel: "Scholarship Details",
      description: "The institution facilitates and provides information regarding scholarships, fee reimbursement, financial assistance and other student support schemes available to eligible students through Government, statutory authorities and other competent agencies.\n\nRelevant scholarship-related notifications, guidelines, eligibility criteria, application procedures and supporting documents are maintained and made available for the information of students and stakeholders, wherever applicable.",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf"
    },
  ],
  annualReports: [
    { _key: "ar_1", year: "2025–2026", title: "Annual Report 2025–2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "ar_2", year: "2024–2025", title: "Annual Report 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "ar_3", year: "2023–2024", title: "Annual Report 2023–2024", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "ar_4", year: "2022–2023", title: "Annual Report 2022–2023", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "ar_5", year: "2021–2022", title: "Annual Report 2021–2022", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
  ],
  disclosureArchives: [
    { _key: "arc_1", year: "2025–2026", mandatoryDisclosuresUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", complianceDocumentsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", annualReportUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", statutoryReportsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", policiesUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "arc_2", year: "2024–2025", mandatoryDisclosuresUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", complianceDocumentsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", annualReportUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", statutoryReportsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", policiesUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "arc_3", year: "2023–2024", mandatoryDisclosuresUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", complianceDocumentsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", annualReportUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", statutoryReportsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", policiesUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "arc_4", year: "2022–2023", mandatoryDisclosuresUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", complianceDocumentsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", annualReportUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", statutoryReportsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", policiesUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
    { _key: "arc_5", year: "2021–2022", mandatoryDisclosuresUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", complianceDocumentsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", annualReportUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", statutoryReportsUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", policiesUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
  ],
  rtiMembers: [
    { _key: "rti_1", sNo: 1, name: "Dr. Sr. Fatima Rani P", designation: "Correspondent", role: "Chairperson / First Appellate Authority", mobile: "8978012987" },
    { _key: "rti_2", sNo: 2, name: "Sr. Sandhya Thumma", designation: "Principal", role: "Member", mobile: "9347238194" },
    { _key: "rti_3", sNo: 3, name: "Mr. G. Bala Show Reddy", designation: "Physical Director", role: "Nodal Officer / Public Information Officer (PIO)", mobile: "9959085038" },
    { _key: "rti_4", sNo: 4, name: "Mrs. R. Sharon Rose", designation: "Vice Principal & IQAC Coordinator", role: "Member", mobile: "9948686170" },
    { _key: "rti_5", sNo: 5, name: "Sr. Margaret Priyanka", designation: "Administrator", role: "Member / Asst. Public Information Officer (PIO)", mobile: "7981468359" },
  ],
  rtiDocuments: [
    { _key: "rti_doc_1", title: "Official Gazette / Government Notification – Right to Information Act, 2005", description: "The complete Right to Information Act, 2005 enacted by the Parliament of India, setting out the practical regime of right to information for citizens to secure access to information under the control of public authorities.", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/32a3d5b540315384535c90682d86a0b23c71d808.pdf" },
    { _key: "rti_doc_2", title: "RTI Committee / Authority Constitution Order", description: "Official administrative office order of St. Ann's College for Women designating the First Appellate Authority, Public Information Officer (PIO), and Assistant PIO to ensure adherence to statutory disclosure standards.", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/cd25e5f7d45a56b103d932b451c31b914238be8b.pdf" },
  ],
  studentWelfareCards: [
    { _key: "swc_1", title: "Anti-Ragging Policy & Committee", href: "/student-support/anti-ragging-cell", description: "Proactive campus measures, anti-ragging squad, undertaking forms, and emergency reporting cell.", fileUrl: "" },
    { _key: "swc_2", title: "Grievance Redressal Cell", href: "/student-support/grievance-redressal-cell", description: "Statutory student mechanism for lodging and addressing academic and non-academic grievances.", fileUrl: "" },
    { _key: "swc_3", title: "Internal Complaints Committee (ICC)", href: "/student-support/internal-complaints-committee", description: "Statutory mechanism as per POSH Act, 2013 ensuring a safe, respectful environment.", fileUrl: "" },
    { _key: "swc_4", title: "Women Empowerment & Safety", href: "/student-support/women-empowerment-cell", description: "Dedicated cell fostering female leadership, safety guidelines, and gender sensitization programmes.", fileUrl: "" },
    { _key: "swc_5", title: "Student Counselling & Support", href: "/student-support/counseling-centre", description: "Professional psychological, emotional, and academic counselling support for all students.", fileUrl: "" },
    { _key: "swc_6", title: "EOC / SC / ST / Minority Cell", href: "/student-support/sc-st-minority-cell", description: "Ensuring social equity, statutory scholarships, and institutional assistance for underprivileged groups.", fileUrl: "" },
  ],
  governanceCards: [
    { _key: "gov_1", title: "Governance Structure & Organogram", href: "/about/governance-administration", description: "Comprehensive administrative organogram, leadership hierarchy, and academic council frameworks.", fileUrl: "" },
    { _key: "gov_2", title: "Institutional Policies Compendium", href: "/about/policies", description: "Official compendium of institutional statutes, operational procedures, and governance mandates.", fileUrl: "" },
  ],
  dataStatsCards: [
    { _key: "ds_1", title: "Students Enrolment & Demographic Profile", href: "/academics/programmes", description: "Detailed intake capacity, current student strength, demographic diversity, and gender ratio data.", fileUrl: "" },
    { _key: "ds_2", title: "Examination Results & Academic Performance", href: "/academics/academic-calendar", description: "Pass percentages, university gold medallists, merit ranks, and progression statistics.", fileUrl: "" },
  ]
};

export async function getQualityAssuranceData() {
  try {
    const query = `*[_type == "qualityAssurancePortal" && !(_id in path("drafts.**"))][0] {
      _id,
      portalData
    }`;
    const doc = await sanityClient.fetch(query, {}, { useCdn: false });
    if (doc && doc.portalData) {
      return doc.portalData;
    }
    return null;
  } catch (err) {
    console.error("Sanity fetch error (getQualityAssuranceData):", err);
    return null;
  }
}

export async function getMandatoryDisclosures() {
  try {
    const query = `*[_type == "mandatoryDisclosures" && !(_id in path("drafts.**"))][0] {
      _id,
      title,
      lastUpdated,
      verifiedBy,
      mandatoryDisclosureDocs[] {
        _key,
        sNo,
        title,
        description,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      institutionalProfile {
        title,
        subtitle,
        description,
        programmesBtnLabel,
        programmesLink,
        sanctionedOrderBtnLabel,
        buttonOrder,
        "sanctionedOrderFileUrl": coalesce(sanctionedOrderFile.asset->url, sanctionedOrderFileUrl)
      },
      aicteApprovals[] {
        _key,
        year,
        title,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      ugcDocuments[] {
        _key,
        sNo,
        title,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      cceOrders[] {
        _key,
        year,
        title,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      apscheOrders[] {
        _key,
        year,
        title,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      anuAffiliations[] {
        _key,
        programmeType,
        year,
        title,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      aisheReports[] {
        _key,
        sNo,
        year,
        title,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      nirfSubmissions[] {
        _key,
        year,
        collegeDataUrl,
        collegeRedirectUrl,
        managementDataUrl,
        managementRedirectUrl,
        overallDataUrl,
        overallRedirectUrl
      },
      regulatoryComplianceDocs[] {
        _key,
        code,
        title,
        description,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      financialDocuments[] {
        _key,
        sNo,
        code,
        title,
        description,
        redirectUrl,
        btnLabel,
        "fileUrl": coalesce(file.asset->url, fileUrl),
        secondBtnLabel,
        "secondFileUrl": coalesce(secondFile.asset->url, secondFileUrl)
      },
      annualReports[] {
        _key,
        year,
        title,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      disclosureArchives[] {
        _key,
        year,
        mandatoryDisclosuresUrl,
        complianceDocumentsUrl,
        annualReportUrl,
        statutoryReportsUrl,
        policiesUrl
      },
      rtiMembers[] {
        _key,
        sNo,
        name,
        designation,
        role,
        mobile
      },
      rtiDocuments[] {
        _key,
        title,
        description,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      studentWelfareCards[] {
        _key,
        title,
        href,
        description,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      governanceCards[] {
        _key,
        title,
        href,
        description,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      dataStatsCards[] {
        _key,
        title,
        href,
        description,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      }
    }`;
    const data = await sanityClient.fetch(query);
    if (data) {
      return {
        ...DEFAULT_MANDATORY_DISCLOSURES,
        ...data,
        mandatoryDisclosureDocs: Array.isArray(data.mandatoryDisclosureDocs) ? data.mandatoryDisclosureDocs : DEFAULT_MANDATORY_DISCLOSURES.mandatoryDisclosureDocs,
        institutionalProfile: data.institutionalProfile || DEFAULT_MANDATORY_DISCLOSURES.institutionalProfile,
        aicteApprovals: Array.isArray(data.aicteApprovals) ? data.aicteApprovals : DEFAULT_MANDATORY_DISCLOSURES.aicteApprovals,
        ugcDocuments: Array.isArray(data.ugcDocuments) ? data.ugcDocuments : DEFAULT_MANDATORY_DISCLOSURES.ugcDocuments,
        cceOrders: Array.isArray(data.cceOrders) ? data.cceOrders : DEFAULT_MANDATORY_DISCLOSURES.cceOrders,
        apscheOrders: Array.isArray(data.apscheOrders) ? data.apscheOrders : DEFAULT_MANDATORY_DISCLOSURES.apscheOrders,
        anuAffiliations: Array.isArray(data.anuAffiliations) ? data.anuAffiliations : DEFAULT_MANDATORY_DISCLOSURES.anuAffiliations,
        aisheReports: Array.isArray(data.aisheReports) ? data.aisheReports : DEFAULT_MANDATORY_DISCLOSURES.aisheReports,
        nirfSubmissions: Array.isArray(data.nirfSubmissions) ? data.nirfSubmissions : DEFAULT_MANDATORY_DISCLOSURES.nirfSubmissions,
        regulatoryComplianceDocs: Array.isArray(data.regulatoryComplianceDocs) ? data.regulatoryComplianceDocs : DEFAULT_MANDATORY_DISCLOSURES.regulatoryComplianceDocs,
        financialDocuments: Array.isArray(data.financialDocuments) ? data.financialDocuments : DEFAULT_MANDATORY_DISCLOSURES.financialDocuments,
        annualReports: Array.isArray(data.annualReports) ? data.annualReports : DEFAULT_MANDATORY_DISCLOSURES.annualReports,
        disclosureArchives: Array.isArray(data.disclosureArchives) ? data.disclosureArchives : DEFAULT_MANDATORY_DISCLOSURES.disclosureArchives,
        rtiMembers: Array.isArray(data.rtiMembers) ? data.rtiMembers : DEFAULT_MANDATORY_DISCLOSURES.rtiMembers,
        rtiDocuments: Array.isArray(data.rtiDocuments) ? data.rtiDocuments : DEFAULT_MANDATORY_DISCLOSURES.rtiDocuments,
        studentWelfareCards: Array.isArray(data.studentWelfareCards) ? data.studentWelfareCards : (DEFAULT_MANDATORY_DISCLOSURES as any).studentWelfareCards,
        governanceCards: Array.isArray(data.governanceCards) ? data.governanceCards : (DEFAULT_MANDATORY_DISCLOSURES as any).governanceCards,
        dataStatsCards: Array.isArray(data.dataStatsCards) ? data.dataStatsCards : (DEFAULT_MANDATORY_DISCLOSURES as any).dataStatsCards,
        _isLiveSanity: true,
      };
    }
    return { ...DEFAULT_MANDATORY_DISCLOSURES, _isLiveSanity: false };
  } catch (err) {
    console.error("Sanity fetch error (getMandatoryDisclosures):", err);
    return { ...DEFAULT_MANDATORY_DISCLOSURES, _isLiveSanity: false };
  }
}

/**
 * ============================================================================
 * ALUMNI MODULE SCHEMA & DEFAULT VALUES (Matching 10.Alumni (13-09-2026).docx)
 * ============================================================================
 */
export const DEFAULT_ALUMNI_DATA = {
  title: "Alumni Engagement & Network",
  lastUpdated: "16 September 2026",
  registrationFormUrl: "https://forms.gle/7QMzJvrAsYVT3YZd7",
  feedbackFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe52erMvj2dXnaAFjDBYV8k024E-y5fQASyPubzMn_WzFNwzw/viewform",
  googleFormUrl: "https://docs.google.com/forms/d/e/1FAIpQLSe52erMvj2dXnaAFjDBYV8k024E-y5fQASyPubzMn_WzFNwzw/viewform",
  registrationDetails: {
    societyName: "St. Ann's College for Women Alumni Association",
    actName: "Andhra Pradesh Societies Registration Act, 2001",
    registrationNo: "307 of 2022",
    registrationDate: "18 September 2022",
  },
  committeeMembers: [
    { _key: "cm_1", sNo: 1, name: "Dr. Sr. Sandhya Thumma", designation: "Principal, Department of MBA", role: "Chairperson" },
    { _key: "cm_2", sNo: 2, name: "Mrs. R. Sharon Rose", designation: "IQAC Coordinator, Department of Commerce", role: "Member" },
    { _key: "cm_3", sNo: 3, name: "Mrs. G. Saroja", designation: "Department of Commerce", role: "Convener" },
    { _key: "cm_4", sNo: 4, name: "Mrs. D. V. Ramanamma", designation: "President, Alumni Association", role: "Co-Convener" },
    { _key: "cm_5", sNo: 5, name: "Mrs. B. Manasa", designation: "Secretary, Alumni Association", role: "Member" },
    { _key: "cm_6", sNo: 6, name: "Mrs. L. Mary Anusha", designation: "Treasurer, Alumni Association", role: "Member" },
    { _key: "cm_7", sNo: 7, name: "Miss G. Santha Kumari", designation: "Joint Secretary, Alumni Association", role: "Member" },
    { _key: "cm_8", sNo: 8, name: "Mrs. J. Sirisha", designation: "Faculty Representative – Alumni", role: "Member" },
    { _key: "cm_9", sNo: 9, name: "Miss V. Deepika", designation: "Faculty Representative – Alumni", role: "Member" },
    { _key: "cm_10", sNo: 10, name: "Miss A. Sarala", designation: "Faculty Representative – Alumni", role: "Member" },
    { _key: "cm_11", sNo: 11, name: "Student Representative", designation: "Student Representative", role: "Member" },
  ],
  committeeReports: [
    { _key: "cr_1", year: "2025–2026", title: "Annual Alumni Committee Report 2025–2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/8680cb2c58223f929f2c23c33ebf1c82795965a8.pdf" },
    { _key: "cr_2", year: "2024–2025", title: "Annual Alumni Committee Report 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/1ac021dc8c5b14017160b3f19a1b4d977b41eee0.pdf" },
    { _key: "cr_3", year: "2023–2024", title: "Annual Alumni Committee Report 2023–2024", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/8fe7a93273dcff9af146479807a6f9e73ee0d20a.pdf" },
  ],
  associationOfficeBearers: [
    { _key: "ob_1", sNo: 1, name: "Mrs. Venkata Ramana Matte", designation: "President", occupation: "Lecturer" },
    { _key: "ob_2", sNo: 2, name: "Mrs. Vani Gundabommu", designation: "Member", occupation: "Lecturer" },
    { _key: "ob_3", sNo: 3, name: "Mrs. Santha Kumari Gangula", designation: "Secretary", occupation: "Lecturer" },
    { _key: "ob_4", sNo: 4, name: "Mrs. Mary Anusha Lingareddy", designation: "Joint Secretary", occupation: "Lecturer" },
    { _key: "ob_5", sNo: 5, name: "Mrs. Naga Ramya Sindhu Pochiraju", designation: "Treasurer", occupation: "Banker" },
    { _key: "ob_6", sNo: 6, name: "Mrs. Anusha Dev Thotakura", designation: "Executive Member", occupation: "Faculty" },
    { _key: "ob_7", sNo: 7, name: "Sr. Jancy Edakkalathur", designation: "Vice President", occupation: "Teacher" },
  ],
  statutoryDocuments: [
    { _key: "sd_1", sNo: 1, documentTitle: "Society Registration Certificate", description: "Official Registration Certificate under AP Societies Registration Act, 2001 (Reg. No. 307 of 2022)", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/8e7b1f9b8ab689267fb54bcfadf6f223cc72cf8d.pdf" },
    { _key: "sd_2", sNo: 2, documentTitle: "Memorandum / Bye-Laws", description: "Constitution, aims, objectives and governing bylaws of the Alumni Association", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/942ce0dba8e6bb948341420b00729c47beb2933e.pdf" },
    { _key: "sd_3", sNo: 3, documentTitle: "Renewal Certificates (Year Wise)", description: "Society renewal certificate and proceedings for statutory compliance", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/2344e66477813da6f44fcd6baac89dd6967bfef3.pdf" },
    { _key: "sd_4", sNo: 4, documentTitle: "PAN Card", description: "Permanent Account Number of St. Ann's College for Women Alumni Association", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/9798012b036d72b1d4b212c8d8c4e03c86bdf83d.pdf" },
    { _key: "sd_5", sNo: 5, documentTitle: "Other Relevant Statutory Documents", description: "Consolidated statutory filings, bank declarations, and official proceedings", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/7b091d838772fe5b7ac3557fa7a8e4d093a49c8c.pdf" },
  ],
  contributionsRegister: [
    {
      _key: "contrib_1",
      sNo: 1,
      date: "14-08-2026",
      alumniName: "Mrs. Sowjanya Bindu Katari",
      programmeBatch: "I Year & II Year UG",
      activity: "Legal Awareness and Interactive Session organized by the Anti-Ragging Committee",
      natureOfSupport: "Professional Guidance & Legal Awareness",
      beneficiaries: "423",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/726689094c6a43453695b699d98b7a358702b8b2.pdf",
    },
    {
      _key: "contrib_2",
      sNo: 2,
      date: "25-08-2026",
      alumniName: "Sr. Sowjanya Kumari Mandala",
      programmeBatch: "II Year UG & PG",
      activity: "“Empowering Young Minds: Life Skills for Personal & Professional Excellence” organized by the Student Counselling Committee",
      natureOfSupport: "Mentoring & Guidance",
      beneficiaries: "296",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/51f9ce765449acf6ed8e2eb75b85cf6f890d23ba.pdf",
    },
    {
      _key: "contrib_3",
      sNo: 3,
      date: "09–10-09-2026",
      alumniName: "Ms. I. Rani",
      programmeBatch: "UG & PG",
      activity: "Two-Day Skill Development & Career Readiness Workshop – “Empowering Her: Grooming, Confidence & Entrepreneurial Skills” organized by the Women Empowerment Cell (WEC)",
      natureOfSupport: "Skill Development & Career Guidance",
      beneficiaries: "105",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/8a5ad6b946f90f5b5caabfc605bb37505e5562c4.pdf",
    },
  ],
  prideAlumni: [
    {
      _key: "pride_1",
      name: "Mrs. Sowjanya Bindu Katari",
      programmeBatch: "B.Com – 2004–2007",
      designation: "Advocate & Legal Consultant",
      organization: "High Court of AP",
      achievement: "Distinguished legal practitioner conducting state-wide legal awareness & student rights workshops.",
      featured: true,
      photoUrl: "",
    },
    {
      _key: "pride_2",
      name: "Sr. Sowjanya Kumari Mandala",
      programmeBatch: "B.Sc – 2006–2009",
      designation: "Senior Counselor & Life Coach",
      organization: "Institutional Student Welfare",
      achievement: "Empowering young women through professional mental health advocacy and motivational leadership.",
      featured: true,
      photoUrl: "",
    },
    {
      _key: "pride_3",
      name: "Ms. I. Rani",
      programmeBatch: "MBA – 2012–2014",
      designation: "Entrepreneur & Corporate Trainer",
      organization: "SkillEdge Solutions",
      achievement: "Founder of women-led skill development venture training 10,000+ graduates across AP.",
      featured: true,
      photoUrl: "",
    },
  ],
  testimonials: [
    {
      _key: "test_1",
      title: "1. A Foundation for My Career",
      quote: "My journey at St. Ann’s College for Women was a beautiful combination of learning, friendship and personal growth. The academic knowledge, discipline and confidence I gained here gave me a strong foundation for my career. I will always be grateful to my teachers for their guidance and encouragement.",
      alumnaName: "Pravlika",
      programmeBatch: "B.Com | 2005–2008",
    },
    {
      _key: "test_2",
      title: "2. Learning Beyond the Classroom",
      quote: "St. Ann’s taught me that education goes beyond textbooks and examinations. Through academic activities, events, teamwork and interactions with teachers, I developed communication skills, confidence and a sense of responsibility. These experiences continue to help me in my professional life.",
      alumnaName: "Jayanthi",
      programmeBatch: "B.Sc | 2006–2009",
    },
    {
      _key: "test_3",
      title: "3. Teachers Who Made a Difference",
      quote: "The encouragement and support of my teachers at St. Ann’s played an important role in shaping my career. They always motivated us to work hard, believe in ourselves and pursue our goals with determination. The values I learned here remain an important part of who I am today.",
      alumnaName: "Anitha",
      programmeBatch: "B.Sc | 2009–2011",
    },
    {
      _key: "test_4",
      title: "4. Confidence to Face the World",
      quote: "My college years at St. Ann’s helped me discover my strengths and overcome my limitations. The supportive environment gave me the confidence to communicate, take responsibility and face new challenges. I proudly carry the lessons and memories of St. Ann’s wherever I go.",
      alumnaName: "Fatima",
      programmeBatch: "B.Sc | 2008–2011",
    },
    {
      _key: "test_5",
      title: "5. A Journey of Growth and Discovery",
      quote: "When I joined St. Ann’s, I came with dreams and aspirations. When I graduated, I left with greater confidence, clarity and a stronger belief in myself. The opportunities provided by the College helped me grow academically, professionally and personally.",
      alumnaName: "Sowjanya",
      programmeBatch: "B.Sc | 2003–2006",
    },
    {
      _key: "test_6",
      title: "6. Values That Continue to Guide Me",
      quote: "The most valuable things I received from St. Ann’s were not only academic knowledge but also values such as discipline, compassion, responsibility and perseverance. These values continue to guide me in my professional decisions and personal life.",
      alumnaName: "Raga Sudha",
      programmeBatch: "MCA | 2007–2011",
    },
    {
      _key: "test_7",
      title: "7. From Student to Professional",
      quote: "My education at St. Ann’s prepared me to confidently enter the professional world. The combination of classroom learning, practical exposure and extracurricular activities helped me develop skills that I use every day in my career. I am proud to be an alumna of St. Ann’s.",
      alumnaName: "Sowjanya",
      programmeBatch: "MBA | 2012–2014",
    },
  ],
  events: [
    {
      _key: "ev_1",
      title: "Annual Alumni Meet 2026 – 'Smaran & Samagam'",
      category: "Annual Alumni Meet",
      status: "Upcoming",
      academicYear: "2026–2027",
      date: "24 October 2026",
      time: "10:00 AM – 3:30 PM",
      venue: "College Silver Jubilee Auditorium & Lawns",
      description: "Grand annual gathering of all alumni batches celebrating institutional milestones, distinguished alumna honors, cultural retrospectives, and reconnecting alma mater bonds.",
      redirectUrl: "https://forms.gle/7QMzJvrAsYVT3YZd7",
      buttonText: "Register",
      fileUrl: "",
    },
    {
      _key: "ev_2",
      title: "Annual Alumni Meet 2025 – 'Milan 2025'",
      category: "Annual Alumni Meet",
      status: "Past",
      academicYear: "2024–2025",
      date: "19 October 2025",
      time: "10:00 AM – 4:00 PM",
      venue: "College Main Auditorium",
      description: "Annual gathering with 500+ attendees, interactive networking sessions, experience sharing with final-year students, and felicitation of retired faculty members.",
      redirectUrl: "",
      buttonText: "View Report",
      fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/1ac021dc8c5b14017160b3f19a1b4d977b41eee0.pdf",
    },
    {
      _key: "ev_3",
      title: "Decennial Batch Reunion (2014–2017 Cohort)",
      category: "Batch Reunions & Milestone Celebrations",
      status: "Upcoming",
      academicYear: "2026–2027",
      date: "14 November 2026",
      time: "11:00 AM – 2:00 PM",
      venue: "Conference Hall, St. Ann's Campus",
      description: "Dedicated 10-year graduation milestone celebration for the 2014–2017 batch with campus walk, memory sharing, and special department interactions.",
      redirectUrl: "https://forms.gle/7QMzJvrAsYVT3YZd7",
      buttonText: "Register",
      fileUrl: "",
    },
    {
      _key: "ev_4",
      title: "Silver Jubilee Reunion (1998–2001 Batch)",
      category: "Batch Reunions & Milestone Celebrations",
      status: "Past",
      academicYear: "2023–2024",
      date: "16 December 2023",
      time: "10:30 AM – 3:30 PM",
      venue: "Golden Jubilee Hall",
      description: "25-year silver jubilee reunion commemorating the 1998–2001 graduation batch with departmental felicitation and tree planting ceremony.",
      redirectUrl: "",
      buttonText: "View Report",
      fileUrl: "/documents/alumni/Alumni_Silver_Jubilee_Report.pdf",
    },
    {
      _key: "ev_5",
      title: "Departmental Guest Lecture & Industry Trends Forum",
      category: "Departmental Alumni Interaction Sessions",
      status: "Upcoming",
      academicYear: "2026–2027",
      date: "08 August 2026",
      time: "02:00 PM – 04:00 PM",
      venue: "AV Seminar Hall",
      description: "Interactive session by alumni leaders on emerging fintech landscape, career competencies, and soft skill readiness.",
      redirectUrl: "https://forms.gle/7QMzJvrAsYVT3YZd7",
      buttonText: "Register",
      fileUrl: "",
    },
    {
      _key: "ev_6",
      title: "Alumni Mentorship Drive – Campus to Corporate Readiness",
      category: "Alumni Mentorship & Career Guidance Drives",
      status: "Current",
      academicYear: "2026–2027",
      date: "Ongoing Throughout Semester",
      time: "Flexible Schedules",
      venue: "Career Guidance Cell & Google Meet",
      description: "One-on-one mentorship pairings matching graduating seniors with industry-experienced alumni for mock interviews, resume reviews, and career counseling.",
      redirectUrl: "https://forms.gle/7QMzJvrAsYVT3YZd7",
      fileUrl: "",
    },
  ],
  galleryCategories: [
    { _key: "gal_1", title: "Alumni Meets & Reunions", description: "Memorable glimpses of annual meets and reunion gatherings.", count: "Gallery Active" },
    { _key: "gal_2", title: "Alumni Mentoring & Guest Talks", description: "Interactive lectures, workshops, and student mentorship sessions.", count: "Gallery Active" },
    { _key: "gal_3", title: "Contributions & Recognitions", description: "Moments of philanthropic contributions and alumni awards.", count: "Gallery Active" },
    { _key: "gal_4", title: "Departmental Alumni Events", description: "Department-wise student-alumni collaborative activities.", count: "Gallery Active" },
  ],
  videos: [
    {
      _key: "vid_1",
      title: "Alumni Annual Meet – Message from Distinguished Alumna",
      category: "Alumni Messages",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      videoFileUrl: "",
      speakerName: "Mrs. Sowjanya Bindu Katari",
      designation: "Advocate, High Court of AP",
      programmeBatch: "B.Com (2004–2007)",
      description: "Inspiring alumni address sharing experiences from student days to legal practice.",
    },
    {
      _key: "vid_2",
      title: "Campus to Corporate: Journey & Success Reflections",
      category: "Success Stories",
      videoType: "youtube",
      youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      videoFileUrl: "",
      speakerName: "Ms. I. Rani",
      designation: "Founder, SkillEdge Solutions",
      programmeBatch: "MBA (2012–2014)",
      description: "Entrepreneurial journey and advice for final year students on confidence and career readiness.",
    },
  ],
  contactInfo: {
    associationName: "St. Ann's College for Women Alumni Association",
    institution: "St. Ann's College for Women",
    address: "Gorantla, Guntur – 522 034, Andhra Pradesh, India",
    phone: "0863-2236470",
    mobile: "+91 7382104655 / +91 8500656134",
    email: "alumni@stannscollege.com",
    officeHours: "Monday to Saturday: 9:00 AM – 5:00 PM",
    contactPerson: "Alumni Relations & Placement Desk",
  }
};

export async function getAlumniData() {
  try {
    const query = `*[_type == "alumniPage" && !(_id in path("drafts.**"))][0] {
      _id,
      title,
      lastUpdated,
      registrationFormUrl,
      feedbackFormUrl,
      googleFormUrl,
      registrationDetails,
      committeeMembers[] {
        _key,
        sNo,
        name,
        designation,
        role
      },
      committeeReports[] {
        _key,
        year,
        title,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      associationOfficeBearers[] {
        _key,
        sNo,
        name,
        designation,
        occupation
      },
      statutoryDocuments[] {
        _key,
        sNo,
        documentTitle,
        description,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      contributionsRegister[] {
        _key,
        sNo,
        date,
        alumniName,
        programmeBatch,
        activity,
        natureOfSupport,
        beneficiaries,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      prideAlumni[] {
        _key,
        name,
        programmeBatch,
        designation,
        organization,
        achievement,
        featured,
        "photoUrl": coalesce(photo.asset->url, photoUrl),
        redirectUrl
      },
      testimonials[] {
        _key,
        title,
        quote,
        alumnaName,
        programmeBatch
      },
      events[] {
        _key,
        title,
        category,
        status,
        academicYear,
        date,
        time,
        venue,
        description,
        buttonText,
        redirectUrl,
        "fileUrl": coalesce(file.asset->url, fileUrl)
      },
      galleryCategories[] {
        _key,
        title,
        description,
        count
      },
      videos[] {
        _key,
        title,
        category,
        videoType,
        youtubeUrl,
        "videoFileUrl": coalesce(videoFile.asset->url, videoFileUrl),
        speakerName,
        designation,
        programmeBatch,
        description,
        date
      },
      contactInfo
    }`;

    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    if (data) {
      return {
        ...DEFAULT_ALUMNI_DATA,
        ...data,
        _isLiveSanity: true,
        registrationFormUrl: data.registrationFormUrl ?? DEFAULT_ALUMNI_DATA.registrationFormUrl,
        feedbackFormUrl: data.feedbackFormUrl ?? DEFAULT_ALUMNI_DATA.feedbackFormUrl,
        googleFormUrl: data.googleFormUrl ?? DEFAULT_ALUMNI_DATA.googleFormUrl,
        registrationDetails: {
          ...DEFAULT_ALUMNI_DATA.registrationDetails,
          ...(data.registrationDetails || {}),
        },
        contactInfo: {
          ...DEFAULT_ALUMNI_DATA.contactInfo,
          ...(data.contactInfo || {}),
        },
        committeeMembers: Array.isArray(data.committeeMembers) ? data.committeeMembers : [],
        committeeReports: Array.isArray(data.committeeReports) ? data.committeeReports : [],
        associationOfficeBearers: Array.isArray(data.associationOfficeBearers) ? data.associationOfficeBearers : [],
        statutoryDocuments: Array.isArray(data.statutoryDocuments) ? data.statutoryDocuments : [],
        contributionsRegister: Array.isArray(data.contributionsRegister) ? data.contributionsRegister : [],
        prideAlumni: Array.isArray(data.prideAlumni) ? data.prideAlumni : [],
        testimonials: Array.isArray(data.testimonials) ? data.testimonials : [],
        events: Array.isArray(data.events) ? data.events : [],
        galleryCategories: Array.isArray(data.galleryCategories) ? data.galleryCategories : [],
        videos: Array.isArray(data.videos) ? data.videos : [],
      };
    }
    return { ...DEFAULT_ALUMNI_DATA, _isLiveSanity: false };
  } catch (err) {
    console.error("Sanity fetch error (getAlumniData):", err);
    return { ...DEFAULT_ALUMNI_DATA, _isLiveSanity: false };
  }
}

// ============================================================================
// RESEARCH & INNOVATION DATA MODEL & SANITY SYNC
// ============================================================================

export const DEFAULT_RESEARCH_DATA = {
  aboutOverview: "At St. Ann’s College for Women, Gorantla, Guntur, research and innovation foster academic excellence, creativity, critical thinking and societal impact. The College encourages faculty and students to engage in research, innovative projects, interdisciplinary collaboration, publications and knowledge sharing.\n\nThrough a supportive research ecosystem, St. Ann’s promotes ethical research, emerging technologies, practical solutions and community-oriented initiatives, nurturing women researchers and innovators prepared to contribute to a knowledge-driven and Viksit Bharat.\n\nResearch inspires discovery. Innovation transforms ideas into impact.",
  
  researchPolicy: {
    title: "1. Research Promotion, Ethics & Funding Policy",
    tagline: "Research with Integrity • Innovation with Purpose • Knowledge for Society",
    description: "At St. Ann’s College for Women, Gorantla, Guntur, research is promoted as a key component of academic excellence, innovation, and societal development. The College encourages faculty and students to undertake meaningful, multidisciplinary, and socially relevant research.\n\nThe policy provides a framework for research promotion, ethical conduct, plagiarism prevention, intellectual property, funding, publications, and collaborations, ensuring integrity, transparency, accountability, and originality in all research activities.\n\nThe College is committed to fostering a responsible research culture that supports innovation, higher studies, women’s empowerment, and community development.",
    policyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/47ef9d4fc0ae676a22d5b62cdb6391e060031a55.pdf",
    redirectUrl: ""
  },

  rdc: {
    title: "2. Research & Development Cell (RDC)",
    description: "The Research & Development Cell (RDC) of St. Ann’s College for Women, Gorantla, Guntur promotes a vibrant culture of research, innovation, consultancy, collaboration, and academic excellence in alignment with UGC guidelines, NEP-2020, and institutional quality initiatives.\n\nThe RDC facilitates and monitors research activities, encourages ethical research practices, supports publications and funded projects, and provides opportunities for faculty and students to engage in innovative, interdisciplinary, and socially relevant research.",
    vision: "To foster a dynamic research ecosystem that promotes innovation, knowledge creation, academic excellence, and societal transformation.",
    mission: [
      "Nurture research aptitude among faculty and students.",
      "Promote innovative and socially relevant research.",
      "Strengthen research collaborations and consultancy.",
      "Uphold research integrity and ethical standards."
    ],
    objectives: [
      "Promote quality research and publications.",
      "Encourage funded projects, patents, and consultancy.",
      "Facilitate interdisciplinary and collaborative research.",
      "Organize research methodology, IPR, and publication ethics programmes.",
      "Support research proposal preparation and funding opportunities.",
      "Promote student research, innovation, and project-based learning.",
      "Develop linkages with universities, industries, NGOs, and research organizations.",
      "Maintain institutional records of research, publications, projects, patents, and collaborations."
    ],
    initiatives: [
      "Research Methodology & FDP Programmes",
      "Publication and Research Guidance",
      "Research Ethics, Plagiarism & IPR Awareness",
      "Seed Funding & Research Incentives",
      "Patent and Innovation Support",
      "Funded Project & Consultancy Guidance",
      "Student Research & Project Activities",
      "Interdisciplinary and Collaborative Research",
      "Academic and Industry Collaborations",
      "Research Grant and Fellowship Awareness"
    ],
    commitment: "St. Ann’s College for Women is committed to building a responsible, innovative, and collaborative research ecosystem that contributes to academic excellence, women’s empowerment, community development, and sustainable societal progress.\n\nResearch • Innovation • Integrity • Impact",
    rdcPolicyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/47ef9d4fc0ae676a22d5b62cdb6391e060031a55.pdf",
    activityReports: [
      { _key: "rdc_ar_1", year: "2025–2026", title: "RDC Activity Report 2025–2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/05360c415ce23dc18417e9d38b4fff595e4935e4.pdf" },
      { _key: "rdc_ar_2", year: "2024–2025", title: "RDC Activity Report 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/260fdfa1f1a98321dcdc1a0d9eca9847e1b11baf.pdf" }
    ]
  },

  infrastructure: {
    description: "St. Ann’s College for Women, Gorantla, Guntur provides a supportive academic environment for research, innovation, experimentation and knowledge development. The institution utilizes its departmental laboratories, library resources, digital facilities and ICT infrastructure to facilitate faculty and student research activities.",
    facilities: [
      { _key: "inf_1", title: "Research Laboratories", description: "The College has departmental laboratories that support practical learning, experimentation, project work and research-oriented academic activities across Science, Computer Science and other disciplines." },
      { _key: "inf_2", title: "Laboratory Facilities & Equipment", description: "The laboratories are equipped with essential instruments, equipment and learning resources required for practical training, student projects, demonstrations and faculty research activities." },
      { _key: "inf_3", title: "Departmental Research Facilities", description: "Academic departments provide discipline-specific facilities that encourage faculty research, student projects, interdisciplinary learning and innovative academic practices." },
      { _key: "inf_4", title: "Library & E-Resources", description: "The College Library provides access to a wide range of books, journals, reference materials and digital learning resources that support teaching, learning and research." },
      { _key: "inf_5", title: "DELNET / Digital Resources", description: "The institution provides access to DELNET and digital resources, enabling students and faculty to explore scholarly literature, bibliographic databases, e-resources and academic information beyond the physical library collection." },
      { _key: "inf_6", title: "ICT & Computational Facilities", description: "ICT-enabled classrooms, computer facilities, internet connectivity and relevant software applications support data analysis, digital research, project development, online learning and academic collaboration." }
    ]
  },

  scholarlyContributions: {
    description: "St. Ann’s College for Women, Gorantla, Guntur promotes quality research and scholarly contributions by faculty members and students. The institution encourages publication of research findings in peer-reviewed, UGC-recognized, Scopus/Web of Science indexed, and other reputed journals, subject to applicable norms.",
    publications: [
      { _key: "pub_1", year: "2026–2027", facultyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", studentFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
      { _key: "pub_2", year: "2025–2026", facultyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/ab6fc4830024fbc3c28bd725bf58e1109a8ee9e2.pdf", studentFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
      { _key: "pub_3", year: "2024–2025", facultyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/ac93be5b84063739dad4b37e186259dc0831aa6e.pdf", studentFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" }
    ],
    paperPresentations: [
      { _key: "pres_1", year: "2025–2026", facultyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/c3409fbb950b05d67de7d6290a7785cd420996a4.pdf", studentFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
      { _key: "pres_2", year: "2024–2025", facultyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/2bb48c0247726bb2f00533d07eeca5c20d54c6a4.pdf", studentFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" }
    ],
    booksAndChapters: [
      { _key: "book_1", year: "2026–2027", title: "Faculty Journals, Books & Book Chapters 2026–2027", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
      { _key: "book_2", year: "2025–2026", title: "Faculty Journals, Books & Book Chapters 2025–2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/b8d9afca66994762addf821e1594c6cddf35a004.pdf" },
      { _key: "book_3", year: "2024–2025", title: "Faculty Journals, Books & Book Chapters 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/01b17936b9b91536301b9833f2327339a1c8b960.pdf" }
    ]
  },

  patentsAndInnovations: {
    description: "St. Ann’s College for Women, Gorantla, Guntur promotes innovation, creativity, entrepreneurship, and problem-solving among faculty and students. The institution provides opportunities to develop innovative ideas, projects, prototypes, start-up concepts, and intellectual property.",
    initiatives: [
      "Innovation and Idea Presentation Programmes",
      "Student Project Exhibitions and Project Expos",
      "Entrepreneurship & Start-up Awareness Programmes",
      "Patent & IPR Awareness Programmes",
      "Innovation and Prototype Development Activities",
      "Incubation and Entrepreneurship Support"
    ],
    activitiesMatrix: [
      { _key: "act_1", year: "2026–2027", innovationFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", startupFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", patentIprFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
      { _key: "act_2", year: "2025–2026", innovationFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/d8b8d246c6cbbcef9d7e8baead90a43f95e03185.pdf", startupFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", patentIprFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" },
      { _key: "act_3", year: "2024–2025", innovationFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/d1e88c218612e08e16e1e98b8c34c35e654859b1.pdf", startupFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf", patentIprFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf" }
    ]
  },

  iprCell: {
    title: "6. Intellectual Property Rights (IPR) Cell",
    constitutedDate: "1 September 2022",
    description: "The Intellectual Property Rights (IPR) Cell of St. Ann’s College for Women, Gorantla, Guntur, was constituted on 1 September 2022 to create awareness and promote the effective protection of intellectual property among faculty and students. The Cell encourages innovation, creativity, research ethics, academic integrity, and responsible use of intellectual property.\n\nThe IPR Cell provides awareness and guidance on patents, copyrights, trademarks, designs, plagiarism prevention, and related IPR procedures. It also supports research-oriented and innovation-driven academic activities in collaboration with departments and the IQAC.",
    objectives: [
      "Create awareness of Intellectual Property Rights among faculty and students.",
      "Promote innovation, creativity, and ethical research practices.",
      "Create awareness of patents, copyrights, trademarks, and designs.",
      "Guide faculty and students on IPR protection and filing procedures.",
      "Promote academic integrity and prevention of plagiarism.",
      "Encourage documentation and protection of innovative academic work."
    ],
    majorActivities: [
      "IPR awareness programmes, workshops, and seminars.",
      "Expert lectures and FDPs on patents, copyrights, and research ethics.",
      "Awareness programmes on plagiarism and academic integrity.",
      "Guidance on patent and copyright filing procedures.",
      "Innovation, creativity, quiz, and poster-presentation activities.",
      "Student project exhibitions and idea-presentation sessions.",
      "Collaboration with IQAC, departments, experts, and academic institutions.",
      "Maintenance of records and reports of IPR-related activities."
    ],
    expectedOutcomes: [
      "Enhanced awareness of IPR and research ethics.",
      "Greater protection of innovative and creative work.",
      "Promotion of academic integrity and research culture.",
      "Increased student participation in innovation and entrepreneurship.",
      "Strengthening of institutional research and innovation practices."
    ],
    activityReports: [
      { _key: "ipr_ar_1", year: "2025–2026", title: "IPR Cell Activity Report 2025–2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/958a3e9dfafd9406e053ed11007e9954ee345bc3.pdf" },
      { _key: "ipr_ar_2", year: "2024–2025", title: "IPR Cell Activity Report 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/2c2491108f3df48141092cbd9b3b62d6b61ea879.pdf" }
    ],
    policyDescription: "The institution recognizes Intellectual Property as an important component of academic, research, and innovation development. The IPR Cell facilitates awareness, documentation, protection, and ethical use of intellectual property generated through academic and research activities. Faculty and students are encouraged to protect their original work while maintaining confidentiality and adhering to institutional and ethical standards.",
    policyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/ef26b9aaf3e89626f67c92077031caf481d96a01.pdf"
  },

  entrepreneurshipCentre: {
    title: "7. Entrepreneurship Development / Innovation & Start-Up Centre",
    description: "St. Ann’s College for Women, Gorantla, Guntur promotes entrepreneurship, innovation, creativity, leadership, and self-employment among students. The Entrepreneurship Development / Innovation & Start-Up Centre facilitates entrepreneurial learning, skill development, industry interaction, and awareness of start-up opportunities, contributing to employability and women empowerment.",
    vision: "To nurture an entrepreneurial and innovation-oriented environment that empowers women students with creativity, leadership, business skills, and self-employment capabilities.",
    objectives: [
      "Promote entrepreneurial and innovative thinking among students.",
      "Create awareness of start-ups, entrepreneurship, and government support schemes.",
      "Develop leadership, communication, financial literacy, and business management skills.",
      "Encourage innovative ideas, projects, prototypes, and business plans.",
      "Facilitate interaction with entrepreneurs, industry experts, and professionals.",
      "Promote women entrepreneurship and economic empowerment.",
      "Strengthen employability through skill-based and industry-oriented learning."
    ],
    majorActivities: [
      "Entrepreneurship Awareness Programmes",
      "Workshops, seminars, and training programmes",
      "Business idea and business-plan competitions",
      "Skill development and employability programmes",
      "Financial literacy and entrepreneurship awareness",
      "Interaction with entrepreneurs and industry experts",
      "Innovation exhibitions and entrepreneurial activities",
      "Awareness programmes on government schemes and funding opportunities",
      "Add-on and certificate programmes related to entrepreneurship"
    ],
    industryEngagement: "The Centre encourages collaboration with industries, entrepreneurs, professional bodies, and community organizations to provide practical exposure, internships, training, mentoring, and entrepreneurial learning opportunities.",
    womenEntrepreneurship: "As a women’s institution, St. Ann’s encourages students to explore self-employment, entrepreneurship, leadership, financial independence, and innovative career pathways through skill development and entrepreneurship awareness initiatives.",
    expectedOutcomes: [
      "Entrepreneurial mindset and innovative thinking",
      "Leadership and managerial competencies",
      "Creativity and problem-solving skills",
      "Start-up and self-employment awareness",
      "Employability and professional skills",
      "Confidence and economic empowerment among women students"
    ],
    activityReports: [
      { _key: "ed_ar_1", year: "2025–2026", title: "Entrepreneurship Cell Activity Report 2025–2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/7f4aa6249d97b9c107908f56a8e3db9401932264.pdf" },
      { _key: "ed_ar_2", year: "2024–2025", title: "ED Cell Activity Report 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/9cf1bf7522e068492b8f48628fe5de178af1cb3e.pdf" }
    ],
    policyDescription: "The Entrepreneurship Development / Innovation & Start-Up Policy of St. Ann’s College for Women, Gorantla, Guntur provides a framework for promoting entrepreneurship, innovation, creativity, and self-employment among students and faculty. The policy encourages entrepreneurial learning, skill development, mentoring, industry interaction, innovative idea development, and start-up awareness. It aims to create a supportive ecosystem that strengthens employability, innovation, leadership, and women entrepreneurship, in alignment with institutional quality enhancement practices.",
    policyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/87d7c5700286752a39e619a01534f9f3ecbcec75.pdf"
  },

  iicCell: {
    title: "8. Institution Innovation Council (IIC) / Institution–Industry Cell",
    description: "The Institution Innovation Council (IIC) / Institution–Industry Cell of St. Ann’s College for Women, Gorantla, Guntur promotes innovation, entrepreneurship, creativity, skill development, and industry-oriented learning among students and faculty. The Cell facilitates industry interaction, expert engagement, innovative projects, start-up awareness, incubation support, and academic–industry collaboration in association with the IQAC and academic departments.",
    objectives: [
      "Promote innovation, creativity, and entrepreneurship",
      "Develop problem-solving and design-thinking skills",
      "Encourage innovative projects and prototypes",
      "Strengthen industry–academia interaction",
      "Promote start-up and incubation awareness",
      "Facilitate research, consultancy, and skill development",
      "Enhance employability and industry readiness"
    ],
    keyActivities: [
      "Innovation and entrepreneurship programmes",
      "Workshops, seminars, FDPs, and expert lectures",
      "Hackathons, idea competitions, and project exhibitions",
      "Industry interaction and industrial visits",
      "Start-up and incubation awareness programmes",
      "Skill development and employability training",
      "Industry-oriented projects and collaborations",
      "MoUs and collaborative initiatives"
    ],
    expectedOutcomes: "The Cell aims to foster an innovative and entrepreneurial mindset, enhance students' creativity, leadership, problem-solving and professional skills, and strengthen industry–academia collaboration and employability.",
    micLink: "https://share.google/0NlFUFGweTwIqrDRa",
    activityReports: [
      { _key: "iic_ar_1", year: "2025–2026", title: "IIC Annual Activity Report 2025–2026", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/82604c42b9cabc945bff027851dd76037c83b92d.pdf" },
      { _key: "iic_ar_2", year: "2024–2025", title: "IIC Annual Activity Report 2024–2025", fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/c02a19505e8db933ceba4c0f4eb5a69513dbd0ca.pdf" }
    ],
    policyDescription: "The Institution has formulated an Institution Innovation Council (IIC) Policy to foster a culture of innovation, entrepreneurship, research, creativity, and industry collaboration. The policy provides a framework for promoting innovative ideas, mentoring, prototype development, start-up awareness, industry interaction, incubation activities, and student participation in innovation-oriented programmes.",
    policyFileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/d8b5667068ced17b581ab10c1886d5b848473884.pdf"
  }
};

export async function getResearchData() {
  try {
    const query = `*[_type == "research-singleton" && !(_id in path("drafts.**"))][0] {
      _id,
      aboutOverview,
      researchPolicy {
        title,
        tagline,
        description,
        redirectUrl,
        "policyFileUrl": coalesce(policyFile.asset->url, policyFileUrl)
      },
      rdc {
        title,
        description,
        vision,
        mission,
        objectives,
        initiatives,
        commitment,
        "rdcPolicyFileUrl": coalesce(rdcPolicyFile.asset->url, rdcPolicyFileUrl),
        activityReports[] {
          _key,
          year,
          title,
          redirectUrl,
          "fileUrl": coalesce(file.asset->url, fileUrl)
        }
      },
      infrastructure {
        description,
        facilities[] {
          _key,
          title,
          description
        }
      },
      scholarlyContributions {
        description,
        publications[] {
          _key,
          year,
          redirectUrl,
          "facultyFileUrl": coalesce(facultyFile.asset->url, facultyFileUrl),
          "studentFileUrl": coalesce(studentFile.asset->url, studentFileUrl)
        },
        paperPresentations[] {
          _key,
          year,
          redirectUrl,
          "facultyFileUrl": coalesce(facultyFile.asset->url, facultyFileUrl),
          "studentFileUrl": coalesce(studentFile.asset->url, studentFileUrl)
        },
        booksAndChapters[] {
          _key,
          year,
          title,
          redirectUrl,
          "fileUrl": coalesce(file.asset->url, fileUrl)
        }
      },
      patentsAndInnovations {
        description,
        initiatives,
        activitiesMatrix[] {
          _key,
          year,
          "innovationFileUrl": coalesce(innovationFile.asset->url, innovationFileUrl),
          "startupFileUrl": coalesce(startupFile.asset->url, startupFileUrl),
          "patentIprFileUrl": coalesce(patentIprFile.asset->url, patentIprFileUrl)
        }
      },
      iprCell {
        title,
        constitutedDate,
        description,
        objectives,
        majorActivities,
        expectedOutcomes,
        policyDescription,
        "policyFileUrl": coalesce(policyFile.asset->url, policyFileUrl),
        activityReports[] {
          _key,
          year,
          title,
          redirectUrl,
          "fileUrl": coalesce(file.asset->url, fileUrl)
        }
      },
      entrepreneurshipCentre {
        title,
        description,
        vision,
        objectives,
        majorActivities,
        industryEngagement,
        womenEntrepreneurship,
        expectedOutcomes,
        policyDescription,
        "policyFileUrl": coalesce(policyFile.asset->url, policyFileUrl),
        activityReports[] {
          _key,
          year,
          title,
          redirectUrl,
          "fileUrl": coalesce(file.asset->url, fileUrl)
        }
      },
      iicCell {
        title,
        description,
        objectives,
        keyActivities,
        expectedOutcomes,
        micLink,
        policyDescription,
        "policyFileUrl": coalesce(policyFile.asset->url, policyFileUrl),
        activityReports[] {
          _key,
          year,
          title,
          redirectUrl,
          "fileUrl": coalesce(file.asset->url, fileUrl)
        }
      }
    }`;

    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    if (data) {
      return {
        ...DEFAULT_RESEARCH_DATA,
        ...data,
        _isLiveSanity: true,
        researchPolicy: {
          ...DEFAULT_RESEARCH_DATA.researchPolicy,
          ...(data.researchPolicy || {})
        },
        rdc: {
          ...DEFAULT_RESEARCH_DATA.rdc,
          ...(data.rdc || {}),
          activityReports: Array.isArray(data.rdc?.activityReports) ? data.rdc.activityReports : []
        },
        infrastructure: {
          ...DEFAULT_RESEARCH_DATA.infrastructure,
          ...(data.infrastructure || {}),
          facilities: Array.isArray(data.infrastructure?.facilities) ? data.infrastructure.facilities : []
        },
        scholarlyContributions: {
          ...DEFAULT_RESEARCH_DATA.scholarlyContributions,
          ...(data.scholarlyContributions || {}),
          publications: Array.isArray(data.scholarlyContributions?.publications) ? data.scholarlyContributions.publications : [],
          paperPresentations: Array.isArray(data.scholarlyContributions?.paperPresentations) ? data.scholarlyContributions.paperPresentations : [],
          booksAndChapters: Array.isArray(data.scholarlyContributions?.booksAndChapters) ? data.scholarlyContributions.booksAndChapters : []
        },
        patentsAndInnovations: {
          ...DEFAULT_RESEARCH_DATA.patentsAndInnovations,
          ...(data.patentsAndInnovations || {}),
          activitiesMatrix: Array.isArray(data.patentsAndInnovations?.activitiesMatrix) ? data.patentsAndInnovations.activitiesMatrix : []
        },
        iprCell: {
          ...DEFAULT_RESEARCH_DATA.iprCell,
          ...(data.iprCell || {}),
          activityReports: Array.isArray(data.iprCell?.activityReports) ? data.iprCell.activityReports : []
        },
        entrepreneurshipCentre: {
          ...DEFAULT_RESEARCH_DATA.entrepreneurshipCentre,
          ...(data.entrepreneurshipCentre || {}),
          activityReports: Array.isArray(data.entrepreneurshipCentre?.activityReports) ? data.entrepreneurshipCentre.activityReports : []
        },
        iicCell: {
          ...DEFAULT_RESEARCH_DATA.iicCell,
          ...(data.iicCell || {}),
          activityReports: Array.isArray(data.iicCell?.activityReports) ? data.iicCell.activityReports : []
        }
      };
    }
    return { ...DEFAULT_RESEARCH_DATA, _isLiveSanity: false };
  } catch (err) {
    console.error("Sanity fetch error (getResearchData):", err);
    return { ...DEFAULT_RESEARCH_DATA, _isLiveSanity: false };
  }
}

export async function getPlacementsSingletonData() {
  try {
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
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    if (data && data._id) {
      return data;
    }
    return null;
  } catch (err) {
    console.error("Sanity fetch error (getPlacementsSingletonData):", err);
    return null;
  }
}

export async function getStudentSupportPortalData() {
  try {
    const query = `*[_type == "studentSupportPortal" && !(_id in path("drafts.**"))][0]`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    if (data && data.portalData) {
      return data.portalData;
    }
    return null;
  } catch (err) {
    console.error("Sanity fetch error (getStudentSupportPortalData):", err);
    return null;
  }
}

export async function getAdmissionsPortalData() {
  try {
    const query = `*[_type == "admissionsPortal" && !(_id in path("drafts.**"))][0]`;
    const prosQuery = `*[_type == "collegeProspectus" && !(_id in path("drafts.**"))] | order(isCurrent desc, displayOrder asc) {
      _id,
      title,
      academicYear,
      description,
      isCurrent,
      "fileUrl": coalesce(file.asset->url, ""),
      "assetId": file.asset._ref
    }`;
    const [data, prosList] = await Promise.all([
      sanityClient.fetch(query, {}, { useCdn: false }),
      sanityClient.fetch(prosQuery, {}, { useCdn: false }),
    ]);
    if (data && data.portalData) {
      const activePros = Array.isArray(prosList) && prosList.length > 0 ? prosList[0] : null;
      return {
        ...data.portalData,
        documents: {
          ...(data.portalData.documents || {}),
          prospectusCount: Array.isArray(prosList) ? prosList.length : 0,
          prospectusPdf: activePros ? activePros.fileUrl : "",
          prospectusDocId: activePros?._id || "",
          prospectusAssetId: activePros?.assetId || "",
          prospectusTitle: activePros?.title || "",
          prospectusYear: activePros?.academicYear || "",
          prospectusDescription: activePros?.description || "",
        },
      };
    }
    return null;
  } catch (err) {
    console.error("Sanity fetch error (getAdmissionsPortalData):", err);
    return null;
  }
}




export async function getAcademicsPortalData() {
  try {
    const query = `*[_type == "academicsPortal" && !(_id in path("drafts.**"))][0]`;
    const data = await sanityClient.fetch(query, {}, { useCdn: false });
    if (data && data.portalData) {
      return data.portalData;
    }
    return null;
  } catch (err) {
    console.error("Sanity fetch error (getAcademicsPortalData):", err);
    return null;
  }
}
