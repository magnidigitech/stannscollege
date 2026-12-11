"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AdmissionEnquiryModal } from "./admissions/AdmissionEnquiryModal";

export function TopLogoBar() {
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);

  useEffect(() => {
    const handleOpenEnquiry = () => {
      setIsAdmissionModalOpen(true);
    };

    window.addEventListener("open-admission-enquiry", handleOpenEnquiry);
    return () => {
      window.removeEventListener("open-admission-enquiry", handleOpenEnquiry);
    };
  }, []);

  return (
    <div
      id="top-logo-bar"
      className="w-full border-b border-slate-200 select-none shadow-xs bg-white transition-colors duration-200 max-w-full overflow-hidden"
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className="mx-auto max-w-[1780px] px-2.5 sm:px-6 lg:px-8 w-full flex items-center justify-between gap-2 py-1.5 md:py-2">

        {/* Left: Official College Logo & Institutional Typography */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3.5 group flex-1 min-w-0 py-0.5 text-left"
        >
          <img
            src="/images/Crest_Logo.png?v=full_v5"
            alt="St. Ann's College Crest Logo"
            className="h-[38px] xs:h-[44px] sm:h-[64px] md:h-[82px] w-auto object-contain select-none hover:scale-105 transition-all duration-300 drop-shadow-xs shrink-0 py-0"
          />

          {/* Institutional Typography (Crisp non-overlapping lines on mobile, single-line on sm+) */}
          <div className="flex flex-col justify-center select-none py-0 min-w-0 flex-1">
            <div className="font-black text-[11px] xs:text-[12.5px] sm:text-[16px] md:text-[22px] tracking-tight leading-tight uppercase select-none text-[#800000] font-outfit sm:whitespace-nowrap">
              ST. ANN’S COLLEGE FOR WOMEN
            </div>

            <span className="font-bold text-[8px] xs:text-[9px] sm:text-[11px] md:text-[12px] tracking-normal leading-tight mt-0.5 text-blue-900 sm:whitespace-nowrap">
              Run by The Society of St Anne
            </span>
            <span className="font-semibold text-[7.5px] xs:text-[8.5px] sm:text-[10px] md:text-[11px] tracking-normal leading-tight mt-0.5 text-slate-700 sm:whitespace-nowrap">
              Affiliated to <span className="sm:hidden">ANU</span><span className="hidden sm:inline">Acharya Nagarjuna University</span> • <span className="sm:hidden">UGC 2(f)</span><span className="hidden sm:inline">Recognized under 2(f) of UGC Act</span>
            </span>
            <span className="font-bold text-[7.5px] xs:text-[8.5px] sm:text-[10px] md:text-[11.5px] tracking-tight leading-tight mt-0.5 text-[#800000] sm:whitespace-nowrap">
              Gorantla, Guntur–522034, AP<span className="hidden sm:inline">, India.</span>
            </span>
          </div>
        </Link>

        {/* Right: Accreditations (Stacked above Apply Now on mobile, inline on desktop) */}
        <div className="flex flex-col md:flex-row items-end md:items-center gap-1 md:gap-3.5 shrink-0 py-0.5">
          {/* Mobile Mini Accreditations Row above Apply Now */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <img
              src="/images/29years--logo.png?v=full_v5"
              alt="29+ Years of Excellence"
              className="h-[22px] xs:h-[25px] w-auto object-contain select-none shrink-0"
            />
            <div className="h-3.5 w-px bg-slate-200 shrink-0" />
            <img
              src="/images/naac_logo_clean.png?v=full_v5"
              alt="NAAC 'A' Grade"
              className="h-[21px] xs:h-[24px] w-auto object-contain select-none shrink-0"
            />
            <div className="h-3.5 w-px bg-slate-200 shrink-0" />
            <img
              src="/images/AICTE_Logo.png?v=full_v5"
              alt="AICTE Approved"
              className="h-[21px] xs:h-[24px] w-auto object-contain select-none shrink-0"
            />
          </div>

          {/* Desktop Badges (29+ Years, NAAC, AICTE) */}
          <div className="hidden md:flex items-center gap-3 h-full py-0">
            {/* 29+ Years of Excellence Graphic */}
            <div className="flex items-center h-full py-0 shrink-0">
              <img
                src="/images/29years--logo.png?v=full_v5"
                alt="29+ Years of Excellence (1997 - 2026)"
                className="h-[78px] w-auto object-contain select-none hover:scale-105 transition-all duration-300 drop-shadow-2xs py-0 shrink-0"
              />
            </div>

            {/* Divider Line */}
            <div className="h-10 sm:h-12 w-px bg-slate-200 shrink-0" />

            {/* NAAC 'A' Accreditation Logo */}
            <div
              className="flex items-center group cursor-default h-full py-0 shrink-0"
              title="Accredited by NAAC with 'A' Grade in the first cycle"
            >
              <img
                src="/images/naac_logo_clean.png?v=full_v5"
                alt="NAAC 'A' Grade"
                className="h-[72px] w-auto object-contain select-none hover:scale-105 transition-all duration-300 drop-shadow-2xs py-0 shrink-0"
              />
            </div>

            {/* Divider Line */}
            <div className="h-10 sm:h-12 w-px bg-slate-200 shrink-0" />

            {/* AICTE Approved Logo */}
            <div
              className="flex items-center group cursor-default h-full py-0 shrink-0"
              title="Approved by All India Council for Technical Education (AICTE), New Delhi for MCA & MBA"
            >
              <img
                src="/images/AICTE_Logo.png?v=full_v5"
                alt="AICTE Approved"
                className="h-[72px] w-auto object-contain select-none hover:scale-105 transition-all duration-300 drop-shadow-2xs py-0 shrink-0"
              />
            </div>
          </div>

          {/* Apply Now button with AISHE Code below on desktop */}
          <div className="flex flex-col items-center justify-center gap-0.5 sm:gap-1 shrink-0 py-0.5">
            <button
              type="button"
              onClick={() => setIsAdmissionModalOpen(true)}
              className="flex items-center gap-1 sm:gap-1.5 rounded-full bg-emerald-600 hover:bg-emerald-500 px-2.5 xs:px-3 sm:px-4 py-1 sm:py-1.5 font-bold text-white text-[11px] sm:text-xs hover:shadow-md hover:shadow-emerald-500/25 transition-all active:scale-95 duration-300 hover:-translate-y-0.5 group/btn select-none shrink-0 border border-emerald-500/30 shadow-xs cursor-pointer"
            >
              <span>Apply Now</span>
              <ArrowRight className="h-2.5 w-2.5 sm:h-3 sm:w-3 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
            </button>
            <span className="text-[9px] xs:text-[10px] sm:text-[10.5px] font-semibold tracking-tight select-none text-slate-600 whitespace-nowrap hidden xs:inline">
              AISHE: <span className="text-slate-900 font-extrabold">C-39493</span>
            </span>
          </div>
        </div>

      </div>

      {/* Admission Enquiry Questionnaire Popup Modal */}
      <AdmissionEnquiryModal
        isOpen={isAdmissionModalOpen}
        onClose={() => setIsAdmissionModalOpen(false)}
      />
    </div>
  );
}

export default TopLogoBar;
