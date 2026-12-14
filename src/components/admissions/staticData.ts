export interface ProgrammeIntake {
  sNo: number;
  name: string;
  sanctionedIntake: number;
  convenerQuota: number;
  managementQuota: number;
  ewsQuota: number;
  aboutDocumentUrl?: string;
  brochureUrl?: string;
}

export interface EligibilityItem {
  sNo: number;
  programme: string;
  eligibilityCriteria: string;
  streamBadge?: string;
  preferredStream?: string;
}

export interface AdmissionYearlyRecord {
  year: string;
  affiliationDocUrl: string;
  affiliationDocTitle: string;
  sanctionedIntakeDocUrl: string;
  sanctionedIntakeDocTitle: string;
  admittedStudentsDocUrl: string;
  admittedStudentsDocTitle: string;
  categoryAdmissionsDocUrl: string;
  categoryAdmissionsDocTitle: string;
}

// ==========================================
// A. Programmes Offered - UG & PG Data
// ==========================================

export const UG_PROGRAMMES_INTAKE: ProgrammeIntake[] = [
  {
    sNo: 1,
    name: "B.Com. Honours-General",
    sanctionedIntake: 20,
    convenerQuota: 14,
    managementQuota: 6,
    ewsQuota: 2,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 2,
    name: "B.Com. Honours-Computer Applications",
    sanctionedIntake: 105,
    convenerQuota: 74,
    managementQuota: 31,
    ewsQuota: 11,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 3,
    name: "BCA Honours-Computer Applications",
    sanctionedIntake: 60,
    convenerQuota: 42,
    managementQuota: 18,
    ewsQuota: 6,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 4,
    name: "B.Sc. Honours -Computer Science",
    sanctionedIntake: 35,
    convenerQuota: 25,
    managementQuota: 10,
    ewsQuota: 4,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 5,
    name: "B.Sc. Honours -Artificial Intelligence",
    sanctionedIntake: 60,
    convenerQuota: 42,
    managementQuota: 18,
    ewsQuota: 6,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 6,
    name: "B.Sc. Honours -Mathematics",
    sanctionedIntake: 25,
    convenerQuota: 18,
    managementQuota: 7,
    ewsQuota: 3,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 7,
    name: "B.Sc. Honours -Physics",
    sanctionedIntake: 25,
    convenerQuota: 18,
    managementQuota: 7,
    ewsQuota: 3,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 8,
    name: "B.Sc. Honours -Statistics",
    sanctionedIntake: 25,
    convenerQuota: 18,
    managementQuota: 7,
    ewsQuota: 3,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 9,
    name: "B.Sc. Honours-Biotechnology",
    sanctionedIntake: 25,
    convenerQuota: 18,
    managementQuota: 7,
    ewsQuota: 3,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 10,
    name: "B.Sc. Honours -Microbiology",
    sanctionedIntake: 25,
    convenerQuota: 18,
    managementQuota: 7,
    ewsQuota: 3,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 11,
    name: "B.Sc. Honours-Chemistry",
    sanctionedIntake: 20,
    convenerQuota: 14,
    managementQuota: 6,
    ewsQuota: 2,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
];

export const PG_PROGRAMMES_INTAKE: ProgrammeIntake[] = [
  {
    sNo: 1,
    name: "MCA – Master of Computer Applications",
    sanctionedIntake: 60,
    convenerQuota: 42,
    managementQuota: 18,
    ewsQuota: 6,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/85c4d38eb8308204389e96dee60942b1b5f412ca.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
  {
    sNo: 2,
    name: "MBA – Master of Business Administration",
    sanctionedIntake: 60,
    convenerQuota: 42,
    managementQuota: 18,
    ewsQuota: 6,
    aboutDocumentUrl: "https://cdn.sanity.io/files/fhjwqub5/production/85c4d38eb8308204389e96dee60942b1b5f412ca.pdf",
    brochureUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  },
];

// ==========================================
// B. Eligibility Criteria - UG & PG Data
// ==========================================

export const UG_ELIGIBILITY_CRITERIA: EligibilityItem[] = [
  {
    sNo: 1,
    programme: "B.Com. Honours – General/Computer Applications",
    eligibilityCriteria:
      "Candidates who have passed Intermediate (10+2) or equivalent examination from CEC, MEC, MPC, BiPC or Vocational streams are eligible. A Commerce background is preferred but not mandatory.",
    streamBadge: "CEC / MEC / MPC / BiPC / Vocational",
    preferredStream: "Commerce background is preferred but not mandatory",
  },
  {
    sNo: 2,
    programme: "BCA Honours – Computer Applications",
    eligibilityCriteria:
      "Candidates who have passed Intermediate (10+2) or equivalent examination from MPC, MEC, CEC, BiPC or relevant Vocational streams are eligible. MPC (Mathematics) students are preferred.",
    streamBadge: "MPC / MEC / CEC / BiPC / Vocational",
    preferredStream: "MPC (Mathematics) students are preferred",
  },
  {
    sNo: 3,
    programme: "B.Sc. Honours Computer Science",
    eligibilityCriteria:
      "Candidates must have passed Intermediate (10+2) or equivalent examination with Mathematics as a subject. MPC students are eligible and preferred.",
    streamBadge: "10+2 with Mathematics",
    preferredStream: "MPC students are eligible and preferred",
  },
  {
    sNo: 4,
    programme: "B.Sc. Honours Artificial Intelligence",
    eligibilityCriteria:
      "Candidates must have passed Intermediate (10+2) or equivalent examination with Mathematics as a subject. MPC students are eligible and preferred.",
    streamBadge: "10+2 with Mathematics",
    preferredStream: "MPC students are eligible and preferred",
  },
  {
    sNo: 5,
    programme: "B.Sc. Honours Mathematics",
    eligibilityCriteria:
      "Candidates must have passed Intermediate (10+2) or equivalent examination with Mathematics as a subject. Primarily suitable for MPC students.",
    streamBadge: "10+2 with Mathematics",
    preferredStream: "Primarily suitable for MPC students",
  },
  {
    sNo: 6,
    programme: "B.Sc. Honours – Physics",
    eligibilityCriteria:
      "Candidates who have passed Intermediate (10+2) or equivalent examination from MPC or BiPC streams are eligible.",
    streamBadge: "MPC / BiPC",
    preferredStream: "MPC or BiPC streams",
  },
  {
    sNo: 7,
    programme: "B.Sc. Honours – Statistics",
    eligibilityCriteria:
      "Candidates must have passed Intermediate (10+2) or equivalent examination with Mathematics as a subject. Primarily suitable for MPC students.",
    streamBadge: "10+2 with Mathematics",
    preferredStream: "Primarily suitable for MPC students",
  },
  {
    sNo: 8,
    programme: "B.Sc. Honours Microbiology",
    eligibilityCriteria:
      "Candidates who have passed Intermediate (10+2) or equivalent examination with BiPC (Biology, Physics and Chemistry) are eligible for admission.",
    streamBadge: "BiPC (Biology, Physics, Chemistry)",
    preferredStream: "BiPC stream candidates",
  },
  {
    sNo: 9,
    programme: "B.Sc. Honours Biotechnology",
    eligibilityCriteria:
      "Candidates who have passed Intermediate (10+2) or equivalent examination with BiPC (Biology, Physics and Chemistry) are eligible for admission.",
    streamBadge: "BiPC (Biology, Physics, Chemistry)",
    preferredStream: "BiPC stream candidates",
  },
  {
    sNo: 10,
    programme: "B.Sc. Honours Chemistry",
    eligibilityCriteria:
      "Candidates who have passed Intermediate (10+2) or equivalent examination with MPC (Mathematics, Physics and Chemistry) or BiPC (Biology, Physics and Chemistry) are eligible for admission.",
    streamBadge: "MPC / BiPC",
    preferredStream: "MPC or BiPC streams",
  },
];

export const PG_ELIGIBILITY_CRITERIA: EligibilityItem[] = [
  {
    sNo: 1,
    programme: "MCA – Master of Computer Applications",
    eligibilityCriteria:
      "Candidates must have passed a Bachelor’s Degree of minimum three years duration from a recognized university with Mathematics as a subject at Intermediate (10+2) or Degree level, subject to the eligibility conditions prescribed by the affiliating university and competent authorities.",
    streamBadge: "3-Year Degree + Maths at 10+2 / Degree Level",
    preferredStream: "AP ICET Qualified / Recognized Bachelor Degree",
  },
  {
    sNo: 2,
    programme: "MBA – Master of Business Administration",
    eligibilityCriteria:
      "Candidates must have passed a Bachelor’s Degree of minimum three years duration from a recognized university, subject to the eligibility conditions prescribed by the affiliating university and competent authorities.",
    streamBadge: "3-Year Recognized Bachelor Degree",
    preferredStream: "AP ICET Qualified / Recognized Bachelor Degree",
  },
];

// ==========================================
// C. Admission Documents & Forms (from 77)
// ==========================================

export const ADMISSION_DOCUMENTS = {
  ugRequiredDocsPdf: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
  ugApplicationFormPdf: "https://cdn.sanity.io/files/fhjwqub5/production/d146c33059407b796454b2ef1b99fba76d8004f5.pdf",
  pgRequiredDocsPdf: "https://cdn.sanity.io/files/fhjwqub5/production/85c4d38eb8308204389e96dee60942b1b5f412ca.pdf",
  pgApplicationFormPdf: "https://cdn.sanity.io/files/fhjwqub5/production/84302bce8d2710ed28055f753ad1018d19bd8bba.pdf",
  capPortalUrl: "https://cap.apcfss.in/",
  prospectusPdf: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
  pamphlet1: "/images/cbnew2.webp",
  pamphlet2: "/images/cbnew2.webp",
};

// ==========================================
// E. Admission Desk Contacts
// ==========================================

export const ADMISSION_DESK_INFO = {
  phoneNumbers: [
    { label: "Landline Office", number: "0863-2236470", tel: "+918632236470" },
    { label: "Mobile Helpline 1", number: "7382104655", tel: "+917382104655" },
    { label: "Mobile Helpline 2", number: "8500656134", tel: "+918500656134" },
  ],
  emails: [
    { label: "Principal / Office", email: "st_anns_coll@yahoo.co.in" },
    { label: "Admissions Desk", email: "stannscollegegnt@gmail.com" },
  ],
  officeHours: "9:00 AM – 4:30 PM (Monday – Saturday)",
  collegeAddress: "St. Ann’s College for Women, Gorantla, Guntur - 522034, Andhra Pradesh, India",
};

// ==========================================
// F. Admission Information - Table 3 Records
// ==========================================

export const ADMISSION_YEARLY_RECORDS: AdmissionYearlyRecord[] = [
  {
    year: "2026-2027",
    affiliationDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/6e999b4d857b50c00958241db1db5909075246cc.pdf",
    affiliationDocTitle: "ANU Affiliation & Approval Orders (2026-2027)",
    sanctionedIntakeDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    sanctionedIntakeDocTitle: "Sanctioned Intake Orders (2026-2027)",
    admittedStudentsDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    admittedStudentsDocTitle: "List of Admitted Students (2026-2027)",
    categoryAdmissionsDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    categoryAdmissionsDocTitle: "Category-wise Admissions (2026-2027)",
  },
  {
    year: "2025–2026",
    affiliationDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/6e999b4d857b50c00958241db1db5909075246cc.pdf",
    affiliationDocTitle: "ANU Affiliation & Approval Orders (2025–2026)",
    sanctionedIntakeDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    sanctionedIntakeDocTitle: "Sanctioned Intake Orders (2025–2026)",
    admittedStudentsDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    admittedStudentsDocTitle: "List of Admitted Students (2025–2026)",
    categoryAdmissionsDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    categoryAdmissionsDocTitle: "Category-wise Admissions (2025–2026)",
  },
  {
    year: "2024–2025",
    affiliationDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/10eba9e294235eef1d3a3674065fa1ffa85e4ba3.pdf",
    affiliationDocTitle: "ANU Affiliation & Approval Orders (2024–2025)",
    sanctionedIntakeDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    sanctionedIntakeDocTitle: "Sanctioned Intake Orders (2024–2025)",
    admittedStudentsDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    admittedStudentsDocTitle: "List of Admitted Students (2024–2025)",
    categoryAdmissionsDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    categoryAdmissionsDocTitle: "Category-wise Admissions (2024–2025)",
  },
  {
    year: "2023–2024",
    affiliationDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/beb32374b60f160208a9887282015897b4823c1a.pdf",
    affiliationDocTitle: "ANU Affiliation & Approval Orders (2023–2024)",
    sanctionedIntakeDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/40702f02b95f696523a944b7756c88c1b6f0f697.pdf",
    sanctionedIntakeDocTitle: "Sanctioned Intake Orders (2023–2024)",
    admittedStudentsDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    admittedStudentsDocTitle: "List of Admitted Students (2023–2024)",
    categoryAdmissionsDocUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    categoryAdmissionsDocTitle: "Category-wise Admissions (2023–2024)",
  },
];
