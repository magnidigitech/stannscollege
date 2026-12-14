"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Sparkles,
  ArrowRight,
  GraduationCap,
  Award,
  CheckCircle2,
  BookOpen,
  Users,
  Target,
  ShieldCheck,
  TrendingUp,
  ChevronLeft,
  ChevronRight,
  Quote,
  Building,
  Briefcase,
  Heart,
  ExternalLink,
  Newspaper,
  X,
  Calendar,
  FileText,
  Mail,
  FileEdit,
  Bell,
  Clock,
  Download,
  Info,
  Compass,
  FileSpreadsheet,
  Eye,
  BookMarked,
  Layers,
  Search,
  Filter,
  FolderDown,
  CheckCircle,
  Star,
  ClipboardList,
  Image as ImageIcon,
} from "lucide-react";
import Link from "next/link";
import {
  getCollegeMagazines,
  getNewsletters,
  getHomeBanners,
  getHomeGalleries,
  getEvents,
  getNotices,
  getStudentHandbooks,
  getAcademicProgrammes,
  getCollegeBrochures,
  getCollegeProspectus,
  getAcademicsPortalData,
} from "@/lib/sanity";
import {
  getEventLifecycle,
  getEventDocuments,
  getEventTimestamp,
  formatEventCalendarBadge,
  fallbackEventsHistory,
  EventDocument,
} from "@/lib/events";

// Components
import CollegeMagazinesSection, { MagazineItem } from "@/components/home/CollegeMagazinesSection";
import NewslettersSection, { NewsletterItem } from "@/components/home/NewslettersSection";
import HomePhotoGallery, { HomeGalleryDoc } from "@/components/home/HomePhotoGallery";
import TopRecruitersSection from "@/components/home/TopRecruitersSection";
import { FilePreviewModal } from "@/components/ui/FilePreviewModal";

// Fallback UG Programmes Data
const fallbackUgProgrammes = [
  { sNo: 1, name: "B.Com Honours - General", category: "UG", duration: "3 Years", convenerQuota: 14, managementQuota: 6, totalIntake: 20, deptLink: "/academics/departments/department-of-commerce", desc: "Foundational accounting, auditing, banking, and business economics with corporate internships." },
  { sNo: 2, name: "B.Com Honours - Computer Applications", category: "UG", duration: "3 Years", convenerQuota: 56, managementQuota: 24, totalIntake: 80, deptLink: "/academics/departments/department-of-commerce", desc: "Integrates commercial commerce concepts with accounting information systems, Tally, and e-commerce." },
  { sNo: 3, name: "BCA Honours - Computer Applications", category: "UG", duration: "3 Years", convenerQuota: 42, managementQuota: 18, totalIntake: 60, deptLink: "/academics/departments/department-of-computer-applications-bca", desc: "Software engineering, cloud architectures, database systems, web programming, and full-stack development." },
  { sNo: 4, name: "B.Sc Honours - Computer Science", category: "UG", duration: "3 Years", convenerQuota: 25, managementQuota: 10, totalIntake: 35, deptLink: "/academics/departments/department-of-computer-science-cs-artificial-intelligence", desc: "Core algorithms, data structures, object-oriented systems, and high performance software engineering." },
  { sNo: 5, name: "B.Sc Honours - Artificial Intelligence", category: "UG", duration: "3 Years", convenerQuota: 42, managementQuota: 18, totalIntake: 60, deptLink: "/academics/departments/department-of-computer-science-cs-artificial-intelligence", desc: "Machine learning architectures, neural networks, natural language processing, and deep predictive modeling." },
  { sNo: 6, name: "B.Sc Honours - Mathematics", category: "UG", duration: "3 Years", convenerQuota: 18, managementQuota: 7, totalIntake: 25, deptLink: "/academics/departments/department-of-mathematics", desc: "Pure and applied mathematical methods, abstract algebra, numerical analysis, and differential dynamics." },
  { sNo: 7, name: "B.Sc Honours - Physics", category: "UG", duration: "3 Years", convenerQuota: 18, managementQuota: 7, totalIntake: 25, deptLink: "/academics/departments/department-of-physics", desc: "Solid-state physics, electronics, thermodynamics, optics, modern physics, and experimental laboratory systems." },
  { sNo: 8, name: "B.Sc Honours - Statistics", category: "UG", duration: "3 Years", convenerQuota: 18, managementQuota: 7, totalIntake: 25, deptLink: "/academics/departments/department-of-statistics", desc: "Statistical inference, probability modeling, biometric analytics, actuarial statistics, and R computing." },
  { sNo: 9, name: "B.Sc Honours - Microbiology", category: "UG", duration: "3 Years", convenerQuota: 18, managementQuota: 7, totalIntake: 25, deptLink: "/academics/departments/department-of-microbiology", desc: "Immunology, bacteriology, virology, clinical diagnostics, and environmental biotechnology research." },
  { sNo: 10, name: "B.Sc Honours - Biotechnology", category: "UG", duration: "3 Years", convenerQuota: 18, managementQuota: 7, totalIntake: 25, deptLink: "/academics/departments/department-of-biotechnology", desc: "Recombinant DNA tech, genetic engineering, plant tissue culture, bioinformatics, and fermentation." },
  { sNo: 11, name: "B.Sc Honours - Chemistry", category: "UG", duration: "3 Years", convenerQuota: 14, managementQuota: 6, totalIntake: 20, deptLink: "/academics/departments/department-of-chemistry", desc: "Organic synthesis, inorganic spectrometry, analytical instrumentation, and industrial green chemistry." },
  { sNo: 12, name: "B.Sc Honours - Botany", category: "UG", duration: "3 Years", convenerQuota: 18, managementQuota: 7, totalIntake: 25, deptLink: "/academics/departments/department-of-botany", desc: "Plant pathology, pharmacognosy, plant physiology, economic botany, and botanical preservation." },
];

// Fallback PG Programmes Data
const fallbackPgProgrammes = [
  { sNo: 1, name: "Master of Computer Applications (MCA)", category: "PG", duration: "2 Years", convenerQuota: 42, managementQuota: 18, totalIntake: 60, recognition: "AICTE Approved", deptLink: "/academics/departments/department-of-mca", desc: "Premier 2-Year technical program approved by AICTE. Advanced cloud systems, AI/ML stacks, enterprise application architecture, and industry internships." },
  { sNo: 2, name: "Master of Business Administration (MBA)", category: "PG", duration: "2 Years", convenerQuota: 42, managementQuota: 18, totalIntake: 60, recognition: "AICTE Approved", deptLink: "/academics/departments/department-of-mba", desc: "AICTE-approved management program offering specializations in Finance, Marketing, and Human Resources with corporate seminars and executive capstones." },
];

// Fallback Student Handbooks Data (Yearly Uploads)
const fallbackHandbooks = [
  { year: "2023-2024", title: "Student Handbook (A.Y. 2023–24)", fileUrl: "/documents/admissions/handbooks/handbook 2023-24.pdf", order: 1 },
  { year: "2022-2023", title: "Student Handbook (A.Y. 2022–23)", fileUrl: "/documents/admissions/handbooks/handbook 2022-23.pdf", order: 2 },
  { year: "2021-2022", title: "Student Handbook (A.Y. 2021–22)", fileUrl: "/documents/admissions/handbooks/handbook 2021-22.pdf", order: 3 },
  { year: "2020-2021", title: "Student Handbook (A.Y. 2020–21)", fileUrl: "/documents/admissions/handbooks/handbook 2020-21.pdf", order: 4 },
  { year: "2019-2020", title: "Student Handbook (A.Y. 2019–20)", fileUrl: "/documents/admissions/handbooks/handbook 2019-20.pdf", order: 5 },
  { year: "2018-2019", title: "Student Handbook (A.Y. 2018–19)", fileUrl: "/documents/admissions/handbooks/handbook 2018-19.pdf", order: 6 },
];

// Fallback Brochures Data (Yearly Uploads)
const fallbackBrochures = [
  {
    id: "brochure-1",
    title: "Institutional Overview Brochure",
    subtitle: "Campus Infrastructure & Academic Facilities",
    academicYear: "2025-2026",
    fileUrl: "https://cdn.sanity.io/images/fhjwqub5/production/6c71e055f34fd1dc315015cd94335fc9f9fdb789-900x518.webp",
    isImage: true,
    description: "Visual roadmap of St. Ann's College facilities, student enrichment wings, laboratory infrastructure, and faculty credentials.",
  },
  {
    id: "brochure-2",
    title: "Core Highlights & Admissions Pamphlet",
    subtitle: "Admissions, Placement Records & Faculty Eminence",
    academicYear: "2025-2026",
    fileUrl: "https://cdn.sanity.io/images/fhjwqub5/production/6c71e055f34fd1dc315015cd94335fc9f9fdb789-900x518.webp",
    isImage: true,
    description: "Compact flyer detailing admission tracks, top tier recruitment track records, institutional scholarships, and clubs.",
  },
  {
    id: "brochure-3",
    title: "Postgraduate (MCA & MBA) Professional Brochure",
    subtitle: "AICTE Recognized Postgraduate Programmes",
    academicYear: "2025-2026",
    fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    isImage: false,
    description: "Detailed curriculum guide, computational lab infrastructure, live case studies, and corporate internship interfaces.",
  },
  {
    id: "brochure-4",
    title: "Undergraduate (UG Honours) Course Guide",
    subtitle: "Single Major with One Minor Curriculum Architecture",
    academicYear: "2025-2026",
    fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    isImage: false,
    description: "Subject clusters, add-on certificates, interdisciplinary electives, and semester credit structure under ANU Guntur.",
  },
];

// Fallback Prospectus Data (Yearly Uploads)
const fallbackProspectusList = [
  {
    id: "prospectus-current",
    title: "St. Ann's Comprehensive College Prospectus",
    subtitle: "Official Academic & Administrative Guide (Current Session)",
    academicYear: "2025-2026",
    fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    highlights: ["Complete Syllabi Outlines", "Hostel & Transport Amenities", "Code of Conduct & Discipline", "Scholarships & Fee Structures"],
    description: "The primary official handbook containing academic rules, administrative guidelines, faculty directories, library facilities, and campus regulations.",
  },
  {
    id: "prospectus-archive",
    title: "Institutional Prospectus Archive Edition",
    subtitle: "Academic Session 2024-2025 Guidebook",
    academicYear: "2024-2025",
    fileUrl: "https://cdn.sanity.io/files/fhjwqub5/production/59eac8514a28af0bffd4a41f8b78cc34c2f7c9ca.pdf",
    highlights: ["Historical Curriculum Framework", "Admission Regulations", "Student Activities Charter"],
    description: "Archived edition of the college prospectus for reference, research, and accreditation compliance.",
  },
];

// Default Fallback Hero Slides (Synced with Sanity Home Banners 2026)
const defaultSlides = [
  {
    _id: "home-hero-banner-1",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/6bd1fa93a6462c5711ed75e321d763ccb033d570-2048x768.png",
    tagline: "Accredited with 'A' Grade in First Cycle",
    title: "NAAC Accreditation & Academic Excellence",
    desc: "Embark on an extraordinary educational experience that blends character, academic competence, and social compassion.",
    cta1Text: "Explore More",
    cta1Link: "/about/the-institution/basic-institutional-information",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-2",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/790b62b21aa36ff48404322632b42654aa4974f2-2048x768.png",
    tagline: "29+ Years of Educational Eminence (1997 - 2026)",
    title: "St. Ann's College for Women, Gorantla",
    desc: "Empowering young women through world-class holistic education, values, and leadership development.",
    cta1Text: "Explore More",
    cta1Link: "/about/the-institution/history-of-the-college",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-3",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/b74daebe0d2b325ef480b581da9809ddd80750d3-2048x768.png",
    tagline: "Nurturing Confident Future Women Leaders",
    title: "Vibrant Campus & Community Life",
    desc: "State-of-the-art academic environment fostering innovation, personal mentorship, and community engagement.",
    cta1Text: "Explore More",
    cta1Link: "/academics/academic-programmes/undergraduate-programmes",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-4",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/8d67982f148c171d812682083a2a4ea6fa4ffab2-2048x768.png",
    tagline: "Modern Architectural Learning Facility",
    title: "Gnanam Block & Infrastructure",
    desc: "Spacious classrooms, dedicated faculty spaces, and smart educational amenities in Gorantla, Guntur.",
    cta1Text: "Explore More",
    cta1Link: "/about/the-institution/basic-institutional-information",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-5",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/4b345981175dc5a1ad02c770f3efff7b7acebe3a-2048x768.png",
    tagline: "Character, Competence & Compassion",
    title: "Student Empowerment & Development",
    desc: "Building socially compassionate, industry-ready leaders for modern global communities.",
    cta1Text: "Explore More",
    cta1Link: "/student-support/student-counselling",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-6",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/ae154d43b440b86df71948997c671430f2cb5179-2048x768.png",
    tagline: "Hands-on Research & Experimental Learning",
    title: "Advanced Science Laboratories",
    desc: "State-of-the-art equipment and specialized laboratory setups across science departments.",
    cta1Text: "Explore More",
    cta1Link: "/academics/academic-programmes/undergraduate-programmes",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-7",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/68d6b2ff34156513d10c8b5b5ee2e6955c677947-2048x768.png",
    tagline: "Cutting-Edge Digital Infrastructure",
    title: "State-of-the-Art IT & Computer Labs",
    desc: "High-speed networks, licensed software tools, and advanced computing terminals for MCA and UG students.",
    cta1Text: "Explore More",
    cta1Link: "/academics/academic-programmes/undergraduate-programmes",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-8",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/33ffcf89bafb677321ac84983b171ca7778086e1-2048x768.png",
    tagline: "Discipline, Duty & National Pride",
    title: "NCC & Leadership Training",
    desc: "Instilling patriotism, physical fitness, team synergy, and leadership among cadet students.",
    cta1Text: "Explore More",
    cta1Link: "/student-support/student-support-services",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-9",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/95031f21efbc370d814bac776f50563b8880cf51-2048x768.png",
    tagline: "AICTE Approved & UGC 2(f) Recognized",
    title: "Accreditations & Institutional Recognitions",
    desc: "Permanently affiliated to Acharya Nagarjuna University with stellar quality certifications.",
    cta1Text: "Explore More",
    cta1Link: "/naac-peer-team",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
  {
    _id: "home-hero-banner-10",
    imageUrl: "https://cdn.sanity.io/images/fhjwqub5/production/f97b3d918cf9125a21432e68a7f09629f02da810-2048x768.png",
    tagline: "Career Opportunities with Global Leaders",
    title: "Placement Achievements & Industry Linkages",
    desc: "Top multinational recruiters and comprehensive career placement training for graduating batches.",
    cta1Text: "Explore More",
    cta1Link: "/placements/training-placements",
    cta2Text: "Contact Us",
    cta2Link: "/contact",
  },
];

// Why Choose Tabs
const whyTabs = [
  {
    id: "philosophy",
    title: "The 3C Philosophy",
    icon: Heart,
    heading: "Character, Competence, and Compassion",
    text: "At St. Ann's, we believe higher education transcends regular classroom lectures. We foster moral uprightness (Character), high-level industrial capabilities (Competence), and dynamic social empathy (Compassion) to nurture women who can confidently lead modern communities.",
    bulletPoints: [
      "Guided spiritual and moral value mentoring systems",
      "Experiential, real-world case study workflows",
      "Regular rural outreach and community development initiatives",
    ],
    bgGradient: "from-rose-500/10 via-pink-500/5 to-transparent",
  },
  {
    id: "academics",
    title: "Premium Academics",
    icon: GraduationCap,
    heading: "UGC 2(f) Recognized Pedagogy",
    text: "Offering premier degree programs across Commerce, Science, Humanities, and Postgraduate tracks (MCA & MBA). We implement student-centric 'learning by doing' methodologies and value-added skill courses.",
    bulletPoints: [
      "Intensive training in Tally, GST, and Banking practices",
      "State-of-the-art computer networks and lab systems",
      "Distinguished faculty holding PhD and senior qualifications",
    ],
    bgGradient: "from-blue-500/10 via-indigo-500/5 to-transparent",
  },
  {
    id: "infrastructure",
    title: "World-Class Campus",
    icon: Building,
    heading: "Empowering Infrastructure & Safety",
    text: "A safe, green campus featuring high-speed digital tools. Safe and modern hostel accommodations, extensive sports playgrounds, ICT-enabled classrooms, and advanced science labs prepare students for technological frontiers.",
    bulletPoints: [
      "Completely secure campus with dedicated surveillance systems",
      "Comprehensive library with extensive digital and physical catalogs",
      "Modern hygienic canteen and in-campus medical center support",
    ],
    bgGradient: "from-emerald-500/10 via-teal-500/5 to-transparent",
  },
  {
    id: "placements",
    title: "Career Success",
    icon: Briefcase,
    heading: "100% Dedicated Placement Training",
    text: "Bridging the gap between corporate expectations and academic excellence. Our active placement cell equips students with aptitude training, mock interviews, and communication courses, leading to top placement tracks.",
    bulletPoints: [
      "Continuous collaborations and MoUs with major firms",
      "Annual recruitment drives with global tech and financial players",
      "Comprehensive career guidance starting from the first year",
    ],
    bgGradient: "from-amber-500/10 via-orange-500/5 to-transparent",
  },
];

// Fixed Left Social Media Channels
const socialMediaButtons = [
  {
    name: "YouTube",
    url: "https://www.youtube.com/@stannscollegeforwomen",
    bg: "bg-[#FF0000] hover:bg-[#D90000]",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/profile.php?id=61593155107273",
    bg: "bg-[#1877F2] hover:bg-[#0c65d6]",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/stannscollegeforwomengnt",
    bg: "bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] hover:opacity-90",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "WhatsApp",
    url: "https://whatsapp.com/channel/0029Vb9FPmy0bIdpHlLFXY3c",
    bg: "bg-[#25D366] hover:bg-[#1faa54]",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    url: "https://linkedin.com",
    bg: "bg-[#0A66C2] hover:bg-[#084e96]",
    icon: (
      <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
];

// Right Notch & Mobile Quick-Access Resource Shortcuts
const rightShortcutButtons = [
  {
    id: "programs" as const,
    name: "Programs",
    bg: "bg-[#002147] hover:bg-[#003366]",
    icon: <GraduationCap className="h-4 w-4" />,
    title: "Academic Programmes (UG & PG)",
  },
  {
    id: "newsletters" as const,
    name: "Newsletters",
    bg: "bg-[#059669] hover:bg-[#047857]",
    icon: <Newspaper className="h-4 w-4" />,
    title: "Monthly Newsletters",
  },
  {
    id: "magazines" as const,
    name: "Magazines",
    bg: "bg-[#4338ca] hover:bg-[#3730a3]",
    icon: <BookOpen className="h-4 w-4" />,
    title: "College Annual Magazines",
  },
  {
    id: "handbook" as const,
    name: "Student Handbook",
    bg: "bg-[#d97706] hover:bg-[#b45309]",
    icon: <ShieldCheck className="h-4 w-4" />,
    title: "Yearly Student Handbook",
  },
  {
    id: "brochures" as const,
    name: "Brochures",
    bg: "bg-[#7c3aed] hover:bg-[#6d28d9]",
    icon: <FileSpreadsheet className="h-4 w-4" />,
    title: "College & Program Brochures",
  },
  {
    id: "prospectus" as const,
    name: "Prospectus",
    bg: "bg-[#0284c7] hover:bg-[#0369a1]",
    icon: <Compass className="h-4 w-4" />,
    title: "Official Admissions Prospectus",
  },
];

// Default Events & Activities (Matching Image 1)
const defaultEventsList = [
  {
    day: "31st",
    monthYear: "July 2026",
    title: "Depts. Of Microbiology and Biochemistry organizes session on science communcation- Beyond Beakers & Books.",
    link: "/events",
  },
  {
    day: "24th",
    monthYear: "July 2026",
    title: "One Day Workshop on Understanding Gender in Everyday Life: POSH Act Awareness for Peer Leaders.",
    link: "/events",
  },
  {
    day: "14th",
    monthYear: "July 2026",
    title: "Department of Botany is conducting Haritha haram - The plantation program.",
    link: "/events",
  },
  {
    day: "12th",
    monthYear: "August 2026",
    title: "One day Online Workshop on National Remote Sensing Day – 2026",
    link: "/events",
  },
  {
    day: "8th",
    monthYear: "June 2028",
    title: "The School of Informatics, IQAC & IDPC present a Faculty Workshop on AI Ethics and Governance by Fr. Dr. M. Xavier Rex SJ, exploring responsible and ethical use of AI in academia.",
    link: "/events",
  },
];

// Official Notices (Extracted from NOTICES (1).docx)
const defaultNoticesList = [
  {
    _id: "notice-ug-phase1-allotment-sep-2026",
    title: "UG I Year – Phase I Seat Allotment",
    date: "7 September 2026",
    category: "admissions",
    description:
      "UG I Year Phase I Seat Allotment was released by the concerned Higher Education authorities. Students allotted seats at St. Ann’s College for Women are advised to complete the prescribed admission and registration formalities within the notified schedule.",
    linkUrl: "https://cap.apcfss.in",
    linkLabel: "APCFSS Portal (https://cap.apcfss.in)",
    links: [
      {
        title: "APCFSS Portal (https://cap.apcfss.in)",
        url: "https://cap.apcfss.in",
      },
    ],
  },
  {
    _id: "notice-mca-mba-seat-allotment-sep-2026",
    title: "MCA & MBA – Seat Allotment",
    date: "9 September 2026",
    category: "admissions",
    description:
      "MCA & MBA seat allotment was released through AP ICET Admissions. Candidates allotted seats at St. Ann’s College for Women, Gorantla, Guntur (College Code: AANG) are advised to complete the required admission formalities.",
    linkUrl: "https://cets.apsche.ap.gov.in",
    linkLabel: "AP ICET Admissions Portal",
    links: [
      {
        title: "AP ICET Admissions Portal",
        url: "https://cets.apsche.ap.gov.in",
      },
    ],
  },
  {
    _id: "notice-commencement-mca-mba-classes-sep-2026",
    title: "Commencement of MCA & MBA Classes",
    date: "16 September 2026",
    category: "academic",
    description:
      "Classes for MCA & MBA First Year – Batch Y27 will commence from 16 September 2026. Students are requested to report to the College on time and attend classes regularly.",
  },
  {
    _id: "notice-nypunyam-portal-registration-sep-2026",
    title: "UG & PG Student Registration – Nypunyam Portal",
    date: "11 September 2026",
    category: "academic",
    description:
      "All UG & PG students are required to complete their Nypunyam Portal registration and resume-related formalities on or before 20 September 2026, as per the instructions issued by Commissioner of Higher Education (CHE), Acharya Nagarjuna University (ANU), APSSDC and other concerned authorities.\n\nStudents who complete the registration process are required to complete/update their Resume Templates in the Nypunyam Portal as per the prescribed instructions.\n\n📌 Registration & Resume Completion Deadline: 20 September 2026\n\nStudents are advised to regularly check the College Website and Official Notices for further instructions and updates.",
    linkUrl: "https://nypunyam.apssdc.in",
    linkLabel: "Nypunyam Portal (APSSDC)",
    links: [
      {
        title: "Nypunyam Portal (APSSDC)",
        url: "https://nypunyam.apssdc.in",
      },
    ],
  },
];

// Helper: Returns true if the notice badge is active (by newUntil date or 2-week window)
function isNoticeNew(dateStr?: string, newUntil?: string, isNewFlag?: boolean): boolean {
  if (isNewFlag === false) return false;

  const now = Date.now();

  // 1. If explicit "newUntil" expiry date is specified
  if (newUntil && typeof newUntil === "string" && newUntil.trim() !== "") {
    const val = newUntil.trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(val)) {
      const [year, month, day] = val.split("-").map(Number);
      const endOfDay = new Date(year, month - 1, day, 23, 59, 59, 999).getTime();
      return now <= endOfDay;
    }
    const t = Date.parse(val);
    if (!isNaN(t)) {
      const d = new Date(t);
      d.setHours(23, 59, 59, 999);
      return now <= d.getTime();
    }
  }

  // 2. Fallback: 2-week active window from published date
  if (!dateStr) return false;

  let noticeTime = Date.parse(dateStr);
  if (isNaN(noticeTime)) {
    const cleaned = dateStr.replace(/(\d+)(st|nd|rd|th)/i, "$1").trim();
    noticeTime = Date.parse(cleaned);
  }

  if (isNaN(noticeTime)) {
    const parts = dateStr.match(/(\d{1,2})[-/ ]([A-Za-z]+|\d{1,2})[-/ ](\d{4})/);
    if (parts) {
      noticeTime = Date.parse(`${parts[2]} ${parts[1]}, ${parts[3]}`);
    }
  }

  if (isNaN(noticeTime)) return false;

  const diffMs = now - noticeTime;
  const twoWeeksMs = 14 * 24 * 60 * 60 * 1000;

  // Shown for 2 weeks from the date of publishing
  return diffMs <= twoWeeksMs && diffMs >= -twoWeeksMs;
}

// Helper: Parse date strings or timestamps into numeric milliseconds for sorting (latest first)
function parseNoticeDateToTimestamp(dateStr?: string, createdAt?: string): number {
  if (dateStr) {
    let t = Date.parse(dateStr);
    if (!isNaN(t)) return t;

    // Clean ordinal suffixes (e.g. "20th September 2026" -> "20 September 2026")
    const cleaned = dateStr.replace(/(\d+)(st|nd|rd|th)/i, "$1").trim();
    t = Date.parse(cleaned);
    if (!isNaN(t)) return t;

    const months: Record<string, number> = {
      jan: 0, january: 0,
      feb: 1, february: 1,
      mar: 2, march: 2,
      apr: 3, april: 3,
      may: 4,
      jun: 5, june: 5,
      jul: 6, july: 6,
      aug: 7, august: 7,
      sep: 8, sept: 8, september: 8,
      oct: 9, october: 9,
      nov: 10, november: 10,
      dec: 11, december: 11,
    };
    const parts = cleaned.match(/(\d{1,2})[-/ ]([A-Za-z]+|\d{1,2})[-/ ](\d{4})/);
    if (parts) {
      const day = parseInt(parts[1], 10);
      const year = parseInt(parts[3], 10);
      const monthPart = parts[2].toLowerCase();
      if (months[monthPart] !== undefined) {
        return new Date(year, months[monthPart], day).getTime();
      } else {
        const month = parseInt(parts[2], 10) - 1;
        return new Date(year, month, day).getTime();
      }
    }
  }
  if (createdAt) {
    const ct = Date.parse(createdAt);
    if (!isNaN(ct)) return ct;
  }
  return 0;
}

// Client-approved Starburst NEW badge matching the official circulars / events layout
const StarburstNewBadge = () => (
  <span className="relative inline-flex items-center justify-center shrink-0 w-7 h-7 sm:w-8 sm:h-8 select-none my-0.5 animate-pulse drop-shadow-xs">
    <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_1px_2px_rgba(0,0,0,0.22)]">
      <polygon
        points="50,0 61,24 85,15 79,40 100,50 79,60 85,85 61,76 50,100 39,76 15,85 21,60 0,50 21,40 15,15 39,24"
        fill="#FFE600"
        stroke="#EAB308"
        strokeWidth="3.5"
      />
    </svg>
    <span className="absolute font-black text-[9px] sm:text-[10px] text-[#DC2626] tracking-tighter leading-none font-sans scale-95">
      NEW
    </span>
  </span>
);

// Dynamic Upcoming Badge: Shown till the end of the event date
const UpcomingBadge = () => (
  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[8.5px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-300 shadow-2xs shrink-0 select-none my-0.5">
    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
    Upcoming
  </span>
);

export default function HomePage() {
  // Hero Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const [heroSlides, setHeroSlides] = useState<any[]>(defaultSlides);
  const [mobileSocialOpen, setMobileSocialOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);

  // Dynamic Sanity Data States
  const [magazines, setMagazines] = useState<MagazineItem[]>([]);
  const [newsletters, setNewsletters] = useState<NewsletterItem[]>([]);
  const [galleries, setGalleries] = useState<HomeGalleryDoc[]>([]);
  const [sanityEvents, setSanityEvents] = useState<any[]>([]);
  const [sanityNotices, setSanityNotices] = useState<any[]>([]);
  const [eventsLoaded, setEventsLoaded] = useState(false);
  const [noticesLoaded, setNoticesLoaded] = useState(false);

  // Right Side Drawer / Modal State for Programs, Newsletters, Magazines, Student Handbook, Brochures & Prospectus
  const [activeRightDrawer, setActiveRightDrawer] = useState<"programs" | "newsletters" | "magazines" | "handbook" | "brochures" | "prospectus" | null>(null);
  const [programsTab, setProgramsTab] = useState<"all" | "ug" | "pg">("all");
  const [studentHandbooks, setStudentHandbooks] = useState<any[]>([]);
  const [academicProgrammes, setAcademicProgrammes] = useState<any[]>([]);
  const [academicsPortal, setAcademicsPortal] = useState<any>(null);
  const [brochures, setBrochures] = useState<any[]>([]);
  const [prospectusList, setProspectusList] = useState<any[]>([]);
  const [quickDrawersLoaded, setQuickDrawersLoaded] = useState<boolean>(false);
  const [previewModalFile, setPreviewModalFile] = useState<{ url: string; title: string } | null>(null);
  const [handbookSearch, setHandbookSearch] = useState<string>("");
  const [handbookYearFilter, setHandbookYearFilter] = useState<string>("ALL");

  // Document popup modal for events with documents and details
  const [activeDocModal, setActiveDocModal] = useState<{
    eventTitle: string;
    bannerUrl?: string;
    eventDate?: string;
    organizer?: string;
    description?: string;
    links?: { title: string; url: string }[];
    documents: EventDocument[];
  } | null>(null);

  // Notice popup modal for notice board items with details, links, flyer image and attachments
  const [activeNoticeModal, setActiveNoticeModal] = useState<{
    title: string;
    date?: string;
    category?: string;
    description?: string;
    imageUrl?: string;
    newUntil?: string;
    isNew?: boolean;
    links: { title: string; url: string }[];
    documents: { title: string; url: string; originalFilename?: string; fileType?: "pdf" | "image" }[];
  } | null>(null);

  // Two-tier priority sort: All active "NEW" notices grouped at the very top, followed by normal notices (both sorted latest-to-oldest)
  const sortedNotices = React.useMemo(() => {
    if (!noticesLoaded) return [];
    const list = sanityNotices;
    return [...list].sort((a, b) => {
      const isNewA = isNoticeNew(a.date, a.newUntil, a.isNew);
      const isNewB = isNoticeNew(b.date, b.newUntil, b.isNew);

      // 1. Primary: NEW notices at the top
      if (isNewA && !isNewB) return -1;
      if (!isNewA && isNewB) return 1;

      // 2. Secondary: latest dates first
      const timeA = parseNoticeDateToTimestamp(a.date, a._createdAt);
      const timeB = parseNoticeDateToTimestamp(b.date, b._createdAt);
      return timeB - timeA;
    });
  }, [noticesLoaded, sanityNotices]);

  // Use sorted notices directly without duplicating list so each notice appears strictly once (all NEW notices grouped at the top)
  const displayNotices = sortedNotices;

  // Notice Board Auto-Scroll & Pause on hover
  const noticeListRef = useRef<HTMLDivElement>(null);
  const [isNoticePaused, setIsNoticePaused] = useState(false);

  // Events Auto-Scroll & Pause on hover
  const eventsListRef = useRef<HTMLDivElement>(null);
  const conductedSeparatorRef = useRef<HTMLDivElement>(null);
  const [isEventPaused, setIsEventPaused] = useState(false);

  // Smooth auto-scroll for Notice Board: glides down, pauses at bottom, and smoothly resets to top
  useEffect(() => {
    const el = noticeListRef.current;
    if (!el || sortedNotices.length <= 3) return;

    let animId: number;
    let lastTime = performance.now();
    let scrollPos = el.scrollTop;
    let isResetting = false;
    let pauseUntil = 0;

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isNoticePaused) {
        scrollPos = el.scrollTop;
      } else if (now >= pauseUntil && !isResetting && el) {
        const maxScroll = el.scrollHeight - el.clientHeight;
        if (maxScroll > 10) {
          scrollPos += 20 * dt;
          if (scrollPos >= maxScroll) {
            scrollPos = maxScroll;
            el.scrollTop = maxScroll;
            pauseUntil = now + 4000; // Pause 4 seconds at the bottom
            isResetting = true;
            setTimeout(() => {
              if (el) {
                el.scrollTo({ top: 0, behavior: "smooth" });
                scrollPos = 0;
                pauseUntil = performance.now() + 2500; // Pause 2.5s at top before restarting
                isResetting = false;
              }
            }, 4000);
          } else {
            el.scrollTop = scrollPos;
          }
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isNoticePaused, sortedNotices.length]);

  // Smooth scroll to target section with sticky header offset & brief highlight animation
  const scrollToSection = (id: string, ringClass = "ring-rose-500/70") => {
    const el = document.getElementById(id);
    if (el) {
      // Dynamically calculate the sticky header height
      const header = document.getElementById("main-header");
      let headerHeight = 0;
      if (header) {
        if (window.innerWidth >= 768) {
          headerHeight = header.offsetHeight || 160;
        } else {
          const nav = header.querySelector("nav") || header.querySelector(".sticky");
          headerHeight = (nav instanceof HTMLElement ? nav.offsetHeight : 0) || 60;
        }
      }

      const elementRect = el.getBoundingClientRect();
      const absoluteTop = elementRect.top + window.pageYOffset;
      // Subtract headerHeight and add 24px breathing room so card headers are fully visible
      const targetScroll = Math.max(0, absoluteTop - headerHeight - 24);

      window.scrollTo({
        top: targetScroll,
        behavior: "smooth",
      });

      // Highlight target card with a soft glowing ring
      el.classList.add("ring-4", ringClass, "transition-all", "duration-500");
      setTimeout(() => {
        el.classList.remove("ring-4", ringClass);
      }, 2500);
    }
  };

  // In-app PDF Viewer Modal state (opens PDF in a popup modal, not in another tab)
  const [viewingPdfModal, setViewingPdfModal] = useState<{
    title: string;
    url: string;
  } | null>(null);

  // Handler for clicking event details / documents: Always open the contents modal
  const handleEventDocClick = (item: any) => {
    const docs = getEventDocuments(item);
    const links: { title: string; url: string }[] = [];
    if (item.link || item.eventUrl || item.registrationLink) {
      links.push({
        title: item.linkLabel || "Event Registration / Portal Link",
        url: item.link || item.eventUrl || item.registrationLink,
      });
    }
    if (Array.isArray(item.links)) {
      item.links.forEach((l: any) => {
        if (l?.url && !links.some((existing) => existing.url === l.url)) {
          links.push({
            title: l.title || l.url,
            url: l.url,
          });
        }
      });
    }

    // Open the contents modal
    setActiveDocModal({
      eventTitle: item.title,
      bannerUrl: item.bannerUrl || item.imageUrl || item.banner || item.image || "/images/infrastructure/campus-buildings/img-1.jpg",
      eventDate: item.date || item.eventDate,
      organizer: item.organizer,
      description: item.description,
      links,
      documents: docs,
    });
  };

  // Handler for clicking notice details: Opens the notice popup modal with full details, links and pdfs
  const handleNoticeClick = (item: any) => {
    const links: { title: string; url: string }[] = [];
    if (item.linkUrl) {
      links.push({
        title: item.linkLabel || item.linkUrl,
        url: item.linkUrl,
      });
    }
    if (Array.isArray(item.links)) {
      item.links.forEach((l: any) => {
        if (l?.url && !links.some((existing) => existing.url === l.url)) {
          links.push({
            title: l.title || l.url,
            url: l.url,
          });
        }
      });
    }

    const documents: { title: string; url: string; originalFilename?: string; fileType?: "pdf" | "image" }[] = [];
    if (item.pdfUrl) {
      documents.push({
        title: item.pdfTitle || "Official Circular (PDF)",
        url: item.pdfUrl,
        originalFilename: "Official_Circular.pdf",
        fileType: "pdf",
      });
    }
    if (Array.isArray(item.documents)) {
      item.documents.forEach((d: any) => {
        if (d?.url && !documents.some((existing) => existing.url === d.url)) {
          const isImg = d.fileType === "image" ||
            d.mimeType?.startsWith("image/") ||
            /\.(jpe?g|png|webp|gif|svg)$/i.test(d.url || d.originalFilename || "");
          documents.push({
            title: d.title || d.originalFilename || (isImg ? "Attached Notice Image" : "Notice Document"),
            url: d.url,
            originalFilename: d.originalFilename,
            fileType: isImg ? "image" : "pdf",
          });
        }
      });
    }

    setActiveNoticeModal({
      title: item.title,
      date: item.date,
      category: item.category,
      description: item.description,
      imageUrl: item.imageUrl,
      newUntil: item.newUntil,
      isNew: item.isNew,
      links,
      documents,
    });
  };

  // Active Tab State
  const [activeTab, setActiveTab] = useState("philosophy");

  // Fetch Sanity Data on Mount
  useEffect(() => {
    async function loadData() {
      try {
        const [magsData, newsData, bannersData, galleryData, eventsData, noticesData, handbooksData, programmesData, brochuresData, prospectusData, academicsPortalData] = await Promise.all([
          getCollegeMagazines(),
          getNewsletters(),
          getHomeBanners(),
          getHomeGalleries(),
          getEvents(),
          getNotices(),
          getStudentHandbooks(),
          getAcademicProgrammes(),
          getCollegeBrochures(),
          getCollegeProspectus(),
          getAcademicsPortalData(),
        ]);

        setMagazines(Array.isArray(magsData) ? magsData : []);
        setNewsletters(Array.isArray(newsData) ? newsData : []);
        if (bannersData && bannersData.length > 0) setHeroSlides(bannersData);
        if (galleryData && galleryData.length > 0) setGalleries(galleryData);
        if (Array.isArray(eventsData)) {
          setSanityEvents(eventsData);
        } else {
          setSanityEvents(fallbackEventsHistory);
        }
        setEventsLoaded(true);
        if (Array.isArray(noticesData)) {
          setSanityNotices(noticesData);
        } else {
          setSanityNotices(defaultNoticesList);
        }
        setNoticesLoaded(true);
        setStudentHandbooks(
          Array.isArray(handbooksData)
            ? handbooksData.filter((h: any) => h.year && h.fileUrl)
            : []
        );
        if (programmesData && programmesData.length > 0) setAcademicProgrammes(programmesData);
        if (academicsPortalData) setAcademicsPortal(academicsPortalData);
        setBrochures(Array.isArray(brochuresData) ? brochuresData : []);
        setProspectusList(Array.isArray(prospectusData) ? prospectusData : []);
      } catch (err) {
        console.error("Error loading home page Sanity data:", err);
      } finally {
        setQuickDrawersLoaded(true);
      }
    }
    loadData();
  }, []);

  // Auto transition hero slides continuously one by one every 4.5 seconds
  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setTimeout(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearTimeout(timer);
  }, [currentSlide, heroSlides.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  // Dynamically calculate hero banner height on tablet/desktop (mobile fits image natively with zero empty gap)
  const sectionRef = useRef<HTMLElement>(null);
  const [bannerHeight, setBannerHeight] = useState<string>("calc(100vh - 220px)");
  const [isDesktopViewport, setIsDesktopViewport] = useState<boolean>(false);

  useEffect(() => {
    const updateBannerHeight = () => {
      const desktop = window.innerWidth >= 640;
      setIsDesktopViewport(desktop);
      if (desktop && sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const sectionTop = rect.top + window.scrollY;
        const availableHeight = Math.max(340, window.innerHeight - sectionTop);
        setBannerHeight(`${availableHeight}px`);
      }
    };

    updateBannerHeight();
    window.addEventListener("resize", updateBannerHeight);
    const timer1 = setTimeout(updateBannerHeight, 150);
    const timer2 = setTimeout(updateBannerHeight, 600);

    return () => {
      window.removeEventListener("resize", updateBannerHeight);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Segregate Events & Activities into 2 parts:
  // Visible events filtered by startDate
  const visibleEvents = sanityEvents.filter((item) => getEventLifecycle(item).isVisible);

  // Upper part: Other / Conducted events whose event date is crossed (latest date first, oldest last)
  const otherEvents = visibleEvents
    .filter((item) => getEventLifecycle(item).status !== "upcoming")
    .sort((a, b) => getEventTimestamp(b) - getEventTimestamp(a));

  // Bottom part: Upcoming events & activities (oldest date first)
  const upcomingEvents = visibleEvents
    .filter((item) => getEventLifecycle(item).status === "upcoming")
    .sort((a, b) => getEventTimestamp(a) - getEventTimestamp(b));

  // Combined Events List: Upcoming events first, followed by Conducted / Earlier events
  const displayEvents = [...upcomingEvents, ...otherEvents];

  // Smooth auto-scroll for Events & Activities: glides down, pauses when upcoming events are out of sight, and smoothly resets to top
  useEffect(() => {
    const el = eventsListRef.current;
    if (!el || displayEvents.length <= 3) return;

    let animId: number;
    let lastTime = performance.now();
    let scrollPos = el.scrollTop;
    let isResetting = false;
    let pauseUntil = 0;

    const step = (now: number) => {
      const dt = (now - lastTime) / 1000;
      lastTime = now;

      if (isEventPaused) {
        scrollPos = el.scrollTop;
      } else if (now >= pauseUntil && !isResetting && el) {
        const separatorEl = conductedSeparatorRef.current;
        const maxScroll = el.scrollHeight - el.clientHeight;
        // When upcoming events are out of sight: separator has reached top (separatorEl.offsetTop)
        const scrollLimit = separatorEl
          ? Math.min(separatorEl.offsetTop, maxScroll)
          : maxScroll;

        if (scrollLimit > 10) {
          if (scrollPos >= scrollLimit) {
            scrollPos = scrollLimit;
            el.scrollTop = scrollLimit;
            pauseUntil = now + 4000; // Pause 4 seconds when upcoming ones are out of sight
            isResetting = true;
            setTimeout(() => {
              if (el) {
                el.scrollTo({ top: 0, behavior: "smooth" });
                scrollPos = 0;
                pauseUntil = performance.now() + 2500; // Pause 2.5s at top before restarting
                isResetting = false;
              }
            }, 4000);
          } else {
            scrollPos += 20 * dt;
            el.scrollTop = scrollPos;
          }
        }
      }
      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [isEventPaused, displayEvents.length]);

  return (
    <div className="flex flex-col w-full bg-slate-50/30 overflow-x-hidden selection:bg-[#002147]/10 selection:text-[#002147]">
      <h1 className="sr-only">
        St. Ann&apos;s College for Women – Empowering Women Through Quality Education in Guntur
      </h1>
      {/* ----------------------------------------------------
          1. HERO SLIDER SECTION (Visual Wow Factor)
          ---------------------------------------------------- */}
      <section
        ref={sectionRef}
        style={isDesktopViewport ? { height: bannerHeight } : undefined}
        className="relative w-full h-auto sm:min-h-[340px] bg-slate-950 overflow-hidden select-none transition-colors duration-300"
      >
          <div className="relative w-full sm:h-full">
            {heroSlides.map((slide, index) => {
              const isActive = index === currentSlide;
              const slideImg = (
                <div className="relative w-full sm:h-full overflow-hidden flex items-center justify-center">
                  {/* Foreground banner image: native aspect ratio on mobile (zero empty space), full-cover on desktop */}
                  <img
                    src={slide.imageUrl}
                    alt={slide.title || `St. Ann's College Banner ${index + 1}`}
                    className="relative z-10 w-full h-auto block sm:h-full object-contain sm:object-cover sm:object-top select-none drop-shadow-md"
                  />
                </div>
              );
              return (
                <div
                  key={slide._id || index}
                  className={`${
                    isActive
                      ? "relative opacity-100 z-10"
                      : "absolute inset-0 opacity-0 z-0 pointer-events-none"
                  } w-full sm:absolute sm:inset-0 sm:h-full transition-opacity duration-1000 ease-in-out`}
                >
                  {(() => {
                    const bannerHref = (slide.linkUrl || slide.cta1Link || "").trim();
                    if (!bannerHref) return slideImg;
                    const isExternal = /^https?:\/\//i.test(bannerHref);
                    if (isExternal) {
                      return (
                        <a
                          href={bannerHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block w-full sm:h-full"
                        >
                          {slideImg}
                        </a>
                      );
                    }
                    return (
                      <Link href={bannerHref} className="block w-full sm:h-full">
                        {slideImg}
                      </Link>
                    );
                  })()}
                </div>
              );
            })}
          </div>

          {/* Carousel Slider Controls */}
          {heroSlides.length > 1 && (
            <>
              <button
                onClick={handlePrevSlide}
                className="absolute left-1.5 sm:left-4 top-1/2 -translate-y-1/2 z-30 flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-2xl bg-black/40 hover:bg-black/60 border border-white/20 backdrop-blur-md text-white transition-all active:scale-95 shadow-lg cursor-pointer"
                aria-label="Previous Slide"
              >
                <ChevronLeft className="h-4 w-4 sm:h-6 sm:w-6" />
              </button>
              <button
                onClick={handleNextSlide}
                className="absolute right-1.5 sm:right-4 top-1/2 -translate-y-1/2 z-30 flex h-8 w-8 sm:h-12 sm:w-12 items-center justify-center rounded-lg sm:rounded-2xl bg-black/40 hover:bg-black/60 border border-white/20 backdrop-blur-md text-white transition-all active:scale-95 shadow-lg cursor-pointer"
                aria-label="Next Slide"
              >
                <ChevronRight className="h-4 w-4 sm:h-6 sm:w-6" />
              </button>
            </>
          )}

          {/* Floating Quick Jump: Notice Board & Events (Desktop/Tablet only) */}
          <div className="hidden sm:block absolute top-5 right-6 z-30 pointer-events-auto">
            <button
              type="button"
              onClick={() => scrollToSection("campus-highlights", "ring-amber-400/80")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-sm border-2 border-white/95 transition-all active:scale-95 cursor-pointer animate-notice-pulse-high hover:scale-105 select-none"
              title="Jump to Notice Board & Upcoming Events"
            >
              <Bell className="w-4 h-4 text-slate-950 fill-amber-200 shrink-0" />
              <span className="tracking-wide uppercase font-outfit whitespace-nowrap">Notice Board &amp; Events</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-950 shrink-0" />
            </button>
          </div>
        </section>

      {/* ----------------------------------------------------
          6. THREE-COLUMN HIGHLIGHTS: EVENTS, PRINCIPAL MESSAGE & NOTICES
          ---------------------------------------------------- */}
      <section id="campus-highlights" className="pt-2 pb-10 sm:pt-3 sm:pb-14 bg-gradient-to-b from-slate-100/70 via-white to-slate-50/80 border-b border-slate-200/90 select-none relative overflow-hidden transition-colors duration-300">
        {/* Subtle atmospheric ambient glows */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-10 -translate-y-1/2 w-80 h-80 bg-sky-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="mx-auto max-w-[1780px] px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch">
            
            {/* BOX 1: Events & Activities */}
            <div id="events-activities" className="scroll-mt-44 md:scroll-mt-52 flex flex-col bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:shadow-indigo-950/10 hover:border-indigo-200/80 transition-all duration-500 overflow-hidden group">
              {/* Compact Sleek Header */}
              <div className="bg-gradient-to-r from-[#002147] via-[#002d5f] to-[#0a3d78] text-white px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between relative overflow-hidden border-b border-indigo-950/40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent)] pointer-events-none" />
                <div className="flex items-center gap-2.5 relative z-10 min-w-0">
                  <div className="h-7 w-7 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner shrink-0">
                    <Calendar className="h-3.5 w-3.5 text-sky-300" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-outfit text-sm sm:text-base font-black tracking-tight text-white leading-tight truncate">
                      Events &amp; Activities
                    </h3>
                    <p className="text-[10px] font-medium text-sky-200/80 leading-none mt-0.5 truncate">
                      Campus workshops &amp; symposiums
                    </p>
                  </div>
                </div>
                <span className="relative z-10 px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-white/10 backdrop-blur-md border border-white/20 text-sky-200 uppercase tracking-widest flex items-center gap-1 shadow-xs shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Upcoming
                </span>
              </div>

              {/* Single Continuous Items List matching Notice Board format - clean continuous list ("one after another") */}
              {!eventsLoaded ? (
                <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-slate-50/40 min-h-[220px] sm:min-h-[340px]">
                  <div className="h-8 w-8 border-4 border-[#002147] border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-xs font-semibold text-slate-500">Loading events...</p>
                </div>
              ) : displayEvents.length > 0 ? (
                <div
                  ref={eventsListRef}
                  onMouseEnter={() => setIsEventPaused(true)}
                  onMouseLeave={() => setIsEventPaused(false)}
                  onTouchStart={() => setIsEventPaused(true)}
                  onTouchEnd={() => setIsEventPaused(false)}
                  className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[260px] sm:max-h-[460px] p-2 bg-white select-text no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                  {displayEvents.map((item, idx) => {
                    const isUpcoming = getEventLifecycle(item).status === "upcoming";
                    const isFirstConducted =
                      idx > 0 &&
                      !isUpcoming &&
                      getEventLifecycle(displayEvents[idx - 1]).status === "upcoming";
                    const calDate = formatEventCalendarBadge(item);

                    return (
                      <React.Fragment key={item._id || idx}>
                        {isFirstConducted && (
                          <div
                            ref={conductedSeparatorRef}
                            className="px-3.5 py-1.5 bg-slate-100/90 border-y border-slate-200/80 flex items-center justify-between select-none"
                          >
                            <div className="flex items-center gap-1.5">
                              <CheckCircle2 className="h-3.5 w-3.5 text-indigo-700 shrink-0" />
                              <span className="font-outfit text-[10.5px] font-black text-slate-700 tracking-wider uppercase">
                                Conducted Events &amp; Activities
                              </span>
                            </div>
                            <span className="text-[9.5px] font-bold px-2 py-0.2 rounded-full bg-slate-200 text-slate-600">
                              Archive
                            </span>
                          </div>
                        )}
                        <div
                          className={`py-2.5 px-2.5 sm:px-3 flex items-start gap-3 transition-colors group/item ${
                            isUpcoming ? "hover:bg-emerald-50/30" : "hover:bg-indigo-50/40"
                          }`}
                        >
                          {/* Two-Tone Calendar Date Tile on Left */}
                          {calDate ? (
                            <div className="w-[66px] sm:w-[72px] shrink-0 rounded-md overflow-hidden shadow-xs border border-[#002147]/20 flex flex-col text-center select-none mt-0.5">
                              <div className="bg-[#002147] text-white text-[11px] font-extrabold py-0.5 px-1 leading-tight">
                                {calDate.day}
                              </div>
                              <div className="bg-[#0099d8] text-white py-1 px-1 flex flex-col items-center justify-center leading-tight">
                                <span className="text-[10px] font-bold truncate max-w-full">
                                  {calDate.month}
                                </span>
                                <span className="text-[10px] font-extrabold opacity-95">
                                  {calDate.year}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="w-[66px] sm:w-[72px] shrink-0 rounded-md overflow-hidden shadow-xs border border-[#002147]/20 flex flex-col text-center select-none mt-0.5">
                              <div className="bg-[#002147] text-white py-1 flex items-center justify-center">
                                <Calendar className="h-3.5 w-3.5 text-amber-300" />
                              </div>
                              <div className="bg-[#0099d8] text-white text-[9.5px] font-bold py-1 px-1 leading-tight">
                                Event
                              </div>
                            </div>
                          )}

                          <div className="flex-1 min-w-0">
                            {isUpcoming && (
                              <div className="mb-1">
                                <UpcomingBadge />
                              </div>
                            )}
                            <div className="text-xs sm:text-[13px] font-medium text-slate-800 leading-snug">
                              <span className="font-semibold text-slate-900 group-hover/item:text-[#002147] transition-colors">
                                {item.title}
                              </span>
                              {!calDate && item.date && (
                                <span className="text-slate-600 font-normal"> ({item.date})</span>
                              )}
                              {" "}
                              <button
                                type="button"
                                onClick={() => handleEventDocClick(item)}
                                className={`inline-flex items-center gap-1 ml-1 px-2 py-0.5 rounded-md text-[10px] sm:text-[10.5px] font-bold transition-all duration-200 shadow-2xs cursor-pointer align-baseline group/btn ${
                                  isUpcoming
                                    ? "bg-emerald-50 hover:bg-[#002147] text-emerald-800 hover:text-white border border-emerald-200 hover:border-[#002147]"
                                    : "bg-indigo-50 hover:bg-[#002147] text-[#002147] hover:text-white border border-indigo-200 hover:border-[#002147]"
                                }`}
                                title="Click for more"
                              >
                                <FileText className={`h-3 w-3 shrink-0 transition-colors ${
                                  isUpcoming ? "text-emerald-600 group-hover/btn:text-white" : "text-indigo-600 group-hover/btn:text-white"
                                }`} />
                                <span>Click for more</span>
                              </button>
                            </div>
                            {item.organizer && (
                              <p className="text-[11px] text-slate-500 font-normal mt-0.5 line-clamp-1">
                                Organized by: {item.organizer}
                              </p>
                            )}
                          </div>
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              ) : (
                /* Coming Soon State */
                <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-slate-50/40 min-h-[220px] sm:min-h-[340px]">
                  <div className="h-16 w-16 rounded-3xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 mb-4 shadow-sm">
                    <Calendar className="h-7 w-7 text-indigo-600 animate-pulse" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-100/80 text-indigo-800 border border-indigo-200/80 mb-2">
                    <Sparkles className="h-3 w-3 text-indigo-600" /> Coming Soon
                  </span>
                  <h4 className="font-outfit text-base sm:text-lg font-bold text-slate-800">
                    Will be updated soon
                  </h4>
                  <p className="text-xs text-slate-500 max-w-xs mt-1.5 leading-relaxed">
                    Upcoming academic conferences, student workshops, and cultural galas will be updated here soon.
                  </p>
                </div>
              )}

              {/* Bottom Modern Button */}
              <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-center">
                <Link
                  href="/events"
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-[#002147] to-[#0a3d78] hover:from-[#002d5f] hover:to-[#0f4d96] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#002147]/15 transition-all duration-300 active:scale-98 group/btn"
                >
                  <span>More Events &amp; Activities</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* BOX 2: Principal Profile & Leadership Message */}
            <div id="principal-welcome" className="flex flex-col bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:shadow-indigo-950/10 hover:border-indigo-200/80 transition-all duration-500 overflow-hidden p-3.5 sm:p-4 justify-between group">
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-lg bg-amber-50 border border-amber-200/60 flex items-center justify-center shadow-xs">
                      <Quote className="h-3.5 w-3.5 text-amber-600" />
                    </div>
                    <h3 className="font-outfit text-sm sm:text-base font-black text-slate-900 leading-none">
                      Principal&apos;s Desk
                    </h3>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-amber-50 text-amber-700 border border-amber-200/70 uppercase tracking-wider">
                    Leadership
                  </span>
                </div>

                {/* Framed Photo with subtle glow */}
                <div className="w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-md aspect-[16/10] bg-slate-100 relative group/photo mt-4">
                  <img
                    src="/images/principal.jpg"
                    alt="Dr. Sr. Sandhya Thumma"
                    className="w-full h-full object-cover object-top group-hover/photo:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#002147]/40 via-transparent to-transparent opacity-0 group-hover/photo:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Name & Credentials */}
                <div className="text-center mt-4">
                  <h4 className="font-outfit text-lg sm:text-xl font-black text-slate-900 leading-tight">
                    Dr. Sr. Sandhya Thumma
                  </h4>
                  <p className="text-xs font-bold text-indigo-600 tracking-wider uppercase mt-1">
                    Principal, St. Ann&apos;s College
                  </p>
                  <p className="font-sans text-[11px] font-semibold text-slate-400 mt-0.5">
                    MBA, M.Com, M.Ed, Ph.D.
                  </p>
                </div>

                {/* Message Box with Watermark Quote */}
                <div className="mt-4 p-4 rounded-2xl bg-slate-50/90 border border-slate-100 relative overflow-hidden">
                  <Quote className="absolute -top-1 -right-1 h-12 w-12 text-indigo-100/50 pointer-events-none" />
                  <div className="flex items-center gap-1.5 mb-1.5 text-[#002147] relative z-10">
                    <FileText className="h-3.5 w-3.5 text-indigo-600" />
                    <span className="font-outfit text-xs font-black uppercase tracking-wider text-indigo-900">
                      Welcome Message
                    </span>
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-normal relative z-10">
                    &ldquo;Dear Students, Faculty, and Visitors, It is with great pleasure and enthusiasm that I welcome you to our Degree and PG College for Women&apos;s website.&rdquo;
                  </p>
                </div>
              </div>

              {/* Bottom Button */}
              <div className="mt-4 pt-2">
                <Link
                  href="/about/the-institution/head-of-the-institution"
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-[#002147] to-[#0a3d78] hover:from-[#002d5f] hover:to-[#0f4d96] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#002147]/15 transition-all duration-300 active:scale-98 group/btn"
                >
                  <span>Read Full Welcome Message</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* BOX 3: Notices */}
            <div id="notice-board" className="scroll-mt-44 md:scroll-mt-52 flex flex-col bg-white rounded-3xl border border-slate-200/90 shadow-xl shadow-slate-900/5 hover:shadow-2xl hover:shadow-indigo-950/10 hover:border-indigo-200/80 transition-all duration-500 overflow-hidden group">
              {/* Compact Sleek Header */}
              <div className="bg-gradient-to-r from-[#002147] via-[#002d5f] to-[#0a3d78] text-white px-3.5 py-2 sm:px-4 sm:py-2.5 flex items-center justify-between relative overflow-hidden border-b border-indigo-950/40">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent)] pointer-events-none" />
                <div className="flex items-center gap-2.5 relative z-10 min-w-0">
                  <div className="h-7 w-7 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-inner shrink-0">
                    <Bell className="h-3.5 w-3.5 text-rose-300" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-outfit text-sm sm:text-base font-black tracking-tight text-white leading-tight truncate">
                      Notice Board
                    </h3>
                    <p className="text-[10px] font-medium text-rose-200/80 leading-none mt-0.5 truncate">
                      Academic timetables &amp; circulars
                    </p>
                  </div>
                </div>
              </div>

              {/* Items List matching client requested format - clean continuous list ("one after another") */}
              {!noticesLoaded ? (
                <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-slate-50/40 min-h-[220px] sm:min-h-[340px]">
                  <div className="h-8 w-8 border-4 border-[#002147] border-t-transparent rounded-full animate-spin mb-3" />
                  <p className="text-xs font-semibold text-slate-500">Loading notices...</p>
                </div>
              ) : sortedNotices.length > 0 ? (
                <div
                  ref={noticeListRef}
                  onMouseEnter={() => setIsNoticePaused(true)}
                  onMouseLeave={() => setIsNoticePaused(false)}
                  onTouchStart={() => setIsNoticePaused(true)}
                  onTouchEnd={() => setIsNoticePaused(false)}
                  className="flex-1 divide-y divide-slate-100 overflow-y-auto max-h-[260px] sm:max-h-[460px] p-2 bg-white select-text no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
                  style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
                >
                  {displayNotices.map((item, idx) => {
                    const isNew = isNoticeNew(item.date, item.newUntil, item.isNew);
                    const isFirstStandard =
                      idx > 0 &&
                      !isNew &&
                      isNoticeNew(displayNotices[idx - 1].date, displayNotices[idx - 1].newUntil, displayNotices[idx - 1].isNew);

                    return (
                      <React.Fragment key={item._id || idx}>
                        {isFirstStandard && (
                          <div className="px-3.5 py-1.5 bg-slate-100/90 border-y border-slate-200/80 flex items-center justify-between select-none">
                            <span className="font-outfit text-[10.5px] font-black text-slate-700 tracking-wider uppercase">
                              Earlier Circulars &amp; Notices
                            </span>
                            <span className="text-[9.5px] font-bold px-2 py-0.2 rounded-full bg-slate-200 text-slate-600">
                              General
                            </span>
                          </div>
                        )}
                        <div
                          className="py-2.5 px-3 flex items-start gap-2.5 hover:bg-rose-50/40 transition-colors group/item"
                        >
                          <div className="shrink-0 flex items-center justify-center min-w-[32px]">
                            {isNew && <StarburstNewBadge />}
                          </div>
                          <Mail className={`h-4 w-4 shrink-0 stroke-[1.75] mt-0.5 transition-colors ${
                            isNew ? "text-rose-600 group-hover/item:text-[#002147]" : "text-slate-700 group-hover/item:text-[#002147]"
                          }`} />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs sm:text-[13px] font-medium text-slate-800 leading-snug">
                              <span
                                onClick={() => handleNoticeClick(item)}
                                className={`cursor-pointer transition-all ${
                                  isNew
                                    ? "text-[#002147] font-bold animate-[pulse_2.5s_ease-in-out_infinite] hover:text-rose-600"
                                    : "font-semibold text-slate-900 hover:text-[#002147]"
                                }`}
                              >
                                {item.title}
                              </span>
                              {item.date && (
                                <span className="text-slate-600 font-normal"> ({item.date})</span>
                              )}
                              {" "}
                              <button
                                type="button"
                                onClick={() => handleNoticeClick(item)}
                                className="inline-flex items-center gap-1 ml-1 px-2 py-0.5 rounded-md text-[10px] sm:text-[10.5px] font-bold bg-rose-50 hover:bg-[#002147] text-rose-800 hover:text-white border border-rose-200 hover:border-[#002147] transition-all duration-200 shadow-2xs cursor-pointer align-baseline group/btn"
                                title="Click for more"
                              >
                                <FileText className="h-3 w-3 shrink-0 text-rose-600 group-hover/btn:text-white transition-colors" />
                                <span>Click for more</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      </React.Fragment>
                    );
                  })}
                </div>
              ) : (
                /* Coming Soon State */
                <div className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-slate-50/40 min-h-[220px] sm:min-h-[340px]">
                  <div className="h-16 w-16 rounded-3xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 mb-4 shadow-sm">
                    <Bell className="h-7 w-7 text-rose-600 animate-pulse" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-rose-100/80 text-rose-800 border border-rose-200/80 mb-2">
                    <Sparkles className="h-3 w-3 text-rose-600" /> Coming Soon
                  </span>
                  <h4 className="font-outfit text-base sm:text-lg font-bold text-slate-800">
                    Will be updated soon
                  </h4>
                  <p className="text-xs text-slate-500 max-w-xs mt-1.5 leading-relaxed">
                    University examination schedules, timetables, and academic circulars will be updated here soon.
                  </p>
                </div>
              )}

              {/* Bottom Modern Button */}
              <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-center">
                <Link
                  href="/notices"
                  className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-gradient-to-r from-[#002147] to-[#0a3d78] hover:from-[#002d5f] hover:to-[#0f4d96] text-white font-bold text-xs sm:text-sm shadow-md shadow-[#002147]/15 transition-all duration-300 active:scale-98 group/btn"
                >
                  <span>More Notices &amp; Circulars</span>
                  <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ----------------------------------------------------
          7. DYNAMIC CAMPUS PHOTO GALLERY & VIDEO
          ---------------------------------------------------- */}
      <div className="transition-colors duration-300">
        <HomePhotoGallery galleries={galleries} />
      </div>

      {/* ----------------------------------------------------
          8. TOP RECRUITERS & CORPORATE PLACEMENT PARTNERS (FLOATING LTR)
          ---------------------------------------------------- */}
      <TopRecruitersSection />

      {/* ----------------------------------------------------
          11. BOTTOM ACTION & MAP
          ---------------------------------------------------- */}
      <section className="py-12 bg-slate-900 text-white select-none transition-colors duration-300">
          <div className="mx-auto max-w-[1780px] px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-indigo-300">
                  <Target className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-outfit text-sm font-black uppercase tracking-wider text-indigo-300 leading-none">
                    Official Mandates
                  </h4>
                  <p className="font-sans text-xs text-slate-400 mt-2 font-medium">
                    We are highly committed to NAAC guidelines &amp; compliance regulations for higher educational institutions.
                  </p>
                  <Link
                    href="/naac-peer-team"
                    className="inline-flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-bold mt-2"
                  >
                    NAAC Peer Team Visit <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-indigo-300">
                  <Building className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-outfit text-sm font-black uppercase tracking-wider text-indigo-300 leading-none">
                    Campus Admissions
                  </h4>
                  <p className="font-sans text-xs text-slate-400 mt-2 font-medium">
                    Direct convener &amp; management seats for UG Honours and AICTE approved PG (MCA &amp; MBA) programmes.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-indigo-300">
                  <ExternalLink className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="font-outfit text-sm font-black uppercase tracking-wider text-indigo-300 leading-none">
                    Apply Today
                  </h4>
                  <p className="font-sans text-xs text-slate-400 mt-2 font-medium">
                    Submit your online application enquiry now to reserve counseling support from our Help Desk.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (typeof window !== "undefined") {
                        window.dispatchEvent(new CustomEvent("open-admission-enquiry"));
                      }
                    }}
                    className="inline-flex items-center gap-1 text-xs text-indigo-400 hover:text-indigo-300 font-bold mt-2 cursor-pointer transition-colors"
                  >
                    Start Application <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      {/* ----------------------------------------------------
          FIXED LEFT NOTCH BUTTONS: Social Media Channels
          (Desktop only — mobile & tablet render social icons cleanly inside the top navigation bar)
          ---------------------------------------------------- */}
      <aside
        aria-label="Social Media Channels"
        className="hidden lg:flex fixed left-0 top-[60%] -translate-y-1/2 z-30 flex-col gap-1.5 select-none items-start"
      >
        {socialMediaButtons.map((btn) => (
          <a
            key={btn.name}
            href={btn.url}
            target="_blank"
            rel="noreferrer"
            title={`Follow St. Ann's on ${btn.name}`}
            className={`group flex items-center ${btn.bg} text-white pl-2.5 pr-2.5 py-2.5 rounded-r-2xl shadow-xl shadow-slate-950/20 border-r-2 border-y border-white/20 transition-all duration-300 transform -translate-x-1 hover:translate-x-0 cursor-pointer`}
          >
            <div className="shrink-0 flex items-center justify-center h-5 w-5">{btn.icon}</div>
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[120px] group-hover:pl-2 text-xs font-bold transition-all duration-300 ease-out font-sans">
              {btn.name}
            </span>
          </a>
        ))}
      </aside>

      {/* ----------------------------------------------------
          MOBILE BOTTOM-RIGHT FLOATING SOCIAL MEDIA FAB (Option A)
          ---------------------------------------------------- */}
      <div className="lg:hidden fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 select-none">
        {mobileSocialOpen && (
          <div className="flex flex-col items-end gap-2 mb-1 animate-fadeIn">
            {socialMediaButtons.map((btn) => (
              <a
                key={btn.name}
                href={btn.url}
                target="_blank"
                rel="noreferrer"
                onClick={() => setMobileSocialOpen(false)}
                className={`flex items-center gap-2 px-3 py-2 rounded-full ${btn.bg} text-white shadow-xl border border-white/25 text-xs font-bold active:scale-95 transition-transform`}
              >
                <span>{btn.name}</span>
                <span className="flex items-center justify-center h-4 w-4 shrink-0">
                  {btn.icon}
                </span>
              </a>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setMobileSocialOpen((prev) => !prev);
            setMobileResourcesOpen(false);
          }}
          aria-label={mobileSocialOpen ? "Close Social Channels" : "Follow Us on Social Media"}
          className={`relative flex items-center justify-center h-11 w-11 rounded-full shadow-2xl border-2 transition-all active:scale-95 cursor-pointer ${
            mobileSocialOpen
              ? "bg-amber-400 text-[#002147] border-white"
              : "bg-gradient-to-br from-[#001733] via-[#002147] to-[#0a3d78] text-amber-300 border-amber-400/90 hover:scale-105"
          }`}
        >
          {mobileSocialOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <>
              <svg className="h-5 w-5 text-amber-300 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <path d="M8 10h.01" />
                <path d="M12 10h.01" />
                <path d="M16 10h.01" />
              </svg>
              <span className="absolute -top-0.5 -right-0.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400 border-2 border-[#002147]" />
              </span>
            </>
          )}
        </button>
      </div>

      {/* ----------------------------------------------------
          FIXED RIGHT NOTCH BUTTONS: Programs, Newsletters, Magazines, Student Handbook, Brochures, Prospectus
          (Desktop only — mobile opens these via the bottom-left quick-resources FAB)
          ---------------------------------------------------- */}
      <aside
        aria-label="Academic & Publication Shortcuts"
        className="hidden lg:flex fixed right-0 top-[60%] -translate-y-1/2 z-30 flex-col gap-1.5 select-none items-end"
      >
        {rightShortcutButtons.map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setActiveRightDrawer(btn.id)}
            title={btn.title}
            className={`group flex flex-row-reverse items-center ${btn.bg} text-white pl-2.5 pr-2.5 py-2.5 rounded-l-2xl shadow-xl shadow-slate-950/20 border-l-2 border-y border-white/20 transition-all duration-300 transform translate-x-1 hover:translate-x-0 cursor-pointer`}
          >
            <div className="shrink-0 flex items-center justify-center h-5 w-5">{btn.icon}</div>
            <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[150px] group-hover:pr-2 text-xs font-bold transition-all duration-300 ease-out font-sans">
              {btn.name}
            </span>
          </button>
        ))}
      </aside>

      {/* ----------------------------------------------------
          MOBILE BOTTOM-LEFT FLOATING QUICK-RESOURCES FAB (Option A)
          ---------------------------------------------------- */}
      <div className="lg:hidden fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2 select-none">
        {mobileResourcesOpen && (
          <div className="flex flex-col items-start gap-2 mb-1 animate-fadeIn">
            {rightShortcutButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => {
                  setMobileResourcesOpen(false);
                  setActiveRightDrawer(btn.id);
                }}
                className={`flex items-center gap-2 px-3 py-2 rounded-full ${btn.bg} text-white shadow-xl border border-white/25 text-xs font-bold active:scale-95 transition-transform cursor-pointer`}
              >
                <span className="flex items-center justify-center h-4 w-4 shrink-0">
                  {btn.icon}
                </span>
                <span>{btn.name}</span>
              </button>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setMobileResourcesOpen((prev) => !prev);
            setMobileSocialOpen(false);
          }}
          aria-label={mobileResourcesOpen ? "Close Quick Resources" : "Open Programs & Publications"}
          title="Programs, Newsletters, Magazines, Handbook & Prospectus"
          className={`flex items-center justify-center h-11 w-11 rounded-full shadow-2xl border-2 transition-all active:scale-95 cursor-pointer ${
            mobileResourcesOpen
              ? "bg-amber-400 text-[#002147] border-white"
              : "bg-gradient-to-br from-[#001733] via-[#002147] to-[#0a3d78] text-amber-300 border-amber-400/90 hover:scale-105"
          }`}
        >
          {mobileResourcesOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <BookOpen className="h-5 w-5 text-amber-300" />
          )}
        </button>
      </div>

      {/* ----------------------------------------------------
          MODAL VIEWER FOR PROGRAMS, NEWSLETTERS, MAGAZINES, STUDENT HANDBOOK, BROCHURES & PROSPECTUS
          ---------------------------------------------------- */}
      {activeRightDrawer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 md:p-8 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          {/* Backdrop click to close */}
          <div
            className="absolute inset-0"
            onClick={() => setActiveRightDrawer(null)}
          />

          {/* Modal Box */}
          <div className="relative z-10 w-full max-w-6xl max-h-[92vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200">
            {/* Modal Top Header with Category Title & Close Button (No Tab Switcher) */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-gradient-to-r from-[#001730] via-[#002147] to-[#001730] text-white border-b border-indigo-950/80 select-none shrink-0 shadow-md">
              <div className="flex items-center gap-3 min-w-0 pr-4">
                <div className="h-8 w-8 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shrink-0">
                  {activeRightDrawer === "programs" && <GraduationCap className="h-4 w-4 text-blue-300" />}
                  {activeRightDrawer === "newsletters" && <Newspaper className="h-4 w-4 text-emerald-300" />}
                  {activeRightDrawer === "magazines" && <BookOpen className="h-4 w-4 text-indigo-300" />}
                  {activeRightDrawer === "handbook" && <ShieldCheck className="h-4 w-4 text-amber-300" />}
                  {activeRightDrawer === "brochures" && <FileSpreadsheet className="h-4 w-4 text-purple-300" />}
                  {activeRightDrawer === "prospectus" && <Compass className="h-4 w-4 text-sky-300" />}
                </div>
                <div className="min-w-0">
                  <h3 className="font-outfit text-sm sm:text-base font-bold text-white truncate leading-tight">
                    {activeRightDrawer === "programs" && "Academic Degree Programmes (UG & PG)"}
                    {activeRightDrawer === "newsletters" && "Monthly Newsletters"}
                    {activeRightDrawer === "magazines" && "College Annual Magazines"}
                    {activeRightDrawer === "handbook" && "Student Handbook & Code of Conduct"}
                    {activeRightDrawer === "brochures" && "College & Programme Brochures"}
                    {activeRightDrawer === "prospectus" && "Official College Prospectus"}
                  </h3>
                  <p className="font-sans text-[10.5px] text-slate-300 truncate">
                    St. Ann&apos;s College for womens, Gorantla,522034
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveRightDrawer(null)}
                className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer border border-white/10 shrink-0"
                aria-label="Close modal"
                title="Close (Esc)"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 overflow-y-auto bg-slate-50/50">
              {/* 1. PROGRAMS VIEW (From Academics Page) */}
              {activeRightDrawer === "programs" && (() => {
                const normalizeProgKey = (s: string) => (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
                const liveUgList = Array.isArray(academicsPortal?.ugProgrammes)
                  ? academicsPortal.ugProgrammes.map((p: any, idx: number) => {
                      const match = fallbackUgProgrammes.find((f) => normalizeProgKey(f.name) === normalizeProgKey(p.name));
                      return {
                        sNo: p.sNo || idx + 1,
                        name: p.name,
                        category: match?.category || "UG",
                        duration: match?.duration || "3 Years",
                        convenerQuota: p.convenerQuota ?? match?.convenerQuota ?? 0,
                        managementQuota: p.managementQuota ?? match?.managementQuota ?? 0,
                        totalIntake: p.sanctionedIntake ?? p.intake ?? match?.totalIntake ?? 0,
                        deptLink: match?.deptLink || "/academics/departments",
                        desc: match?.desc || "Undergraduate Honours programme affiliated to Acharya Nagarjuna University (ANU).",
                      };
                    })
                  : fallbackUgProgrammes;
                const livePgList = Array.isArray(academicsPortal?.pgProgrammes)
                  ? academicsPortal.pgProgrammes.map((p: any, idx: number) => {
                      const match = fallbackPgProgrammes.find((f) => normalizeProgKey(f.name) === normalizeProgKey(p.name));
                      return {
                        sNo: p.sNo || idx + 1,
                        name: p.name,
                        category: match?.category || "PG",
                        duration: match?.duration || "2 Years",
                        convenerQuota: p.convenerQuota ?? match?.convenerQuota ?? 0,
                        managementQuota: p.managementQuota ?? match?.managementQuota ?? 0,
                        totalIntake: p.sanctionedIntake ?? p.intake ?? match?.totalIntake ?? 0,
                        recognition: match?.recognition || "AICTE Approved",
                        deptLink: match?.deptLink || "/academics/departments",
                        desc: match?.desc || "AICTE-approved Postgraduate programme.",
                      };
                    })
                  : fallbackPgProgrammes;
                const totalIntakeSum =
                  liveUgList.reduce((acc: number, x: any) => acc + (Number(x.totalIntake) || 0), 0) +
                  livePgList.reduce((acc: number, x: any) => acc + (Number(x.totalIntake) || 0), 0);

                return (
                <div className="p-4 sm:p-8 max-w-[1400px] mx-auto animate-fadeIn flex flex-col gap-6 font-sans">
                  {/* Header Banner */}
                  <div className="bg-gradient-to-r from-[#001730] via-[#002147] to-[#0a3d78] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-md">
                    <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
                      <GraduationCap className="h-80 w-80" />
                    </div>
                    <div className="relative z-10 flex flex-col gap-2 max-w-3xl">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-widest uppercase bg-white/15 backdrop-blur px-3 py-1 rounded-full w-fit text-blue-100">
                        <GraduationCap className="h-3.5 w-3.5 text-blue-300" /> Academic Offerings • UG &amp; PG
                      </span>
                      <h2 className="font-outfit text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                        Academic Degree Programmes
                      </h2>
                      <p className="font-sans text-xs sm:text-sm text-blue-100/90 leading-relaxed font-medium">
                        Comprehensive curriculum architectures structured under Acharya Nagarjuna University (ANU) and AICTE New Delhi. Featuring Single Major with Minor framework for UG and industry-integrated PG programs.
                      </p>
                    </div>

                    {/* Quick Stats Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/15 text-xs">
                      <div className="flex flex-col">
                        <span className="text-[10px] text-blue-200 uppercase font-semibold">Total UG Programmes</span>
                        <span className="text-lg font-black font-outfit text-white">{liveUgList.length} Specializations</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-blue-200 uppercase font-semibold">Total PG Programmes</span>
                        <span className="text-lg font-black font-outfit text-white">{livePgList.length} AICTE Approved</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-blue-200 uppercase font-semibold">Annual Sanctioned Intake</span>
                        <span className="text-lg font-black font-outfit text-white">{totalIntakeSum} Seats</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] text-blue-200 uppercase font-semibold">Affiliation / Approval</span>
                        <span className="text-lg font-black font-outfit text-white">ANU &amp; AICTE</span>
                      </div>
                    </div>
                  </div>

                  {/* Sub-Tabs: All / UG / PG */}
                  <div className="flex items-center justify-between flex-wrap gap-3 pb-2 border-b border-slate-200">
                    <div className="flex items-center gap-2 bg-slate-200/80 p-1 rounded-2xl">
                      <button
                        type="button"
                        onClick={() => setProgramsTab("all")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          programsTab === "all"
                            ? "bg-white text-[#002147] shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        All Programmes ({liveUgList.length + livePgList.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setProgramsTab("ug")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          programsTab === "ug"
                            ? "bg-[#002147] text-white shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Undergraduate (UG) ({liveUgList.length})
                      </button>
                      <button
                        type="button"
                        onClick={() => setProgramsTab("pg")}
                        className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                          programsTab === "pg"
                            ? "bg-[#002147] text-white shadow-xs"
                            : "text-slate-600 hover:text-slate-900"
                        }`}
                      >
                        Postgraduate (PG) ({livePgList.length})
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <Link
                        href="/academics/academic-programmes/undergraduate-programmes"
                        onClick={() => setActiveRightDrawer(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002147] hover:text-blue-700 bg-blue-50 px-3 py-1.5 rounded-xl border border-blue-100 transition-colors"
                      >
                        <span>Full UG Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                      <Link
                        href="/academics/academic-programmes/postgraduate-programmes"
                        onClick={() => setActiveRightDrawer(null)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-900 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-xl border border-indigo-100 transition-colors"
                      >
                        <span>Full PG Details</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* PG Programmes Section (Shown when Tab is 'all' or 'pg') */}
                  {(programsTab === "all" || programsTab === "pg") && (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-100">
                          <Target className="h-4 w-4" />
                        </span>
                        <h3 className="font-outfit text-lg font-black text-slate-900">
                          Postgraduate Professional Programmes (PG)
                        </h3>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-amber-50 text-amber-700 border border-amber-200">
                          AICTE Approved
                        </span>
                      </div>

                      {livePgList.length === 0 ? (
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center text-xs text-slate-500 italic">
                          Will be updated soon
                        </div>
                      ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {livePgList.map((pg: any, idx: number) => (
                          <div
                            key={`${pg.sNo || idx}-${pg.name}`}
                            className="bg-white rounded-2xl p-5 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-indigo-300 transition-all flex flex-col justify-between group"
                          >
                            <div className="flex flex-col gap-3">
                              <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-purple-50 text-purple-700 text-[10px] font-bold uppercase tracking-wider border border-purple-100">
                                  {pg.category} Professional • {pg.duration}
                                </span>
                                <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                                  <Star className="h-3 w-3 fill-emerald-600 text-emerald-600" /> {pg.recognition}
                                </span>
                              </div>

                              <h4 className="font-outfit text-base font-bold text-slate-900 leading-snug group-hover:text-[#002147] transition-colors">
                                {pg.name}
                              </h4>

                              <p className="text-xs text-slate-600 leading-relaxed">
                                {pg.desc}
                              </p>

                              <div className="grid grid-cols-3 gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-100 text-[11px]">
                                <div className="flex flex-col">
                                  <span className="text-slate-400 text-[10px]">Convener</span>
                                  <span className="font-bold text-slate-700">{pg.convenerQuota} Seats</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-slate-400 text-[10px]">Management</span>
                                  <span className="font-bold text-slate-700">{pg.managementQuota} Seats</span>
                                </div>
                                <div className="flex flex-col">
                                  <span className="text-slate-400 text-[10px]">Total Intake</span>
                                  <span className="font-bold text-[#002147]">{pg.totalIntake} Seats</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 pt-4 mt-4 border-t border-slate-100">
                              <Link
                                href={pg.deptLink}
                                onClick={() => setActiveRightDrawer(null)}
                                className="flex-1 text-center py-2 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition-colors"
                              >
                                View Department
                              </Link>
                              <Link
                                href="/academics/academic-programmes/postgraduate-programmes"
                                onClick={() => setActiveRightDrawer(null)}
                                className="flex-1 text-center py-2 px-3 rounded-xl bg-[#002147] hover:bg-[#002b5c] text-white text-xs font-bold transition-colors"
                              >
                                Syllabus &amp; Intake
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                      )}
                    </div>
                  )}

                  {/* UG Programmes Section (Shown when Tab is 'all' or 'ug') */}
                  {(programsTab === "all" || programsTab === "ug") && (
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-50 text-blue-700 border border-blue-100">
                          <GraduationCap className="h-4 w-4" />
                        </span>
                        <h3 className="font-outfit text-lg font-black text-slate-900">
                          Undergraduate Honours Programmes (UG)
                        </h3>
                        <span className="text-xs font-bold px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                          Single Major + Minor
                        </span>
                      </div>

                      {liveUgList.length === 0 ? (
                        <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center text-xs text-slate-500 italic">
                          Will be updated soon
                        </div>
                      ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {liveUgList.map((ug: any, idx: number) => (
                          <div
                            key={`${ug.sNo || idx}-${ug.name}`}
                            className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-blue-300 transition-all flex flex-col justify-between group"
                          >
                            <div className="flex flex-col gap-2.5">
                              <div className="flex items-center justify-between">
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-blue-50 text-blue-700 text-[10px] font-bold uppercase tracking-wider border border-blue-100">
                                  {ug.category} Honours • {ug.duration}
                                </span>
                                <span className="text-[11px] font-bold text-[#002147] bg-slate-100 px-2 py-0.5 rounded">
                                  Intake: {ug.totalIntake}
                                </span>
                              </div>

                              <h4 className="font-outfit text-sm sm:text-base font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition-colors">
                                {ug.name}
                              </h4>

                              <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                                {ug.desc}
                              </p>

                              <div className="grid grid-cols-2 gap-2 bg-slate-50 p-2 rounded-xl border border-slate-100 text-[10.5px]">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400">Convener:</span>
                                  <span className="font-bold text-slate-700">{ug.convenerQuota}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400">Management:</span>
                                  <span className="font-bold text-slate-700">{ug.managementQuota}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-2 pt-3 mt-3 border-t border-slate-100">
                              <Link
                                href={ug.deptLink}
                                onClick={() => setActiveRightDrawer(null)}
                                className="flex-1 text-center py-1.5 px-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[11px] font-bold transition-colors"
                              >
                                Department
                              </Link>
                              <Link
                                href="/academics/academic-programmes/undergraduate-programmes"
                                onClick={() => setActiveRightDrawer(null)}
                                className="flex-1 text-center py-1.5 px-2 rounded-lg bg-[#002147] hover:bg-[#002b5c] text-white text-[11px] font-bold transition-colors"
                              >
                                Details
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                      )}
                    </div>
                  )}
                </div>
                );
              })()}

              {/* 2. NEWSLETTERS VIEW (Monthly Uploads) */}
              {activeRightDrawer === "newsletters" && (
                <NewslettersSection newsletters={newsletters} />
              )}

              {/* 3. MAGAZINES VIEW (Yearly Uploads) */}
              {activeRightDrawer === "magazines" && (
                <CollegeMagazinesSection magazines={magazines} />
              )}

              {/* 4. STUDENT HANDBOOK VIEW (Yearly Uploads) */}
              {activeRightDrawer === "handbook" && (
                <div className="p-4 sm:p-8 max-w-[1400px] mx-auto animate-fadeIn flex flex-col gap-6 font-sans">
                  {/* Header Banner */}
                  <div className="bg-gradient-to-r from-[#001730] via-[#78350f] to-[#b45309] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-md">
                    <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
                      <ShieldCheck className="h-80 w-80" />
                    </div>
                    <div className="relative z-10 flex flex-col gap-2 max-w-3xl">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-widest uppercase bg-white/15 backdrop-blur px-3 py-1 rounded-full w-fit text-amber-100">
                        <BookMarked className="h-3.5 w-3.5 text-amber-300" /> Regulatory Charters • Yearly Uploads
                      </span>
                      <h2 className="font-outfit text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                        Student Handbook &amp; Code of Conduct
                      </h2>
                      <p className="font-sans text-xs sm:text-sm text-amber-100/90 leading-relaxed font-medium">
                        Every student admitted to St. Ann&apos;s College is governed by the regulations set forth in the annual student handbook. It outlines institutional discipline, grading configs, attendance norms, and POSH Act guidelines.
                      </p>
                    </div>
                  </div>

                  {/* Filters & Search */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pb-2 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Search handbooks..."
                          value={handbookSearch}
                          onChange={(e) => setHandbookSearch(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-amber-500"
                        />
                      </div>
                      {handbookSearch && (
                        <button
                          type="button"
                          onClick={() => setHandbookSearch("")}
                          className="text-xs text-slate-400 hover:text-slate-600 px-2"
                        >
                          Clear
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-500">Year Filter:</span>
                      <select
                        value={handbookYearFilter}
                        onChange={(e) => setHandbookYearFilter(e.target.value)}
                        className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-700 focus:outline-none focus:border-amber-500"
                      >
                        <option value="ALL">All Academic Years</option>
                        {Array.from(new Set(studentHandbooks.map((h: any) => h.year))).filter(Boolean).map((y: any) => (
                          <option key={y} value={y}>{y}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Handbooks Grid or Empty State */}
                  {quickDrawersLoaded && studentHandbooks.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-500">
                      <BookMarked className="h-9 w-9 mx-auto mb-3 text-amber-500/70" />
                      <p className="font-outfit font-bold text-base text-slate-800">Will be updated soon</p>
                      <p className="text-xs text-slate-400 mt-1">Student handbooks will be uploaded here shortly.</p>
                    </div>
                  ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {studentHandbooks
                      .filter((h: any) => {
                        const matchesYear = handbookYearFilter === "ALL" || h.year === handbookYearFilter;
                        const matchesQuery =
                          !handbookSearch ||
                          (h.year && h.year.toLowerCase().includes(handbookSearch.toLowerCase())) ||
                          (h.title && h.title.toLowerCase().includes(handbookSearch.toLowerCase()));
                        return matchesYear && matchesQuery;
                      })
                      .map((h: any, idx: number) => (
                        <div
                          key={idx}
                          className="bg-white rounded-2xl p-5 border border-slate-200 shadow-2xs hover:shadow-lg hover:border-amber-300 transition-all flex flex-col justify-between group"
                        >
                          <div className="flex flex-col gap-3">
                            <div className="flex items-center justify-between">
                              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                                <Calendar className="h-3 w-3 text-amber-600" /> A.Y. {h.year}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                Official PDF
                              </span>
                            </div>

                            <div className="flex items-start gap-3 mt-1">
                              <div className="h-10 w-10 rounded-xl bg-amber-50 flex items-center justify-center text-amber-700 border border-amber-200 shrink-0 group-hover:scale-105 transition-transform">
                                <FileText className="h-5 w-5" />
                              </div>
                              <div>
                                <h4 className="font-outfit text-base font-bold text-slate-900 group-hover:text-amber-700 transition-colors leading-snug">
                                  {h.title || `Student Handbook ${h.year}`}
                                </h4>
                                <p className="text-xs text-slate-500 mt-0.5">
                                  Campus rules, academic discipline &amp; grading guide
                                </p>
                              </div>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 pt-4 mt-4 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => {
                                setPreviewModalFile({
                                  url: h.fileUrl,
                                  title: h.title || `Student Handbook ${h.year}`,
                                });
                              }}
                              className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>View Online</span>
                            </button>
                            <a
                              href={h.fileUrl}
                              download
                              className="h-9 w-9 flex items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors cursor-pointer shrink-0"
                              title="Download PDF"
                            >
                              <Download className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
                      ))}
                  </div>
                  )}

                  {/* Policies Callout */}
                  <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mt-2">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-xl bg-amber-600 text-white flex items-center justify-center shrink-0">
                        <ShieldCheck className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="font-outfit text-sm font-bold text-slate-900">
                          Statutory Student Welfare &amp; POSH Regulations
                        </h4>
                        <p className="text-xs text-slate-600">
                          Access institutional grievance redressal, anti-ragging policies, and women empowerment cell documentation.
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/student-support/statutory-cells/internal-complaints-committee-icc"
                      onClick={() => setActiveRightDrawer(null)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-700 hover:bg-amber-800 text-white text-xs font-bold transition-colors whitespace-nowrap shadow-xs"
                    >
                      <span>Statutory Policies</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}

              {/* 5. BROCHURES VIEW (Yearly Uploads) */}
              {activeRightDrawer === "brochures" && (
                <div className="p-4 sm:p-8 max-w-[1400px] mx-auto animate-fadeIn flex flex-col gap-6 font-sans">
                  {/* Header Banner */}
                  <div className="bg-gradient-to-r from-[#001730] via-[#581c87] to-[#7e22ce] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-md">
                    <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
                      <FileSpreadsheet className="h-80 w-80" />
                    </div>
                    <div className="relative z-10 flex flex-col gap-2 max-w-3xl">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-widest uppercase bg-white/15 backdrop-blur px-3 py-1 rounded-full w-fit text-purple-100">
                        <Layers className="h-3.5 w-3.5 text-purple-300" /> Publications • Yearly Uploads
                      </span>
                      <h2 className="font-outfit text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                        Official College Brochures &amp; Pamphlets
                      </h2>
                      <p className="font-sans text-xs sm:text-sm text-purple-100/90 leading-relaxed font-medium">
                        Explore our comprehensive promotional guides, flyers, and course roadmaps showcasing campus facilities, laboratory ecosystems, and academic pipelines.
                      </p>
                    </div>
                  </div>

                  {/* Brochures Grid or Empty State */}
                  {quickDrawersLoaded && brochures.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-500">
                      <FileSpreadsheet className="h-9 w-9 mx-auto mb-3 text-purple-500/70" />
                      <p className="font-outfit font-bold text-base text-slate-800">Will be updated soon</p>
                      <p className="text-xs text-slate-400 mt-1">Official college brochures and flyers will be published here shortly.</p>
                    </div>
                  ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {brochures.map((b: any) => (
                      <div
                        key={b._id || b.id}
                        className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-2xs hover:shadow-xl hover:border-purple-300 transition-all flex flex-col justify-between group"
                      >
                        <div className="flex flex-col gap-4">
                          {/* Image or PDF Cover Thumbnail */}
                          {(b.isImage || b.coverUrl) ? (
                            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 relative">
                              <img
                                src={b.coverUrl || b.fileUrl}
                                alt={b.title}
                                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-slate-900/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPreviewModalFile({ url: b.fileUrl || b.coverUrl, title: b.title });
                                  }}
                                  className="h-10 w-10 rounded-full bg-white text-[#002147] flex items-center justify-center shadow-md cursor-pointer hover:scale-110 transition-transform"
                                >
                                  <Eye className="h-5 w-5" />
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="aspect-[16/7] w-full rounded-2xl bg-gradient-to-br from-purple-50 via-slate-50 to-indigo-50 border border-purple-100 p-4 flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-12 w-12 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
                                  <FileText className="h-6 w-6" />
                                </div>
                                <div>
                                  <span className="text-[10px] font-bold text-purple-700 uppercase tracking-wider bg-purple-100 px-2 py-0.5 rounded">
                                    Official Document
                                  </span>
                                  <h4 className="font-outfit text-sm font-bold text-slate-800 mt-1">
                                    PDF Course Guide
                                  </h4>
                                </div>
                              </div>
                            </div>
                          )}

                          <div className="flex flex-col gap-1.5">
                            <div className="flex items-center justify-between">
                              <span className="text-[10px] font-bold text-purple-700 bg-purple-50 border border-purple-100 px-2 py-0.5 rounded-full uppercase tracking-wider">
                                A.Y. {b.academicYear}
                              </span>
                              <span className="text-[10px] font-bold text-slate-400">
                                {b.isImage ? "Image Flyer" : "PDF Brochure"}
                              </span>
                            </div>

                            <h3 className="font-outfit text-lg font-bold text-slate-900 group-hover:text-purple-700 transition-colors leading-snug">
                              {b.title}
                            </h3>
                            <p className="text-xs text-slate-500 font-medium">
                              {b.subtitle}
                            </p>
                            <p className="text-xs text-slate-600 leading-relaxed mt-1">
                              {b.description}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 pt-4 mt-4 border-t border-slate-100">
                          <button
                            type="button"
                            onClick={() => {
                              setPreviewModalFile({ url: b.fileUrl || b.coverUrl, title: b.title });
                            }}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>View Online</span>
                          </button>
                          <a
                            href={b.fileUrl || b.coverUrl}
                            download
                            className="flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-200 transition-colors cursor-pointer"
                          >
                            <Download className="h-3.5 w-3.5" />
                            <span>Download</span>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                  )}
                </div>
              )}

              {/* 6. PROSPECTUS VIEW (Yearly Uploads) */}
              {activeRightDrawer === "prospectus" && (
                <div className="p-4 sm:p-8 max-w-[1400px] mx-auto animate-fadeIn flex flex-col gap-6 font-sans">
                  {/* Header Banner */}
                  <div className="bg-gradient-to-r from-[#001730] via-[#0369a1] to-[#0284c7] text-white p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-md">
                    <div className="absolute right-0 top-0 opacity-10 transform translate-x-1/4 -translate-y-1/4 pointer-events-none">
                      <Compass className="h-80 w-80" />
                    </div>
                    <div className="relative z-10 flex flex-col gap-2 max-w-3xl">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-black tracking-widest uppercase bg-white/15 backdrop-blur px-3 py-1 rounded-full w-fit text-sky-100">
                        <Compass className="h-3.5 w-3.5 text-sky-300" /> Admissions &amp; Charter • Yearly Uploads
                      </span>
                      <h2 className="font-outfit text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                        Official College Prospectus
                      </h2>
                      <p className="font-sans text-xs sm:text-sm text-sky-100/90 leading-relaxed font-medium">
                        The comprehensive prospectus details academic curricula, eligibility norms, admission procedures, campus facilities, faculty strength, and institutional governance for the academic session.
                      </p>
                    </div>
                  </div>

                  {/* Prospectus Cards or Empty State */}
                  {quickDrawersLoaded && prospectusList.length === 0 ? (
                    <div className="bg-white border border-slate-200 rounded-3xl p-12 text-center text-slate-500">
                      <Compass className="h-9 w-9 mx-auto mb-3 text-sky-500/70" />
                      <p className="font-outfit font-bold text-base text-slate-800">Will be updated soon</p>
                      <p className="text-xs text-slate-400 mt-1">Official college prospectus editions will be uploaded here shortly.</p>
                    </div>
                  ) : (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {prospectusList.map((pros: any, idx: number) => {
                      const isFeatured = Boolean(pros.isCurrent) || (idx === 0 && !prospectusList.some((p: any) => p.isCurrent));
                      const hasFile = Boolean(pros.fileUrl);
                      const colSpanClass = isFeatured
                        ? prospectusList.length === 1
                          ? "lg:col-span-3"
                          : "lg:col-span-2"
                        : "";

                      if (isFeatured) {
                        return (
                          <div
                            key={pros._id || idx}
                            className={`${colSpanClass} bg-white rounded-3xl p-6 sm:p-8 border-2 border-sky-300/80 shadow-md flex flex-col justify-between group`}
                          >
                            <div className="flex flex-col gap-4">
                              <div className="flex items-center justify-between gap-2 flex-wrap">
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 text-sky-800 text-xs font-black uppercase tracking-wider border border-sky-200">
                                  <Star className="h-3.5 w-3.5 fill-sky-600 text-sky-600" /> Academic Session {pros.academicYear}
                                </span>
                                {pros.isCurrent && (
                                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
                                    Current Official Edition
                                  </span>
                                )}
                              </div>

                              <h3 className="font-outfit text-2xl sm:text-3xl font-black text-[#002147] tracking-tight leading-snug">
                                {pros.title}
                              </h3>

                              {pros.description && (
                                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                                  {pros.description}
                                </p>
                              )}

                              {Array.isArray(pros.highlights) && pros.highlights.length > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                                  {pros.highlights.map((hl: string, i: number) => (
                                    <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                                      <CheckCircle className="h-4 w-4 text-sky-600 shrink-0" />
                                      <span>{hl}</span>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-6 mt-6 border-t border-slate-100">
                              {hasFile ? (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setPreviewModalFile({
                                        url: pros.fileUrl,
                                        title: pros.title || "College Prospectus",
                                      });
                                    }}
                                    className="flex-1 flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold transition-all shadow-md cursor-pointer"
                                  >
                                    <Eye className="h-4 w-4" />
                                    <span>View Prospectus Online</span>
                                  </button>
                                  <a
                                    href={pros.fileUrl}
                                    download
                                    className="flex items-center justify-center gap-2 py-3 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-sm font-bold border border-slate-200 transition-colors cursor-pointer"
                                  >
                                    <Download className="h-4 w-4" />
                                    <span>Download PDF</span>
                                  </a>
                                </>
                              ) : (
                                <span className="text-xs font-semibold text-slate-500 italic">
                                  Document will be updated soon.
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={pros._id || idx}
                          className="bg-white rounded-3xl p-6 border border-slate-200 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                        >
                          <div className="flex flex-col gap-3.5">
                            {pros.academicYear && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[11px] font-bold uppercase tracking-wider w-fit">
                                {pros.academicYear}
                              </span>
                            )}

                            <h4 className="font-outfit text-xl font-bold text-slate-900 leading-snug">
                              {pros.title}
                            </h4>

                            {pros.description && (
                              <p className="text-xs text-slate-500 leading-relaxed">
                                {pros.description}
                              </p>
                            )}

                            {Array.isArray(pros.highlights) && pros.highlights.length > 0 && (
                              <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 text-xs text-slate-600 flex flex-col gap-1.5">
                                <span className="font-bold text-[#002147]">Includes:</span>
                                {pros.highlights.map((hl: string, i: number) => (
                                  <span key={i} className="text-[11px] text-slate-500">• {hl}</span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="flex flex-col gap-2 pt-4 mt-4 border-t border-slate-100">
                            {hasFile ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setPreviewModalFile({
                                      url: pros.fileUrl,
                                      title: pros.title || "College Prospectus Archive",
                                    });
                                  }}
                                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                                >
                                  <Eye className="h-3.5 w-3.5" />
                                  <span>View Archive Online</span>
                                </button>
                                <a
                                  href={pros.fileUrl}
                                  download
                                  className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors"
                                >
                                  <Download className="h-3.5 w-3.5" />
                                  <span>Download Archive</span>
                                </a>
                              </>
                            ) : (
                              <span className="text-xs font-semibold text-slate-500 italic">
                                Document will be updated soon.
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          DOCUMENT POPUP MODAL (For Events & Activities)
          When 1 doc: opens directly in new tab.
          When >1 doc: popup showing list of documents.
          ---------------------------------------------------- */}
      {activeDocModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          {/* Backdrop click to close */}
          <div
            className="absolute inset-0"
            onClick={() => setActiveDocModal(null)}
          />

          <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 animate-scaleUp">
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-[#001730] via-[#002147] to-[#0a3d78] text-white">
              <div className="flex items-center gap-2.5">
                <div className="h-7 w-7 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shrink-0">
                  <FileText className="h-3.5 w-3.5 text-sky-300" />
                </div>
                <div>
                  <h3 className="font-outfit text-sm sm:text-base font-bold leading-tight">
                    Event Documents &amp; Details
                  </h3>
                  <p className="text-[10px] sm:text-[10.5px] text-sky-200/80 leading-tight">
                    St. Ann&apos;s College for Women
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveDocModal(null)}
                className="h-7 w-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer border border-white/10 shrink-0"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto bg-slate-50/50">
              {/* Event Info Card: Order = event name -> banner -> tags -> Description -> files */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs space-y-3.5">
                {/* 1. Event Name */}
                <h4 className="font-outfit text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {activeDocModal.eventTitle}
                </h4>

                {/* 2. Banner */}
                {activeDocModal.bannerUrl && (
                  <div className="w-full rounded-2xl overflow-hidden border border-slate-200/80 shadow-xs bg-slate-100">
                    <img
                      src={activeDocModal.bannerUrl}
                      alt={activeDocModal.eventTitle}
                      className="w-full h-auto max-h-72 object-cover object-center rounded-2xl"
                    />
                  </div>
                )}

                {/* 3. Tags which are already present */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  {activeDocModal.eventDate && (
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      {activeDocModal.eventDate}
                    </span>
                  )}
                  {activeDocModal.organizer && (
                    <span className="inline-flex items-center gap-1 font-medium text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100">
                      <Users className="h-3.5 w-3.5 text-indigo-500" />
                      {activeDocModal.organizer}
                    </span>
                  )}
                </div>

                {/* 4. Description */}
                {activeDocModal.description && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      <Info className="h-3 w-3 text-indigo-500" />
                      <span>Event Overview</span>
                    </div>
                    <div className="bg-slate-50/90 rounded-xl p-3 border border-slate-200/70 border-l-4 border-l-[#002147] text-xs text-slate-700 leading-relaxed shadow-2xs">
                      {activeDocModal.description}
                    </div>
                  </div>
                )}
              </div>

              {/* Links List for Event */}
              {activeDocModal.links && activeDocModal.links.length > 0 && (
                <div>
                  <h5 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <ExternalLink className="h-3.5 w-3.5 text-sky-600" />
                      <span>Event Registration &amp; Official Links ({activeDocModal.links.length})</span>
                    </span>
                    <span className="text-[10px] font-bold text-sky-600 lowercase tracking-normal">
                      Click to open link
                    </span>
                  </h5>
                  <div className="space-y-2">
                    {activeDocModal.links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-left flex items-center justify-between p-3.5 rounded-2xl bg-white hover:bg-sky-50/60 border border-slate-200 hover:border-sky-300 shadow-2xs hover:shadow-md transition-all group/link cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-3">
                          <div className="h-10 w-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 group-hover/link:bg-sky-100 transition-colors">
                            <ExternalLink className="h-5 w-5 text-sky-600" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover/link:text-[#002147] truncate">
                              {link.title || link.url}
                            </p>
                            <p className="text-[11px] text-sky-600 underline font-mono truncate">
                              {link.url}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#002147] group-hover/link:bg-sky-700 text-white font-bold text-xs shadow-xs transition-colors">
                          <span>Visit Link</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Documents List */}
              <div>
                <h5 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2.5 flex items-center justify-between">
                  <span>Available Documents ({activeDocModal.documents.length})</span>
                  <span className="text-[10px] font-bold text-indigo-600 lowercase tracking-normal">
                    Click to view / download
                  </span>
                </h5>

                {activeDocModal.documents.length > 0 ? (
                  <div className="space-y-2.5">
                    {activeDocModal.documents.map((doc, idx) => (
                      <button
                        type="button"
                        key={idx}
                        onClick={() =>
                          setPreviewModalFile({
                            title: doc.title || doc.originalFilename || `Event Document ${idx + 1}`,
                            url: doc.url,
                          })
                        }
                        className="w-full text-left flex items-center justify-between p-3.5 rounded-2xl bg-white hover:bg-indigo-50/60 border border-slate-200 hover:border-indigo-300 shadow-2xs hover:shadow-md transition-all group/doc cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-3">
                          <div className="h-10 w-10 rounded-xl bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0 group-hover/doc:bg-rose-100 transition-colors">
                            <FileText className="h-5 w-5 text-rose-600" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover/doc:text-[#002147] truncate">
                              {doc.title || `Document ${idx + 1}`}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {doc.originalFilename || "Click to view PDF document"}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 group-hover/doc:bg-[#002147] text-white font-bold text-xs shadow-xs transition-colors">
                          <span>View PDF</span>
                          <FileText className="h-3.5 w-3.5" />
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-6 border border-slate-200 text-center">
                    <FileText className="h-10 w-10 text-slate-300 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-700">No Documents Attached Yet</p>
                    <p className="text-[11px] text-slate-500 mt-1 max-w-xs mx-auto">
                      The official circular and brochure for this event will be published shortly by the organizing department.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-slate-100 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveDocModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ----------------------------------------------------
          NOTICE DETAILS & DOCUMENTS POPUP MODAL (Notice Board)
          ---------------------------------------------------- */}
      {activeNoticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          {/* Backdrop click to close */}
          <div
            className="absolute inset-0"
            onClick={() => setActiveNoticeModal(null)}
          />

          <div className="relative z-10 w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 animate-scaleUp">
            {/* Modal Top Header */}
            <div className="flex items-center justify-between px-5 py-2.5 sm:px-6 sm:py-3 bg-gradient-to-r from-[#001730] via-[#002147] to-[#0a3d78] text-white">
              <div className="flex items-center gap-2.5">
                <div className="h-7 w-7 rounded-lg bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 shrink-0">
                  <Bell className="h-3.5 w-3.5 text-rose-300" />
                </div>
                <div>
                  <h3 className="font-outfit text-sm sm:text-base font-bold leading-tight">
                    Notice Details &amp; Circular
                  </h3>
                  <p className="text-[10px] sm:text-[10.5px] text-sky-200/80 leading-tight">
                    St. Ann&apos;s College for Women • Official Notice Board
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveNoticeModal(null)}
                className="h-7 w-7 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer border border-white/10 shrink-0"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto bg-slate-50/50">
              {/* Notice Info Card */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs space-y-3.5">
                {/* 1. Notice Title */}
                <h4 className="font-outfit text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                  {activeNoticeModal.title}
                </h4>

                {/* 2. Tags: Date, Category, NEW badge */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600">
                  {isNoticeNew(activeNoticeModal.date, activeNoticeModal.newUntil, activeNoticeModal.isNew) && <StarburstNewBadge />}
                  {activeNoticeModal.date && (
                    <span className="inline-flex items-center gap-1 font-semibold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/60">
                      <Calendar className="h-3.5 w-3.5 text-rose-600" />
                      {activeNoticeModal.date}
                    </span>
                  )}
                  {activeNoticeModal.category && (
                    <span className="inline-flex items-center gap-1 font-medium text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-100 uppercase tracking-wider text-[10px]">
                      {activeNoticeModal.category.replace(/-/g, " ")}
                    </span>
                  )}
                </div>

                {/* 3. Description / Notice Content */}
                {activeNoticeModal.description && (
                  <div className="pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      <Info className="h-3 w-3 text-indigo-500" />
                      <span>Official Notice Announcement</span>
                    </div>
                    <div className="bg-slate-50/90 rounded-xl p-3 border border-slate-200/70 border-l-4 border-l-[#002147] text-xs sm:text-[13px] text-slate-700 leading-relaxed shadow-2xs whitespace-pre-line">
                      {activeNoticeModal.description}
                    </div>
                  </div>
                )}
              </div>

              {/* Notice Poster / Circular Flyer (Option C) */}
              {activeNoticeModal.imageUrl && (
                <div className="bg-white rounded-2xl p-4 border border-emerald-200/90 shadow-2xs space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-emerald-900">
                      <ImageIcon className="h-4 w-4 text-emerald-600" />
                      <span>Official Notice Poster / Circular Flyer</span>
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setPreviewModalFile({
                          title: `${activeNoticeModal.title} - Poster`,
                          url: activeNoticeModal.imageUrl!,
                        })
                      }
                      className="text-[11px] font-bold text-emerald-700 hover:text-emerald-900 flex items-center gap-1 cursor-pointer transition-colors"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Enlarge Poster</span>
                    </button>
                  </div>
                  <div
                    onClick={() =>
                      setPreviewModalFile({
                        title: `${activeNoticeModal.title} - Poster`,
                        url: activeNoticeModal.imageUrl!,
                      })
                    }
                    className="relative rounded-xl overflow-hidden border border-emerald-200 bg-slate-900/5 hover:bg-slate-900/10 transition-all cursor-pointer group/poster flex items-center justify-center max-h-96"
                  >
                    <img
                      src={activeNoticeModal.imageUrl}
                      alt={activeNoticeModal.title}
                      className="w-full h-auto max-h-96 object-contain group-hover:scale-[1.01] transition-transform duration-200"
                    />
                    <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover/poster:opacity-100 transition-opacity flex items-center justify-center gap-2 text-white text-xs font-bold backdrop-blur-[1px]">
                      <Eye className="h-4 w-4" />
                      <span>Click to Zoom &amp; Pan Poster</span>
                    </div>
                  </div>
                </div>
              )}

              {/* ── SECTION FOR LINKS ── */}
              {activeNoticeModal.links && activeNoticeModal.links.length > 0 && (
                <div>
                  <h5 className="text-xs font-black uppercase tracking-wider text-slate-600 mb-2.5 flex items-center justify-between">
                    <span className="flex items-center gap-1.5">
                      <ExternalLink className="h-3.5 w-3.5 text-sky-600" />
                      <span>Official Links &amp; Portals ({activeNoticeModal.links.length})</span>
                    </span>
                    <span className="text-[10px] font-bold text-sky-600 lowercase tracking-normal">
                      Click to visit portal
                    </span>
                  </h5>

                  <div className="space-y-2">
                    {activeNoticeModal.links.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full text-left flex items-center justify-between p-3.5 rounded-2xl bg-white hover:bg-sky-50/60 border border-slate-200 hover:border-sky-300 shadow-2xs hover:shadow-md transition-all group/link cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0 pr-3">
                          <div className="h-10 w-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 group-hover/link:bg-sky-100 transition-colors">
                            <ExternalLink className="h-5 w-5 text-sky-600" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover/link:text-[#002147] truncate">
                              {link.title || link.url}
                            </p>
                            <p className="text-[11px] text-sky-600 underline font-mono truncate">
                              {link.url}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#002147] group-hover/link:bg-sky-700 text-white font-bold text-xs shadow-xs transition-colors">
                          <span>Open Link</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* ── SECTION FOR DOCUMENTS & PDFS ── */}
              <div>
                <h5 className="text-xs font-black uppercase tracking-wider text-slate-600 mb-2.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5 text-rose-600" />
                    <span>Attached Documents &amp; Circulars ({activeNoticeModal.documents.length})</span>
                  </span>
                  <span className="text-[10px] font-bold text-rose-600 lowercase tracking-normal">
                    Click to view / download
                  </span>
                </h5>

                {activeNoticeModal.documents.length > 0 ? (
                  <div className="space-y-2.5">
                    {activeNoticeModal.documents.map((doc, idx) => {
                      const isDocImg = doc.fileType === "image" || /\.(jpe?g|png|webp|gif|svg)$/i.test(doc.url || doc.originalFilename || "");
                      return (
                        <div
                          key={idx}
                          className="w-full flex items-center justify-between p-3.5 rounded-2xl bg-white hover:bg-rose-50/40 border border-slate-200 hover:border-rose-300 shadow-2xs hover:shadow-md transition-all group/doc"
                        >
                          <div className="flex items-center gap-3 min-w-0 pr-3">
                            <div className={`h-10 w-10 rounded-xl border flex items-center justify-center shrink-0 transition-colors ${
                              isDocImg ? "bg-emerald-50 border-emerald-100 group-hover/doc:bg-emerald-100" : "bg-rose-50 border-rose-100 group-hover/doc:bg-rose-100"
                            }`}>
                              {isDocImg ? (
                                <ImageIcon className="h-5 w-5 text-emerald-600" />
                              ) : (
                                <FileText className="h-5 w-5 text-rose-600" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs sm:text-sm font-bold text-slate-800 group-hover/doc:text-[#002147] truncate">
                                {doc.title || `Document ${idx + 1}`}
                              </p>
                              <p className="text-[11px] text-slate-400">
                                {doc.originalFilename || (isDocImg ? "Click to view image attachment" : "Click to view PDF document")}
                              </p>
                            </div>
                          </div>
                          <div className="shrink-0 flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                setPreviewModalFile({
                                  title: doc.title || (isDocImg ? "Notice Image" : "Notice Document PDF"),
                                  url: doc.url,
                                })
                              }
                              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-white font-bold text-xs shadow-xs transition-colors cursor-pointer ${
                                isDocImg ? "bg-emerald-600 hover:bg-emerald-700" : "bg-rose-600 hover:bg-[#002147]"
                              }`}
                            >
                              <span>{isDocImg ? "View Image" : "View PDF"}</span>
                              {isDocImg ? <ImageIcon className="h-3.5 w-3.5" /> : <FileText className="h-3.5 w-3.5" />}
                            </button>
                            <a
                              href={doc.url}
                              download
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200"
                              title="Download Attachment"
                            >
                              <Download className="h-4 w-4" />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white rounded-2xl p-5 border border-slate-200 text-center">
                    <FileText className="h-9 w-9 text-slate-300 mx-auto mb-1.5" />
                    <p className="text-xs font-bold text-slate-700">Digital Announcement</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 max-w-xs mx-auto">
                      Official circular published online. No downloadable PDF attachment required.
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-slate-100 border-t border-slate-200 flex justify-end">
              <button
                onClick={() => setActiveNoticeModal(null)}
                className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-xs transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* In-app Document & Flipbook Preview Modal for All Documents across the page */}
      <FilePreviewModal
        isOpen={!!previewModalFile}
        onClose={() => setPreviewModalFile(null)}
        fileUrl={previewModalFile?.url || ""}
        title={previewModalFile?.title || "Document Preview"}
      />
    </div>
  );
}
