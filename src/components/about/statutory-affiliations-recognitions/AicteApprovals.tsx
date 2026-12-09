"use client";

import { useState } from "react";
import { ShieldCheck, Award, GraduationCap, CheckCircle, FileText, X, Eye, Download, ExternalLink } from "lucide-react";

interface AicteApproval {
  _id: string;
  title: string;
  academicYear: string;
  fileUrl: string;
}

export function AicteApprovals({ aicteApprovals = [] }: { aicteApprovals?: AicteApproval[] }) {
  const [selectedPdf, setSelectedPdf] = useState<string | null>(null);

  const sortedApprovals = [...aicteApprovals].sort((a, b) => b.academicYear.localeCompare(a.academicYear));

  return (
    <div className="flex flex-col gap-12 font-sans select-none animate-fadeIn">
      {/* Dark Gradient Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#001730] via-[#002147] to-[#1e1b4b] p-6 md:p-10 text-white shadow-xl border border-indigo-950/20 select-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(99,102,241,0.15),transparent)] pointer-events-none"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="mt-4 font-outfit text-2xl md:text-3xl font-black tracking-tight leading-tight select-none">
              AICTE Approvals
            </h2>
            <p className="mt-2 text-indigo-100/80 text-xs md:text-sm max-w-xl font-normal leading-relaxed">
              St. Ann’s College for Women, Gorantla, Guntur, is approved by the <strong className="text-white font-bold">All India Council for Technical Education (AICTE)</strong> for the academic year <strong className="text-white font-bold">2026–2027</strong> under the Extension of Approval (EoA) process.
            </p>
          </div>
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-indigo-500/10 border border-indigo-400/30 text-indigo-200 backdrop-blur-md shadow-inner">
            <Award className="h-6 w-6 animate-pulse" />
          </span>
        </div>
      </div>

      {/* Narrative Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Approved Programmes */}
        <div className="bg-white border border-slate-200/60 p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all">
          <h4 className="font-outfit text-lg font-black text-slate-800 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-indigo-600" /> Approved Programmes
          </h4>
          <p className="text-slate-500 text-xs md:text-sm font-medium mb-4">
            Authorized programmes under AICTE & Acharya Nagarjuna University norms for the academic year 2026–2027.
          </p>
          <div className="flex flex-col gap-4 text-sm text-slate-600 leading-relaxed font-normal">
            <div>
              <div className="w-fit max-w-full bg-[#e0ecff] border border-blue-200 border-l-4 border-l-[#002147] rounded-xl px-4 py-1.5 mb-2.5">
                <h5 className="font-outfit text-xs sm:text-sm font-black text-[#002147] tracking-wide">Postgraduate (PG)</h5>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-1 border-b border-slate-50 pb-1.5">
                  <span className="font-bold flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0" /> Master of Business Administration (MBA)
                  </span>
                  <span className="font-semibold text-slate-400">Intake: 60</span>
                </div>
                <div className="flex items-start justify-between gap-1 border-b border-slate-50 pb-1.5">
                  <span className="font-bold flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0" /> Master of Computer Applications (MCA)
                  </span>
                  <span className="font-semibold text-slate-400">Intake: 60</span>
                </div>
              </div>
            </div>

            <div>
              <div className="w-fit max-w-full bg-[#e0ecff] border border-blue-200 border-l-4 border-l-[#002147] rounded-xl px-4 py-1.5 mb-2.5">
                <h5 className="font-outfit text-xs sm:text-sm font-black text-[#002147] tracking-wide">Undergraduate (UG)</h5>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-1 border-b border-slate-50 pb-1.5">
                  <span className="font-bold flex items-center gap-1">
                    <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0" /> Bachelor of Computer Applications (BCA)
                  </span>
                  <span className="font-semibold text-slate-400">Intake: 60</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Highlights & Compliance */}
        <div className="bg-white border border-slate-200/60 p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all flex flex-col justify-between">
          <div>
            <h4 className="font-outfit text-lg font-black text-slate-800 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
              <Award className="h-5 w-5 text-indigo-600" /> Key Highlights & Compliance
            </h4>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-4">
              AICTE approval is subject to strict adherence to regulations:
            </p>
            <ul className="flex flex-col gap-2 text-sm text-slate-600 font-normal">
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                <span>Maintaining standard faculty–student ratio & infrastructure.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                <span>Publishing mandatory disclosures on the official website.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0 mt-0.5" />
                <span>Mandatory internships, student welfare, and anti-ragging measures.</span>
              </li>
            </ul>
          </div>

          <div className="mt-4 pt-3">
            <div className="w-fit max-w-full bg-[#e0ecff] border border-blue-200 border-l-4 border-l-[#002147] rounded-xl px-4 py-1.5 mb-2">
              <h5 className="font-outfit text-xs sm:text-sm font-black text-[#002147] tracking-wide">Authorization Status</h5>
            </div>
            <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
              Approved under the AICTE Act, 1987 as a Private - Self Financing Institution.
            </p>
          </div>
        </div>
      </div>

      {/* PDF Document List Block */}
      <div className="bg-white border border-slate-200/60 p-6 md:p-8 rounded-3xl shadow-sm hover:shadow-md transition-all">
        <h4 className="font-outfit text-lg font-black text-slate-800 border-b border-slate-100 pb-3 mb-4 flex items-center gap-2">
          <FileText className="h-5 w-5 text-indigo-600" /> AICTE EoA Documents List
        </h4>
        <p className="text-slate-500 text-xs md:text-sm font-medium mb-6 select-none">
          View official Extension of Approval (EoA) certificates issued by the AICTE.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {sortedApprovals.map((order) => (
            <div
              key={order._id}
              className="group p-5 bg-slate-50/50 hover:bg-white border border-slate-100 hover:border-indigo-100 hover:shadow-md rounded-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-3">
                  AY {order.academicYear}
                </span>
                <h5 className="font-outfit font-black text-slate-800 text-base leading-snug group-hover:text-indigo-600 transition-colors">
                  {order.title}
                </h5>
                <p className="text-xs text-slate-400 mt-1 font-semibold">
                  All India Council for Technical Education Official EoA.
                </p>
              </div>

              <div className="flex items-center gap-3 mt-6 border-t border-slate-100/80 pt-4">
                <button
                  onClick={() => setSelectedPdf(order.fileUrl)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-100/60 hover:border-indigo-200/80 px-4 py-2.5 text-xs font-bold text-indigo-700 transition-all active:scale-95 select-none"
                >
                  <Eye className="h-4 w-4" /> View PDF
                </button>
                <a
                  href={order.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-800 transition-all active:scale-95 select-none"
                >
                  <Download className="h-4 w-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal Popup Viewer */}
      {selectedPdf && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 select-none animate-fadeIn">
          <div className="bg-white rounded-3xl w-full max-w-5xl h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200/80">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-100 bg-white shrink-0">
              <div className="flex items-center gap-2 min-w-0 mr-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-indigo-50 border border-indigo-100/60 text-indigo-600 shrink-0">
                  <FileText className="h-4 w-4" />
                </span>
                <h3 className="font-outfit text-sm sm:text-base font-black text-slate-800 leading-tight truncate">
                  AICTE EoA Viewer
                </h3>
              </div>
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <a
                  href={selectedPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold transition-all"
                  title="Open Fullscreen in New Tab"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open Fullscreen</span>
                </a>
                <a
                  href={selectedPdf}
                  download
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all"
                  title="Download PDF"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>
                <button
                  onClick={() => setSelectedPdf(null)}
                  className="p-1.5 sm:p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-100 text-slate-400 hover:text-slate-600 transition-all select-none"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Modal Body: Embedded iframe */}
            <div className="flex-1 bg-slate-50 p-2 sm:p-4 relative flex flex-col">
              <iframe
                src={selectedPdf?.startsWith("http") ? `https://docs.google.com/viewer?url=${encodeURIComponent(selectedPdf)}&embedded=true` : `${selectedPdf}#toolbar=0&navpanes=0`}
                className="w-full flex-1 rounded-2xl border border-slate-200/60 shadow-sm bg-white"
                title="AICTE Approval PDF Viewer"
              />
              <div className="sm:hidden mt-2 flex justify-center">
                <a
                  href={selectedPdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-full bg-indigo-600 text-white font-bold text-xs shadow-md flex items-center gap-1.5"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span>Open PDF Fullscreen</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
