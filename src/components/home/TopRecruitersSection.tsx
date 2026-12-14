"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import {
  Briefcase,
  ArrowRight,
  TrendingUp,
  Award,
  ExternalLink,
  X,
  FileText,
  Building2,
} from "lucide-react";

interface Recruiter {
  id: string;
  name: string;
  category: string;
  roles: string;
  packageRange: string;
  placedCount?: number;
  featuredColor: string;
  logo: React.ReactNode;
}

const FALLBACK_CARD_COLORS = [
  "border-blue-200 hover:border-blue-400 bg-gradient-to-b from-white to-blue-50/30",
  "border-indigo-200 hover:border-indigo-400 bg-gradient-to-b from-white to-indigo-50/30",
  "border-sky-200 hover:border-sky-400 bg-gradient-to-b from-white to-sky-50/30",
  "border-emerald-200 hover:border-emerald-400 bg-gradient-to-b from-white to-emerald-50/30",
  "border-amber-200 hover:border-amber-400 bg-gradient-to-b from-white to-amber-50/30",
  "border-teal-200 hover:border-teal-400 bg-gradient-to-b from-white to-teal-50/30",
];

function mapAdminRecruiter(item: any, idx: number): Recruiter {
  const displayName = item?.name || "Corporate Partner";
  const shortCode = (item?.short || displayName.slice(0, 3) || "REC").toUpperCase();
  const subLabel = item?.tag || item?.sector || "Placement Partner";

  const logoNode = (
    <div className="flex items-center gap-2.5 min-w-0">
      {item?.logoUrl ? (
        <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 p-0.5 flex items-center justify-center shrink-0 overflow-hidden shadow-xs">
          <img
            src={item.logoUrl}
            alt={displayName}
            className="w-full h-full object-contain"
          />
        </div>
      ) : (
        <div
          className={`w-9 h-9 rounded-lg bg-gradient-to-br ${
            item?.color || "from-[#002147] to-blue-900"
          } flex items-center justify-center text-white font-black text-[10px] shrink-0 shadow-xs`}
        >
          {shortCode}
        </div>
      )}
      <div className="flex flex-col text-left leading-none min-w-0">
        <span className="font-extrabold text-[12.5px] tracking-tight text-slate-900 truncate max-w-[140px] sm:max-w-[165px]">
          {displayName}
        </span>
        <span className="text-[8px] font-bold text-slate-500 uppercase tracking-wider truncate max-w-[140px] sm:max-w-[165px] mt-0.5">
          {subLabel}
        </span>
      </div>
    </div>
  );

  const parsedCount =
    item?.placedCount !== undefined && item?.placedCount !== "" && Number(item.placedCount) > 0
      ? Number(item.placedCount)
      : undefined;

  return {
    id: item?.id || `rec-${idx}`,
    name: displayName,
    category: item?.sector || item?.tag || "Corporate Partner",
    roles: item?.roles || "Graduate Trainee",
    packageRange: item?.packageRange || item?.roles || "Campus Drive",
    placedCount: parsedCount,
    featuredColor: FALLBACK_CARD_COLORS[idx % FALLBACK_CARD_COLORS.length],
    logo: logoNode,
  };
}

function buildMarqueeLoop(items: Recruiter[], minItems = 6): Recruiter[] {
  if (items.length === 0) return [];
  const padded = [...items];
  while (padded.length < minItems) {
    padded.push(...items);
  }
  return [...padded, ...padded];
}

interface TopRecruitersSectionProps {
  customConfig?: any;
}

interface CompanyWiseStatItem {
  year?: string;
  title?: string;
  fileUrl?: string;
}

interface PlacementStatsData {
  selections2024_25?: string;
  selections2025_26?: string;
  companyWiseStats?: CompanyWiseStatItem[];
}

export default function TopRecruitersSection({ customConfig }: TopRecruitersSectionProps) {
  const [statsModalOpen, setStatsModalOpen] = useState(false);
  const [selectedStatIdx, setSelectedStatIdx] = useState(0);
  const [liveRecruiters, setLiveRecruiters] = useState<Recruiter[]>([]);
  const [liveStats, setLiveStats] = useState<PlacementStatsData | null>(null);
  const [recruitersLoaded, setRecruitersLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    async function loadRecruiters() {
      try {
        const res = await fetch("/api/placements", { cache: "no-store" });
        const json = await res.json();
        const rawList = json?.data?.recruiters;
        if (isMounted && json?.success) {
          if (Array.isArray(rawList)) {
            setLiveRecruiters(rawList.map((item: any, idx: number) => mapAdminRecruiter(item, idx)));
          }
          if (json?.data?.statistics) {
            setLiveStats(json.data.statistics);
          }
        }
      } catch {
        // Leave empty state on network failure
      } finally {
        if (isMounted) {
          setRecruitersLoaded(true);
        }
      }
    }
    loadRecruiters();
    return () => {
      isMounted = false;
    };
  }, []);

  const companyWiseStats = useMemo(() => {
    const list = liveStats?.companyWiseStats;
    return Array.isArray(list) ? list.filter((item) => item?.fileUrl) : [];
  }, [liveStats]);

  useEffect(() => {
    if (selectedStatIdx >= companyWiseStats.length && companyWiseStats.length > 0) {
      setSelectedStatIdx(0);
    }
  }, [companyWiseStats.length, selectedStatIdx]);

  const { row1Loop, row2Loop } = useMemo(() => {
    if (liveRecruiters.length === 0) {
      return { row1Loop: [], row2Loop: [] };
    }
    const mid = Math.ceil(liveRecruiters.length / 2);
    const firstHalf = liveRecruiters.slice(0, mid);
    const secondHalf = liveRecruiters.length > 1 ? liveRecruiters.slice(mid) : liveRecruiters;
    return {
      row1Loop: buildMarqueeLoop(firstHalf),
      row2Loop: buildMarqueeLoop(secondHalf),
    };
  }, [liveRecruiters]);

  const renderRecruiterCard = (recruiter: Recruiter, idx: number) => (
    <div
      key={`${recruiter.id}-${idx}`}
      className={`w-64 sm:w-80 shrink-0 p-3 sm:p-4 rounded-2xl border ${recruiter.featuredColor} shadow-2xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 cursor-pointer backdrop-blur-xs flex flex-col justify-between gap-2.5 sm:gap-3`}
      onClick={() => setStatsModalOpen(true)}
    >
      <div className="flex items-center justify-between gap-2">
        {recruiter.logo}
        {recruiter.placedCount && (
          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[10px] font-extrabold shrink-0 border border-slate-200">
            {recruiter.placedCount} Placed
          </span>
        )}
      </div>

      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2 text-[11px]">
        <span className="font-semibold text-slate-500 truncate max-w-[130px] sm:max-w-[150px]">
          {recruiter.category}
        </span>
        <span className="font-bold text-slate-800 text-[10.5px] truncate max-w-[120px] sm:max-w-[140px]">
          {recruiter.packageRange}
        </span>
      </div>
    </div>
  );

  const customPad =
    customConfig?.layout?.paddingY === "compact"
      ? "32px"
      : customConfig?.layout?.paddingY === "spacious"
      ? "80px"
      : customConfig?.layout?.paddingY === "extra"
      ? "112px"
      : undefined;

  return (
    <section
      style={{
        background:
          customConfig?.colors?.isGradient && customConfig?.colors?.bgGradient
            ? customConfig.colors.bgGradient
            : customConfig?.colors?.bgColor || undefined,
        ...(customPad ? { paddingTop: customPad, paddingBottom: customPad } : {}),
      }}
      className={`relative overflow-hidden bg-gradient-to-b from-slate-50/40 via-white to-slate-50/60 border-y border-slate-200/60 select-none transition-colors duration-300 ${
        customPad ? "" : "py-8 sm:py-14 md:py-16"
      }`}
    >
      {/* Background Decorative Ambient Glows */}
      <div className="absolute top-1/2 left-10 -translate-y-1/2 w-96 h-96 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-10 -translate-y-1/2 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-[1780px] px-4 sm:px-6 lg:px-8 w-full relative z-10">
        {/* ── Section Header ── */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 mb-6 sm:mb-10">
          <div className="max-w-3xl space-y-2.5 sm:space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 border border-indigo-100 px-3 py-1 text-[10.5px] sm:text-xs font-black text-indigo-700 uppercase tracking-wider">
              <Briefcase className="h-3.5 w-3.5 text-indigo-600 shrink-0" />
              Corporate Partnerships &amp; Career Milestones
            </span>

            <h2
              style={{ color: customConfig?.colors?.headingColor || undefined }}
              className="font-outfit text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight"
            >
              Top Recruiters &amp; Placement Partners
            </h2>

            <p className="font-sans text-xs sm:text-sm md:text-base text-slate-500 font-medium leading-relaxed max-w-2xl">
              Leading multinational corporations, global software giants, financial entities, and healthcare analytics firms actively recruit talented female graduates from St. Ann&apos;s College for Women.
            </p>
          </div>

          {/* Quick Metrics & Actions (Compact 2-col row + full CTA on mobile; inline on desktop) */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 w-full md:w-auto shrink-0">
            {(liveStats?.selections2024_25 === undefined || liveStats.selections2024_25.trim() !== "") && (
              <div className="flex items-center gap-2 px-3 py-2 sm:px-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
                  <TrendingUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">2024–25 Selections</p>
                  <p className="text-sm sm:text-base font-black text-slate-900 leading-tight">
                    {liveStats ? liveStats.selections2024_25 : "173 Placed"}
                  </p>
                </div>
              </div>
            )}

            {(liveStats?.selections2025_26 === undefined || liveStats.selections2025_26.trim() !== "") && (
              <div className="flex items-center gap-2 px-3 py-2 sm:px-4 rounded-2xl bg-white border border-slate-200 shadow-xs">
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                  <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-[9.5px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-wider truncate">2025–26 Selections</p>
                  <p className="text-sm sm:text-base font-black text-emerald-600 leading-tight">
                    {liveStats ? liveStats.selections2025_26 : "207 Placed"}
                  </p>
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => setStatsModalOpen(true)}
              className="col-span-2 w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2.5 sm:py-3 rounded-2xl bg-[#002147] hover:bg-[#002b5c] text-white font-bold text-xs shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-sky-300" />
              <span>View Placement Records</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* ── CONTINUOUS FLOATING MARQUEES OR EMPTY STATE ── */}
        {!recruitersLoaded ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 py-2">
            {[0, 1, 2, 3].map((s) => (
              <div
                key={s}
                className="h-24 rounded-2xl border border-slate-200/80 bg-white/80 animate-pulse"
              />
            ))}
          </div>
        ) : liveRecruiters.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center text-slate-500">
            <Building2 className="h-8 w-8 mx-auto mb-2.5 text-indigo-500/70" />
            <p className="font-outfit font-bold text-base text-slate-800">Will be updated soon</p>
            <p className="text-xs text-slate-400 mt-1">
              Top recruiting partners and placement highlights will be published here shortly.
            </p>
          </div>
        ) : (
          <div className="space-y-3 sm:space-y-4 py-1 sm:py-2 relative">
            {/* Gradient Edge Masks for Smooth Floating Fade Effect */}
            <div className="hidden sm:block absolute left-0 top-0 bottom-0 sm:w-20 md:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-20 pointer-events-none" />
            <div className="hidden sm:block absolute right-0 top-0 bottom-0 sm:w-20 md:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-20 pointer-events-none" />

            {/* ── ROW 1: FLOATING LEFT TO RIGHT ── */}
            <div className="overflow-hidden w-full flex">
              <div className="animate-marquee-ltr flex items-center gap-3 sm:gap-4 group">
                {row1Loop.map((recruiter, idx) => renderRecruiterCard(recruiter, idx))}
              </div>
            </div>

            {/* ── ROW 2: FLOATING IN OPPOSITE DIRECTION (RIGHT TO LEFT) ── */}
            <div className="overflow-hidden w-full flex">
              <div className="animate-marquee-rtl flex items-center gap-3 sm:gap-4 group">
                {row2Loop.map((recruiter, idx) => renderRecruiterCard(recruiter, idx))}
              </div>
            </div>
          </div>
        )}

        {/* ── Bottom Footnote / Links ── */}
        <div className="mt-5 sm:mt-8 pt-4 sm:pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 text-xs font-semibold text-slate-500">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Hover any company card to inspect placement statistics &amp; packages</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/placements"
              className="text-[#002147] hover:underline flex items-center gap-1 font-bold"
            >
              <span>Explore Training &amp; Placements Cell</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── MODAL: OFFICIAL PLACEMENTS RECORD & TABLE ── */}
      {statsModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="absolute inset-0" onClick={() => setStatsModalOpen(false)} />

          <div className="relative z-10 w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-slate-200 animate-scaleUp">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-[#001730] via-[#002147] to-[#0a3d78] text-white">
              <div className="flex items-center gap-2.5">
                <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center border border-white/20">
                  <Briefcase className="w-4 h-4 text-sky-300" />
                </div>
                <div>
                  <h3 className="font-outfit text-base font-bold leading-tight">
                    Official Training &amp; Placement Statistics
                  </h3>
                  <p className="text-[11px] text-sky-200/80">
                    St. Ann&apos;s College for Women, Gorantla, Guntur
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setStatsModalOpen(false)}
                className="h-8 w-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 max-h-[80vh] overflow-y-auto space-y-5 bg-slate-50/50">
              {/* Year Switcher Pills */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                {companyWiseStats.length > 0 ? (
                  <div className="flex flex-wrap items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-2xs">
                    {companyWiseStats.map((stat, idx) => (
                      <button
                        key={`${stat.year || idx}-${idx}`}
                        type="button"
                        onClick={() => setSelectedStatIdx(idx)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          selectedStatIdx === idx
                            ? "bg-[#002147] text-white shadow-xs"
                            : "text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        {stat.year ? `Placements Statistics (${stat.year})` : stat.title || `Year ${idx + 1}`}
                      </button>
                    ))}
                  </div>
                ) : (
                  <span className="text-xs font-bold text-slate-500">Yearly Placement Statistics</span>
                )}

                <Link
                  href="/placements"
                  className="text-xs font-bold text-[#002147] hover:underline flex items-center gap-1 shrink-0"
                >
                  <span>All Placement Reports</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Official Verified Placement Statistics Image or Empty State */}
              {companyWiseStats.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 border border-dashed border-slate-200 text-center text-slate-500">
                  <p className="font-outfit font-bold text-base text-slate-800">Will be updated soon</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Updated placement statistics charts will be published here shortly.
                  </p>
                </div>
              ) : (
                <div className="bg-white rounded-2xl p-3 border border-slate-200 shadow-sm overflow-hidden flex flex-col items-center">
                  <img
                    src={companyWiseStats[selectedStatIdx]?.fileUrl || companyWiseStats[0]?.fileUrl}
                    alt={companyWiseStats[selectedStatIdx]?.title || "Placements Statistics - St. Ann's College for Women"}
                    className="w-full h-auto object-contain rounded-xl select-none"
                  />
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3 bg-white border-t border-slate-200 flex items-center justify-between text-xs text-slate-500 font-medium">
              <span>Verified by St. Ann&apos;s Training and Placement Cell</span>
              <button
                type="button"
                onClick={() => setStatsModalOpen(false)}
                className="px-4 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
