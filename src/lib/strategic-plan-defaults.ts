export interface StrategicFeedbackLinks {
  studentFeedbackFormUrl: string;
  facultyFeedbackFormUrl: string;
  parentFeedbackFormUrl: string;
  alumniFeedbackFormUrl: string;
  communityFeedbackFormUrl: string;
  employerFeedbackFormUrl: string;
}

export interface StrategicFrameworkData {
  prioritiesHeading: string;
  academicIndicators: string[];
  researchIndicators: string[];
  societalIndicators: string[];
  excellenceIndicators: string[];
  academicPriorities: string[];
  infraPriorities: string[];
  financialPriorities: string[];
  globalPriorities: string[];
}

export interface VisionFocusAreaLink {
  text: string;
  url: string;
}

export interface VisionFocusArea {
  title: string;
  bullets: string[];
  links: VisionFocusAreaLink[];
}

export interface VisionInitiative {
  title: string;
  desc: string;
}

export interface VisionPortalLink {
  title: string;
  desc: string;
  url: string;
}

export interface Vision2047Data {
  visionBannerText: string;
  visionCommitments: string[];
  focusAreas: VisionFocusArea[];
  signatureInitiatives: VisionInitiative[];
  futureVisions: string[];
  externalResources: {
    viksit: VisionPortalLink[];
    swarna: VisionPortalLink[];
  };
}

export const DEFAULT_FEEDBACK_LINKS: StrategicFeedbackLinks = {
  studentFeedbackFormUrl: "https://forms.gle/n6QfA4roPrqtPWjM8",
  facultyFeedbackFormUrl: "https://www.google.com",
  parentFeedbackFormUrl: "https://www.google.com",
  alumniFeedbackFormUrl: "https://www.google.com",
  communityFeedbackFormUrl: "https://www.google.com",
  employerFeedbackFormUrl: "https://www.google.com",
};

export const DEFAULT_EXECUTIVE_SUMMARY =
  "St. Ann’s College for Women, Guntur, envisions a transformative future rooted in academic excellence, innovation, women empowerment, social responsibility, and nation-building. Guided by the values of the Congregation of the Sisters of St. Ann and aligned with the aspirations of Viksit Bharat @2047 and Swarna Andhra @2047, the institution is committed to nurturing globally competent, ethically grounded, and socially responsible women leaders.";

export const DEFAULT_VISION_BANNER_TEXT =
  "St. Ann’s College for Women, Guntur envisions becoming a center of excellence in women’s higher education by contributing meaningfully to the national vision of Viksit Bharat @2047 and the state vision of Swarna Andhra @2047. The institution is committed to empowering young women through quality education, innovation, leadership, sustainability, and social responsibility.";

export const DEFAULT_FRAMEWORK_DATA: StrategicFrameworkData = {
  prioritiesHeading: "2. Strategic Priorities – 2026–2031",
  academicIndicators: [
    "Consistent university examination pass percentage",
    "Increasing number of university ranks and academic distinctions",
    "Student progression to higher education and professional careers",
    "Integration of multidisciplinary and skill-based courses",
    "Internship participation and industry exposure",
    "Digital learning adoption and ICT-enabled classrooms",
    "Placement opportunities and career readiness initiatives",
    "Student participation in seminars, workshops, hackathons, and competitions",
  ],
  researchIndicators: [
    "Increase in faculty research publications and book chapters",
    "Research collaborations with universities and industries",
    "Student mini-projects and innovation-based learning",
    "Establishment of incubation and entrepreneurship initiatives",
    "Participation in national and international conferences",
    "Promotion of patents, startups, and community-based innovations",
    "Strengthening of research laboratories and digital resources",
  ],
  societalIndicators: [
    "NSS, NCC, and extension activities",
    "Rural outreach and community engagement programmes",
    "Awareness campaigns on health, environment, and digital literacy",
    "Women empowerment and leadership initiatives",
    "Skill development programmes for underserved communities",
    "Environmental sustainability and green campus practices",
    "Community partnerships and social responsibility projects",
  ],
  excellenceIndicators: [
    "NAAC quality enhancement initiatives",
    "Participation in NIRF and national ranking frameworks",
    "Academic and administrative audits",
    "Digital governance and e-administration systems",
    "Faculty development and professional training",
    "Alumni engagement and institutional networking",
    "International collaborations and global exposure programmes",
  ],
  academicPriorities: [
    "Introduction of new interdisciplinary and emerging programmes",
    "Strengthening Outcome-Based Education (OBE)",
    "Expansion of skill development and value-added certification courses",
    "Integration of Artificial Intelligence, Data Analytics, and Digital Technologies",
    "Enhancement of employability and entrepreneurship training",
    "Strengthening internship, industry, and research collaborations",
    "Promotion of innovation-driven and experiential learning",
    "Development of global competencies and communication skills",
  ],
  infraPriorities: [
    "Smart classrooms and advanced ICT-enabled teaching spaces",
    "Modernization of science and computer laboratories",
    "Expansion of digital library and e-learning resources",
    "Green campus and sustainable infrastructure development",
    "Renewable energy and energy conservation initiatives",
    "Improvement of sports, fitness, and wellness facilities",
    "Enhanced safety, accessibility, and student support infrastructure",
    "Establishment of innovation, incubation, and research centers",
  ],
  financialPriorities: [
    "Strengthening resource mobilization strategies",
    "Enhancing funding through research grants and projects",
    "Industry partnerships and CSR collaborations",
    "Infrastructure development through phased investments",
    "Transparent and technology-driven financial management",
    "Alumni contribution and endowment initiatives",
    "Financial sustainability through strategic planning and optimization",
  ],
  globalPriorities: [
    "International academic collaborations and MoUs",
    "Student and faculty exchange programmes",
    "Global certification and online learning opportunities",
    "Cross-cultural learning and international exposure",
    "Participation in global conferences and academic networks",
    "Promotion of international internships and research collaborations",
    "Strengthening English communication and professional skills",
    "Alignment with Sustainable Development Goals (SDGs)",
  ],
};

export const DEFAULT_VISION_2047_DATA: Vision2047Data = {
  visionBannerText: DEFAULT_VISION_BANNER_TEXT,
  visionCommitments: [
    "Empowering women through inclusive, equitable, and quality education",
    "Promoting academic excellence and holistic development",
    "Encouraging innovation, entrepreneurship, and research culture",
    "Enhancing digital literacy and future-ready skills",
    "Supporting environmental sustainability and green practices",
    "Strengthening community engagement and social responsibility",
    "Developing leadership, ethical values, and constitutional awareness",
    "Aligning institutional practices with national education reforms and global standards",
  ],
  focusAreas: [
    {
      title: "Academic Excellence & NEP 2020 Implementation",
      bullets: [
        "Outcome-Based Education (OBE)",
        "Multidisciplinary and skill-based learning",
        "Value-added and certificate programmes",
        "Internship and experiential learning opportunities",
        "Digital learning and ICT-enabled education",
      ],
      links: [
        { text: "National Education Policy (NEP 2020)", url: "https://www.education.gov.in/nep-2020" },
        { text: "UGC – University Grants Commission", url: "https://www.ugc.gov.in" },
      ],
    },
    {
      title: "Women Empowerment & Leadership",
      bullets: [
        "Leadership development programmes",
        "Entrepreneurship and employability training",
        "Health, wellness, and legal awareness initiatives",
        "Career guidance and mentoring support",
        "Women innovation and leadership initiatives",
      ],
      links: [],
    },
    {
      title: "Research, Innovation & Entrepreneurship",
      bullets: [
        "Research and Innovation Cell",
        "Student projects and publications",
        "Startup and incubation awareness programmes",
        "Industry collaborations and skill enhancement",
        "Innovation-driven learning environment",
      ],
      links: [
        { text: "AICTE Innovation Cell", url: "https://mic.gov.in" },
        { text: "NAAC – National Assessment and Accreditation Council", url: "http://www.naac.gov.in" },
      ],
    },
    {
      title: "Digital & Green Campus Initiatives",
      bullets: [
        "Smart classrooms and digital learning platforms",
        "Green campus and sustainability initiatives",
        "Rainwater harvesting and energy conservation",
        "Plastic-free and eco-friendly campus practices",
        "Digital governance and e-administration",
      ],
      links: [
        { text: "Sustainable Development Goals (SDGs) – United Nations", url: "https://sdgs.un.org" },
      ],
    },
    {
      title: "Community Engagement & Social Responsibility",
      bullets: [
        "NSS and outreach activities",
        "Rural women empowerment initiatives",
        "Environmental awareness programmes",
        "Health, hygiene, and literacy campaigns",
        "Social impact and extension activities",
      ],
      links: [],
    },
    {
      title: "Employability & Career Advancement",
      bullets: [
        "Placement training programmes",
        "Career guidance and counselling support",
        "Internship and industry interaction opportunities",
        "Resume building and interview skill workshops",
        "Soft skills and communication training",
        "Competitive examination coaching",
        "Alumni mentoring and networking initiatives",
        "Entrepreneurship and startup awareness programmes",
      ],
      links: [],
    },
    {
      title: "Global Exposure & Internationalization",
      bullets: [
        "International webinars and virtual exchange programmes",
        "Collaboration with foreign universities and institutions",
        "Global certification and online learning opportunities",
        "Cross-cultural learning and international exposure activities",
        "International internships and collaborative projects",
        "English communication and professional skill enhancement",
      ],
      links: [],
    },
    {
      title: "Institutional Quality Enhancement",
      bullets: [
        "Strengthening IQAC and quality assurance initiatives",
        "Academic and administrative audits",
        "Faculty development programmes (FDPs)",
        "E-governance and digital administration systems",
        "Data-driven institutional planning and review",
        "Student feedback and satisfaction surveys",
        "Documentation of best practices and institutional achievements",
      ],
      links: [],
    },
  ],
  signatureInitiatives: [
    {
      title: "Women for Viksit Bharat",
      desc: "Leadership and personality development, community engagement, and women empowerment.",
    },
    {
      title: "Digital St. Ann’s 2047",
      desc: "Smart classrooms, ICT-enabled teaching, and e-governance.",
    },
    {
      title: "Green Campus – Green Future",
      desc: "Environmental sustainability, energy conservation, and eco-friendly campus development.",
    },
    {
      title: "Rural Women Empowerment Mission",
      desc: "Skill development, literacy outreach, and community support.",
    },
    {
      title: "Innovation & Entrepreneurship Hub",
      desc: "Startup initiatives, entrepreneurship development, and industry collaboration.",
    },
    {
      title: "Future Skills Academy",
      desc: "AI, analytics, coding, digital skills training, and career readiness.",
    },
  ],
  futureVisions: [
    "A leading women’s institution in Andhra Pradesh",
    "A center for innovation, leadership, and entrepreneurship",
    "A digitally empowered and sustainable campus",
    "A socially responsible institution contributing to nation-building",
    "A catalyst for women empowerment and community transformation",
  ],
  externalResources: {
    viksit: [
      {
        title: "MyGov – Viksit Bharat @2047",
        desc: "Government of India initiative inviting ideas and participation for developed India vision.",
        url: "https://www.mygov.in/viksitbharat2047/",
      },
      {
        title: "MY Bharat Portal",
        desc: "Youth engagement, leadership, volunteering, and nation-building initiatives aligned with Viksit Bharat.",
        url: "https://mybharat.gov.in/",
      },
      {
        title: "NITI Aayog – Work for Viksit Bharat",
        desc: "Opportunities and national development initiatives connected to Viksit Bharat goals.",
        url: "https://www.niti.gov.in",
      },
      {
        title: "Viksit Bharat Overview",
        desc: "Overview explaining the vision of transforming India into a developed nation by 2047.",
        url: "https://www.india.gov.in",
      },
    ],
    swarna: [
      {
        title: "Swarna Andhra Official Portal",
        desc: "Andhra Pradesh Government vision portal for Swarna Andhra @2047.",
        url: "https://ap.gov.in",
      },
      {
        title: "Guntur District – Swarna Andhra Vision @2047",
        desc: "District-level vision document and development roadmap.",
        url: "https://guntur.ap.gov.in",
      },
      {
        title: "Swarna Andhra Vision Plan Document",
        desc: "Government document related to the Swarna Andhra 2047 vision plan.",
        url: "https://ap.gov.in",
      },
    ],
  },
};

export function mergeFrameworkData(raw?: Partial<StrategicFrameworkData> | null): StrategicFrameworkData {
  return {
    prioritiesHeading: raw?.prioritiesHeading !== undefined ? raw.prioritiesHeading : DEFAULT_FRAMEWORK_DATA.prioritiesHeading,
    academicIndicators: Array.isArray(raw?.academicIndicators) ? raw.academicIndicators : DEFAULT_FRAMEWORK_DATA.academicIndicators,
    researchIndicators: Array.isArray(raw?.researchIndicators) ? raw.researchIndicators : DEFAULT_FRAMEWORK_DATA.researchIndicators,
    societalIndicators: Array.isArray(raw?.societalIndicators) ? raw.societalIndicators : DEFAULT_FRAMEWORK_DATA.societalIndicators,
    excellenceIndicators: Array.isArray(raw?.excellenceIndicators) ? raw.excellenceIndicators : DEFAULT_FRAMEWORK_DATA.excellenceIndicators,
    academicPriorities: Array.isArray(raw?.academicPriorities) ? raw.academicPriorities : DEFAULT_FRAMEWORK_DATA.academicPriorities,
    infraPriorities: Array.isArray(raw?.infraPriorities) ? raw.infraPriorities : DEFAULT_FRAMEWORK_DATA.infraPriorities,
    financialPriorities: Array.isArray(raw?.financialPriorities) ? raw.financialPriorities : DEFAULT_FRAMEWORK_DATA.financialPriorities,
    globalPriorities: Array.isArray(raw?.globalPriorities) ? raw.globalPriorities : DEFAULT_FRAMEWORK_DATA.globalPriorities,
  };
}

export function mergeVision2047Data(raw?: Partial<Vision2047Data> | null): Vision2047Data {
  return {
    visionBannerText: raw?.visionBannerText !== undefined ? raw.visionBannerText : DEFAULT_VISION_2047_DATA.visionBannerText,
    visionCommitments: Array.isArray(raw?.visionCommitments) ? raw.visionCommitments : DEFAULT_VISION_2047_DATA.visionCommitments,
    focusAreas: Array.isArray(raw?.focusAreas)
      ? raw.focusAreas.map((area) => ({
          ...area,
          bullets: Array.isArray(area?.bullets)
            ? area.bullets.map((b) => String(b || "").trim()).filter(Boolean)
            : [],
          links: Array.isArray(area?.links)
            ? area.links.filter((l) => l && (String(l.text || "").trim() || String(l.url || "").trim()))
            : [],
        }))
      : DEFAULT_VISION_2047_DATA.focusAreas,
    signatureInitiatives: Array.isArray(raw?.signatureInitiatives) ? raw.signatureInitiatives : DEFAULT_VISION_2047_DATA.signatureInitiatives,
    futureVisions: Array.isArray(raw?.futureVisions) ? raw.futureVisions : DEFAULT_VISION_2047_DATA.futureVisions,
    externalResources: {
      viksit: Array.isArray(raw?.externalResources?.viksit)
        ? raw.externalResources.viksit
        : DEFAULT_VISION_2047_DATA.externalResources.viksit,
      swarna: Array.isArray(raw?.externalResources?.swarna)
        ? raw.externalResources.swarna
        : DEFAULT_VISION_2047_DATA.externalResources.swarna,
    },
  };
}
