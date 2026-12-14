"use client";

import React, { use, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  ClipboardCheck, ShieldCheck, Award, Target, FileText, 
  Sparkles, Clock, Image as ImageIcon, Phone, 
  ArrowRight, Mail, ChevronDown 
} from "lucide-react";
import { ContentRenderer } from "@/components/quality-assurance/ContentRenderer";
import { SubtextBox } from "@/components/ui/Heading1Notch";
import defaultQaData from "@/components/quality-assurance/quality-assurance-data.json";
import { QualityAssuranceData } from "@/types/quality-assurance";

// Normalized slug helper
function normalizeQaSlug(rawSlug?: string): string {
  if (!rawSlug || rawSlug === "iqac" || rawSlug === "about-iqac") return "about-iqac";
  if (rawSlug === "naac" || rawSlug === "naac-cycle-1") return "naac-cycle-1";
  if (rawSlug === "aqar" || rawSlug === "aqar-reports") return "aqar-reports";
  if (rawSlug === "meetings" || rawSlug === "iqac-meetings-planning") return "iqac-meetings-planning";
  if (rawSlug === "audit" || rawSlug === "quality-initiatives" || rawSlug === "feedback" || rawSlug === "surveys" || rawSlug === "iqac-audits-enhancement") return "iqac-audits-enhancement";
  if (rawSlug === "gallery" || rawSlug === "iqac-gallery") return "iqac-gallery";
  if (rawSlug === "best-practices") return "best-practices";
  if (rawSlug === "institutional-distinctiveness") return "institutional-distinctiveness";
  return rawSlug;
}

const navigationStructure = [
  {
    catSlug: "iqac-initiatives",
    title: "IQAC & ITS INITIATIVES",
    items: [
      { text: "1. About IQAC", slug: "about-iqac", icon: ClipboardCheck },
      { text: "2. IQAC Meetings & Quality Planning", slug: "iqac-meetings-planning", icon: Clock },
      { text: "3. IQAC Audits & Quality Enhancement", slug: "iqac-audits-enhancement", icon: Award },
      { text: "4. Best Practices", slug: "best-practices", icon: Target },
      { text: "5. Institutional Distinctiveness", slug: "institutional-distinctiveness", icon: Sparkles },
      { text: "6. IQAC Gallery", slug: "iqac-gallery", icon: ImageIcon },
    ]
  },
  {
    catSlug: "naac-accreditation",
    title: "NAAC & ACCREDITATION",
    items: [
      { text: "A. NAAC Accreditation – Cycle I", slug: "naac-cycle-1", icon: ShieldCheck },
      { text: "B. AQAR – Annual Quality Assurance Reports", slug: "aqar-reports", icon: FileText },
    ]
  }
];

interface QualityAssuranceClientProps {
  slug?: string[];
  initialData?: QualityAssuranceData | null;
}

export default function QualityAssuranceClient({ slug, initialData }: QualityAssuranceClientProps) {
  const pathname = usePathname();

  // Dynamic QA Dataset for sidebar sub-items
  const [qaData, setQaData] = useState<QualityAssuranceData>(
    initialData || (defaultQaData as unknown as QualityAssuranceData)
  );

  const rawMainSlug = slug?.[0] || "about-iqac";
  const hasGallery = Boolean(qaData.iqacGalleryTable && qaData.iqacGalleryTable.length > 0);
  const mainSlug = (normalizeQaSlug(rawMainSlug) === "iqac-gallery" && !hasGallery)
    ? "about-iqac"
    : normalizeQaSlug(rawMainSlug);
  const subSlug = slug?.[1];

  useEffect(() => {
    let isMounted = true;
    if (initialData) return;
    fetch("/api/quality-assurance", { cache: "no-store" })
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.data && isMounted) {
          setQaData(res.data);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, [initialData]);

  const isAqarActive = mainSlug === "aqar-reports";
  const isNaacActive = mainSlug === "naac-cycle-1";

  // Active year & cycle
  const currentAqarYear = (isAqarActive && subSlug)
    ? subSlug
    : (qaData.aqarReports?.[0]?.year || "2023-2024");

  const currentNaacCycle = (isNaacActive && subSlug)
    ? subSlug
    : (qaData.naacCycles?.[0]?.cycleId || "cycle-1");

  // Track accordion expand states in sidebar
  const [aqarExpanded, setAqarExpanded] = useState<boolean>(() => isAqarActive);
  const [naacExpanded, setNaacExpanded] = useState<boolean>(() => isNaacActive);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [headerHeight, setHeaderHeight] = useState<number>(140);

  useEffect(() => {
    const updateHeaderHeight = () => {
      const header = document.getElementById("main-header");
      if (header) {
        const height = header.getBoundingClientRect().height || header.offsetHeight;
        if (height > 0) {
          setHeaderHeight(Math.ceil(height));
        }
      }
    };

    updateHeaderHeight();

    let observer: ResizeObserver | null = null;
    const header = document.getElementById("main-header");
    if (header && typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(() => updateHeaderHeight());
      observer.observe(header);
    }

    window.addEventListener("resize", updateHeaderHeight);
    window.addEventListener("scroll", updateHeaderHeight, { passive: true });

    return () => {
      window.removeEventListener("resize", updateHeaderHeight);
      window.removeEventListener("scroll", updateHeaderHeight);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#fafbfc] font-sans text-slate-900 selection:bg-[#002147] selection:text-white">
      {/* Main Content Container (Sidebar on Left, Data Elements on Right) */}
      <div className="max-w-[1600px] mx-auto pt-3 pb-8 sm:py-6 px-3 sm:px-5 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7">

          {/* Left: Redesigned Collegiate Sidebar (Desktop Only) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div
              className="sticky select-none h-fit overflow-y-auto no-scrollbar border-2 border-slate-200/90 p-4 sm:p-5 rounded-[2rem] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col gap-6"
              style={{
                top: `${headerHeight + 16}px`,
                maxHeight: `calc(100vh - ${headerHeight + 32}px)`,
                backgroundColor: "var(--sidebar-container-bg, #eaeff5)",
                scrollbarWidth: "none",
                msOverflowStyle: "none"
              }}
            >
              {/* Sidebar Heading Banner */}
              <div
                className="text-white px-4 py-3.5 rounded-2xl flex items-center gap-3.5 shadow-sm border transition-colors duration-200 shrink-0"
                style={{
                  background: "var(--sidebar-bg, #1e40af)",
                  borderColor: "var(--sidebar-border, rgba(30, 64, 175, 0.3))",
                  color: "var(--sidebar-text, #ffffff)"
                }}
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 text-white shrink-0 backdrop-blur-xs shadow-inner">
                  <ShieldCheck className="h-4.5 w-4.5" />
                </span>
                <div className="flex flex-col min-w-0">
                  <div
                    className="font-outfit text-sm sm:text-base font-black uppercase tracking-wider truncate leading-tight"
                    style={{ color: "var(--sidebar-text, #ffffff)" }}
                  >
                    Quality Assurance
                  </div>
                  <span
                    className="text-[10px] sm:text-[11px] opacity-85 font-medium truncate mt-0.5"
                    style={{ color: "var(--sidebar-text, #ffffff)" }}
                  >
                    IQAC &amp; Accreditation Portal
                  </span>
                </div>
              </div>

              {/* Navigation Category Groups */}
              <nav className="flex flex-col gap-5">
                {navigationStructure.map((group, idx) => (
                  <div key={idx} className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2 px-1 pb-1 border-b border-slate-300/70">
                      <span
                        className="h-1.5 w-1.5 rounded-full shrink-0 transition-colors duration-200"
                        style={{ background: "var(--sidebar-bg, #1e40af)" }}
                      />
                      <h4 className="font-outfit text-xs font-extrabold text-[#002147] uppercase tracking-wider select-none">
                        {group.title}
                      </h4>
                    </div>

                    <div className="flex flex-col gap-1 mt-1">
                      {group.items
                        .filter((item) => {
                          if (item.slug === "iqac-gallery" && !hasGallery) return false;
                          return true;
                        })
                        .map((item, i) => {
                        const isAqarItem = item.slug === "aqar-reports";
                        const isNaacItem = item.slug === "naac-cycle-1";
                        const isActive = mainSlug === item.slug;
                        const ItemIcon = item.icon;

                        // AQAR expandable item with sub-items
                        if (isAqarItem) {
                          return (
                            <div key={i} className="flex flex-col">
                              <button
                                type="button"
                                onClick={() => setAqarExpanded((prev) => !prev)}
                                className={`w-full group font-sans text-xs md:text-sm py-2.5 px-3 rounded-xl transition-all duration-200 flex items-center justify-between select-none cursor-pointer text-left ${
                                  isActive
                                    ? "font-bold shadow-xs text-white"
                                    : "text-slate-700 hover:text-blue-800 hover:bg-white/80 hover:translate-x-1 font-semibold"
                                }`}
                                style={
                                  isActive
                                    ? {
                                        background: "var(--sidebar-bg, #1e40af)",
                                        borderColor: "var(--sidebar-border, #1e40af)",
                                        color: "var(--sidebar-text, #ffffff)",
                                        boxShadow: "0 2px 8px -1px rgba(30, 64, 175, 0.25)"
                                      }
                                    : undefined
                                }
                              >
                                <div className="flex items-center gap-2.5 truncate">
                                  <ItemIcon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-slate-500 group-hover:text-blue-600"}`} />
                                  <span className="truncate">{item.text}</span>
                                </div>
                                <ChevronDown
                                  className={`h-3.5 w-3.5 transition-transform duration-200 shrink-0 ${
                                    aqarExpanded ? "rotate-180" : ""
                                  } ${isActive ? "text-white" : "text-slate-400 group-hover:text-blue-700"}`}
                                />
                              </button>

                              {/* Sub-items list for AQAR academic years */}
                              {aqarExpanded && qaData.aqarReports && qaData.aqarReports.length > 0 && (
                                <div className="ml-4 pl-3 border-l-2 border-indigo-200/80 flex flex-col gap-1 mt-1 mb-1.5 animate-fade-in">
                                  {qaData.aqarReports.map((rep) => {
                                    const isSelectedYear = isActive && currentAqarYear === rep.year;
                                    return (
                                      <Link
                                        key={rep.year}
                                        href={`/quality-assurance/aqar-reports/${rep.year}`}
                                        className={`text-xs py-2 px-3 rounded-xl transition-all flex items-center justify-between select-none ${
                                          isSelectedYear
                                            ? "bg-[#002147] text-white font-black shadow-xs"
                                            : "text-slate-700 hover:text-blue-900 hover:bg-white/90 font-medium"
                                        }`}
                                      >
                                        <span className="flex items-center gap-2 truncate">
                                          <span
                                            className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                              isSelectedYear ? "bg-emerald-400" : "bg-slate-400"
                                            }`}
                                          />
                                          <span className="truncate">{rep.year}</span>
                                        </span>
                                        {isSelectedYear && (
                                          <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                                        )}
                                      </Link>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        }

                        // NAAC expandable item with sub-items
                        if (isNaacItem) {
                          return (
                            <div key={i} className="flex flex-col">
                              <button
                                type="button"
                                onClick={() => setNaacExpanded((prev) => !prev)}
                                className={`w-full group font-sans text-xs md:text-sm py-2.5 px-3 rounded-xl transition-all duration-200 flex items-center justify-between select-none cursor-pointer text-left ${
                                  isActive
                                    ? "font-bold shadow-xs text-white"
                                    : "text-slate-700 hover:text-blue-800 hover:bg-white/80 hover:translate-x-1 font-semibold"
                                }`}
                                style={
                                  isActive
                                    ? {
                                        background: "var(--sidebar-bg, #1e40af)",
                                        borderColor: "var(--sidebar-border, #1e40af)",
                                        color: "var(--sidebar-text, #ffffff)",
                                        boxShadow: "0 2px 8px -1px rgba(30, 64, 175, 0.25)"
                                      }
                                    : undefined
                                }
                              >
                                <div className="flex items-center gap-2.5 truncate">
                                  <ItemIcon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-slate-500 group-hover:text-blue-600"}`} />
                                  <span className="truncate">{item.text}</span>
                                </div>
                                <ChevronDown
                                  className={`h-3.5 w-3.5 transition-transform duration-200 shrink-0 ${
                                    naacExpanded ? "rotate-180" : ""
                                  } ${isActive ? "text-white" : "text-slate-400 group-hover:text-blue-700"}`}
                                />
                              </button>

                              {/* Sub-items list for NAAC Cycles */}
                              {naacExpanded && qaData.naacCycles && qaData.naacCycles.length > 0 && (
                                <div className="ml-4 pl-3 border-l-2 border-indigo-200/80 flex flex-col gap-1 mt-1 mb-1.5 animate-fade-in">
                                  {qaData.naacCycles.map((cycle) => {
                                    const isSelectedCycle = isActive && currentNaacCycle === cycle.cycleId;
                                    return (
                                      <Link
                                        key={cycle.cycleId}
                                        href={`/quality-assurance/naac-cycle-1/${cycle.cycleId}`}
                                        className={`text-xs py-2 px-3 rounded-xl transition-all flex items-center justify-between select-none ${
                                          isSelectedCycle
                                            ? "bg-[#002147] text-white font-black shadow-xs"
                                            : "text-slate-700 hover:text-blue-900 hover:bg-white/90 font-medium"
                                        }`}
                                      >
                                        <span className="flex items-center gap-2 truncate">
                                          <span
                                            className={`h-1.5 w-1.5 rounded-full shrink-0 ${
                                              isSelectedCycle ? "bg-emerald-400" : "bg-slate-400"
                                            }`}
                                          />
                                          <span className="truncate">{cycle.cycleName}</span>
                                        </span>
                                        {isSelectedCycle && (
                                          <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0" />
                                        )}
                                      </Link>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          );
                        }

                        // Standard navigation item
                        const fullHref = `/quality-assurance/${item.slug}`;
                        return (
                          <Link
                            key={i}
                            href={fullHref}
                            className={`group font-sans text-xs md:text-sm py-2.5 px-3 rounded-xl transition-all duration-200 flex items-center justify-between select-none ${
                              isActive
                                ? "font-bold shadow-xs text-white"
                                : "text-slate-700 hover:text-blue-800 hover:bg-white/80 hover:translate-x-1.5 font-semibold"
                            }`}
                            style={
                              isActive
                                ? {
                                    background: "var(--sidebar-bg, #1e40af)",
                                    borderColor: "var(--sidebar-border, #1e40af)",
                                    color: "var(--sidebar-text, #ffffff)",
                                    boxShadow: "0 2px 8px -1px rgba(30, 64, 175, 0.25)"
                                  }
                                : undefined
                            }
                          >
                            <div className="flex items-center gap-2.5 truncate">
                              <ItemIcon className={`h-4 w-4 shrink-0 ${isActive ? "text-white" : "text-slate-500 group-hover:text-blue-600"}`} />
                              <span className="truncate">{item.text}</span>
                            </div>
                            {isActive ? (
                              <span className="h-1.5 w-1.5 rounded-full bg-white shrink-0 shadow-xs" />
                            ) : (
                              <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-blue-700 transition-all duration-200 group-hover:translate-x-0.5 shrink-0 opacity-60 group-hover:opacity-100" />
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>

              {/* Sidebar Contact Card */}
              <div
                className="text-white rounded-2xl p-4 shadow-sm relative overflow-hidden group shrink-0 border transition-colors duration-200"
                style={{
                  background: "linear-gradient(135deg, #002147 0%, #0d3b66 100%)",
                  borderColor: "rgba(255, 255, 255, 0.1)"
                }}
              >
                <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4 pointer-events-none group-hover:scale-105 transition-transform">
                  <ShieldCheck className="h-28 w-28 text-white" />
                </div>
                <div className="relative z-10 flex flex-col gap-2 font-sans">
                  <h4 className="font-outfit font-black text-sm tracking-tight text-white flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-emerald-400" /> IQAC Enquiries?
                  </h4>
                  <p className="text-blue-100/80 text-[11px] leading-relaxed font-medium">
                    Connect with the IQAC coordinator for queries related to accreditation, feedback, and quality reports.
                  </p>
                  <div className="flex flex-col gap-1.5 border-t border-white/10 pt-2.5 text-[11px]">
                    <a href="tel:+918632231381" className="flex items-center gap-2 hover:text-blue-200 font-bold transition-colors text-blue-100">
                      <Phone className="h-3.5 w-3.5 text-blue-300 shrink-0" /> +91 863 2231381
                    </a>
                    <a href="mailto:iqac@stannscollege.com" className="flex items-center gap-2 hover:text-blue-200 font-bold transition-colors text-blue-100">
                      <Mail className="h-3.5 w-3.5 text-blue-300 shrink-0" /> iqac@stannscollege.com
                    </a>
                  </div>
                </div>
              </div>

            </div>
          </aside>

          {/* Right: Dynamic Component Content */}
          <main className="lg:col-span-9 flex flex-col gap-4 sm:gap-5 mb-10">
            <SubtextBox>
              Dedicated to institutional excellence, quality culture, continuous academic enhancement, and NAAC benchmarks at St. Ann&apos;s College for Women.
            </SubtextBox>
            <ContentRenderer slug={mainSlug} subSlug={subSlug} portalData={qaData} />
          </main>

        </div>
      </div>
    </div>
  );
}
