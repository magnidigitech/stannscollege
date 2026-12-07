import React from "react";

export interface PageBannerHeadingProps {
  /** Small uppercase eyebrow text above the main title */
  eyebrow?: string;
  /** Optional Lucide icon component shown beside the eyebrow */
  icon?: React.ReactNode;
  /** Main page title text */
  title: React.ReactNode;
  /** Optional subtitle pill or note displayed under the title */
  subtitle?: React.ReactNode;
  /** Optional right-side action button or metadata */
  rightSlot?: React.ReactNode;
  className?: string;
}

/**
 * Level 1 Page Banner Heading:
 * Deep Collegiate Navy gradient header card with a gold accent border,
 * matching the institutional banners on QA, Admissions, and Placements.
 */
export function PageBannerHeading({
  eyebrow,
  icon,
  title,
  subtitle,
  rightSlot,
  className = "",
}: PageBannerHeadingProps) {
  return (
    <div
      className={`rounded-2xl sm:rounded-3xl px-4 py-4 sm:px-6 sm:py-5 text-white shadow-md border border-[#001733] border-b-4 border-b-amber-400 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 relative overflow-hidden ${className}`}
      style={{
        background:
          "linear-gradient(135deg, #001733 0%, #002147 58%, #0a3b75 100%)",
      }}
    >
      <div className="flex flex-col gap-1.5 min-w-0 relative z-10">
        {(eyebrow || icon) && (
          <span className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] uppercase text-amber-300 flex items-center gap-2">
            {icon && (
              <span className="inline-flex items-center justify-center text-amber-300 shrink-0">
                {icon}
              </span>
            )}
            {eyebrow}
          </span>
        )}
        <h1 className="font-outfit text-2xl sm:text-3xl lg:text-[2rem] font-black text-white tracking-tight leading-tight">
          {title}
        </h1>
        {subtitle && (
          <div className="mt-1">
            <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-blue-100 italic bg-white/10 px-3 py-1 rounded-lg border border-white/15">
              {subtitle}
            </span>
          </div>
        )}
      </div>

      {rightSlot && (
        <div className="shrink-0 self-start sm:self-center relative z-10">
          {rightSlot}
        </div>
      )}
    </div>
  );
}

export interface SectionHeadingBarProps {
  /** Heading title text */
  title: React.ReactNode;
  /** Optional subtitle below the section heading */
  subtitle?: React.ReactNode;
  /** Optional icon rendered inside a small navy/blue pill */
  icon?: React.ReactNode;
  /** Optional right-side badge, filter, or control */
  rightSlot?: React.ReactNode;
  /** Heading tag level ("h2" or "h3") */
  as?: "h2" | "h3";
  className?: string;
}

/**
 * Level 2 Section Heading Bar:
 * Soft ice-blue gradient strip with a bold Navy left accent stripe,
 * designed to pair cleanly with Option A Collegiate Blue data tables.
 */
export function SectionHeadingBar({
  title,
  subtitle,
  icon,
  rightSlot,
  as = "h2",
  className = "",
}: SectionHeadingBarProps) {
  const Tag = as;

  return (
    <div
      className={`rounded-xl border border-blue-200/90 border-l-4 border-l-[#002147] px-4 py-3 sm:px-5 sm:py-3.5 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 ${className}`}
      style={{
        background:
          "linear-gradient(90deg, #eff6ff 0%, rgba(219, 234, 254, 0.72) 55%, rgba(239, 246, 255, 0.45) 100%)",
      }}
    >
      <div className="flex items-start sm:items-center gap-3 min-w-0">
        {icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#002147] text-amber-300 shrink-0 shadow-xs mt-0.5 sm:mt-0">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <Tag className="font-outfit text-base sm:text-lg md:text-xl font-black text-[#002147] tracking-tight leading-snug">
            {title}
          </Tag>
          {subtitle && (
            <p className="text-xs text-slate-600 font-medium mt-0.5 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {rightSlot && (
        <div className="shrink-0 flex items-center flex-wrap gap-2">
          {rightSlot}
        </div>
      )}
    </div>
  );
}

export interface SectionCardProps {
  /** Heading title text displayed in the integrated top header strip */
  title: React.ReactNode;
  /** Optional subtitle below the section heading */
  subtitle?: React.ReactNode;
  /** Optional icon rendered inside a small navy/gold pill */
  icon?: React.ReactNode;
  /** Optional right-side badge, filter, or control */
  rightSlot?: React.ReactNode;
  /** Heading tag level ("h2" or "h3") */
  as?: "h2" | "h3";
  /** Optional anchor id on the card */
  id?: string;
  /**
   * When true, content (e.g. a single table) attaches completely flush underneath
   * the heading strip inside the same outer card with zero inner gap.
   * When false (default), content gets comfortable inner padding (for sub-tables, cards, galleries).
   */
  flush?: boolean;
  children: React.ReactNode;
  className?: string;
}

/**
 * Unified Section Card:
 * Renders the Level 2 ice-blue heading strip and its content/table inside ONE
 * cohesive container so headings never look disconnected from their content.
 */
export function SectionCard({
  title,
  subtitle,
  icon,
  rightSlot,
  as = "h2",
  id,
  flush = false,
  children,
  className = "",
}: SectionCardProps) {
  const Tag = as;

  return (
    <section
      id={id}
      className={`collegiate-section-card ${
        flush ? "collegiate-section-flush bg-blue-50" : "bg-white"
      } rounded-2xl border-2 border-[#002147]/35 shadow-md overflow-hidden flex flex-col ${className}`}
    >
      {/* Integrated Top Header Strip (Deep Navy with Gold Accent) */}
      <div
        className="collegiate-section-header border-b-2 border-amber-400 px-3.5 py-2.5 sm:px-5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0 text-white"
        style={{
          background:
            "linear-gradient(90deg, #001733 0%, #002147 58%, #0a3566 100%)",
        }}
      >
        <div className="flex items-start sm:items-center gap-2.5 min-w-0">
          {icon && (
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15 text-amber-300 border border-white/20 shrink-0 shadow-xs mt-0.5 sm:mt-0">
              {icon}
            </span>
          )}
          <div className="min-w-0">
            <Tag className="font-outfit text-base sm:text-lg font-black text-white tracking-tight leading-snug">
              {title}
            </Tag>
            {subtitle && (
              <p className="text-xs text-blue-100/90 font-medium mt-0.5 leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {rightSlot && (
          <div className="collegiate-section-rightslot shrink-0 flex items-center flex-wrap gap-2">
            {rightSlot}
          </div>
        )}
      </div>

      {/* Connected Body */}
      <div className={flush ? "collegiate-section-body-flush" : "p-3 sm:p-4 bg-blue-50/45 flex flex-col gap-3"}>
        {children}
      </div>
    </section>
  );
}
