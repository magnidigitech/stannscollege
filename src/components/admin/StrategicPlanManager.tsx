"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Compass,
  FileText,
  MessageSquare,
  Sparkles,
  Plus,
  ArrowUp,
  ArrowDown,
  Trash2,
  Edit2,
  UploadCloud,
  Eye,
  ExternalLink,
  Save,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  Search,
  X,
  Loader2,
  FolderOpen,
  Users,
  Building,
  HeartHandshake,
  Globe,
  Network,
  Briefcase,
  BookOpen,
  Milestone,
  Check,
  RotateCcw,
  Target,
  GraduationCap,
  Flame,
  Activity,
  Award,
  ShieldCheck,
} from "lucide-react";
import {
  StrategicFeedbackLinks,
  StrategicFrameworkData,
  Vision2047Data,
  VisionFocusArea,
  VisionInitiative,
  VisionPortalLink,
  DEFAULT_FEEDBACK_LINKS,
  DEFAULT_EXECUTIVE_SUMMARY,
  DEFAULT_VISION_BANNER_TEXT,
  DEFAULT_FRAMEWORK_DATA,
  DEFAULT_VISION_2047_DATA,
  mergeFrameworkData,
  mergeVision2047Data,
} from "@/lib/strategic-plan-defaults";

function StringListEditor({
  title,
  subtitle,
  items,
  onChange,
  placeholder = "Enter point...",
  addLabel = "Add Point",
}: {
  title: string;
  subtitle?: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
  addLabel?: string;
}) {
  const move = (idx: number, dir: -1 | 1) => {
    const nextIdx = idx + dir;
    if (nextIdx < 0 || nextIdx >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[nextIdx]] = [copy[nextIdx], copy[idx]];
    onChange(copy);
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
        <div>
          <h4 className="font-outfit font-extrabold text-sm text-[#002147]">{title}</h4>
          {subtitle && <p className="text-[11px] text-slate-500 font-medium">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#002147] hover:bg-blue-950 text-white text-[11px] font-bold cursor-pointer"
        >
          <Plus className="h-3 w-3 text-amber-300" />
          <span>{addLabel}</span>
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-1.5">
            <span className="text-[10px] font-black text-slate-400 w-5 text-right shrink-0">
              {idx + 1}.
            </span>
            <input
              type="text"
              value={item}
              onChange={(e) => {
                const copy = [...items];
                copy[idx] = e.target.value;
                onChange(copy);
              }}
              placeholder={placeholder}
              className="flex-1 px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#002147]/20"
            />
            <button
              type="button"
              onClick={() => move(idx, -1)}
              disabled={idx === 0}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
              title="Move up"
            >
              <ArrowUp className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => move(idx, 1)}
              disabled={idx === items.length - 1}
              className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-500 hover:text-slate-800 disabled:opacity-30 cursor-pointer"
              title="Move down"
            >
              <ArrowDown className="h-3 w-3" />
            </button>
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
              title="Delete item"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <p className="text-xs text-slate-400 italic py-2 text-center">
            No entries yet. Click &ldquo;{addLabel}&rdquo; to add one.
          </p>
        )}
      </div>
    </div>
  );
}

function PortalLinksEditor({
  title,
  items,
  onChange,
}: {
  title: string;
  items: VisionPortalLink[];
  onChange: (next: VisionPortalLink[]) => void;
}) {
  return (
    <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
      <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
        <h5 className="font-outfit font-extrabold text-sm text-[#002147]">{title}</h5>
        <button
          type="button"
          onClick={() => onChange([...items, { title: "", desc: "", url: "https://" }])}
          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#002147] hover:bg-blue-950 text-white text-[11px] font-bold cursor-pointer"
        >
          <Plus className="h-3 w-3 text-amber-300" />
          <span>Add Portal</span>
        </button>
      </div>
      <div className="space-y-3">
        {items.map((portal, idx) => (
          <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 space-y-2">
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={portal.title}
                onChange={(e) => {
                  const copy = [...items];
                  copy[idx] = { ...copy[idx], title: e.target.value };
                  onChange(copy);
                }}
                placeholder="Portal Title"
                className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
              />
              <input
                type="url"
                value={portal.url}
                onChange={(e) => {
                  const copy = [...items];
                  copy[idx] = { ...copy[idx], url: e.target.value };
                  onChange(copy);
                }}
                placeholder="https://..."
                className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-mono"
              />
              <button
                type="button"
                onClick={() => onChange(items.filter((_, i) => i !== idx))}
                className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer shrink-0"
                title="Remove portal"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
            <input
              type="text"
              value={portal.desc}
              onChange={(e) => {
                const copy = [...items];
                copy[idx] = { ...copy[idx], desc: e.target.value };
                onChange(copy);
              }}
              placeholder="Short description..."
              className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600"
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export interface StrategicDocumentItem {
  _key: string;
  title: string;
  fileUrl: string;
  assetId?: string;
  isUploading?: boolean;
}

type FeedbackLinks = StrategicFeedbackLinks;

type StrategicTab = "documents" | "feedback" | "executive" | "framework";

export interface StrategicPlanManagerProps {
  initialTab?: StrategicTab;
  currentTab?: StrategicTab;
  onTabChange?: (tab: StrategicTab) => void;
}

export function StrategicPlanManager({
  initialTab = "documents",
  currentTab,
  onTabChange,
}: StrategicPlanManagerProps = {}) {
  // Active Sub-tab
  const [activeTab, setActiveTab] = useState<StrategicTab>(
    currentTab || initialTab || "documents"
  );

  useEffect(() => {
    if (currentTab && currentTab !== activeTab) {
      setActiveTab(currentTab);
    }
  }, [currentTab]);

  // --- TAB 1: DOCUMENTS STATE ---
  const [documents, setDocuments] = useState<StrategicDocumentItem[]>([]);
  const [initialDocuments, setInitialDocuments] = useState<StrategicDocumentItem[]>([]);
  const [docsLoading, setDocsLoading] = useState(true);
  const [docsSaving, setDocsSaving] = useState(false);
  const [docsSaveSuccess, setDocsSaveSuccess] = useState(false);
  const [docsError, setDocsError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Modal / Drawer state for Add or Edit Document
  const [editingDoc, setEditingDoc] = useState<StrategicDocumentItem | null>(null);
  const [isDocModalOpen, setIsDocModalOpen] = useState(false);
  const [isEditingExisting, setIsEditingExisting] = useState(false);
  const [editIndex, setEditIndex] = useState<number | null>(null);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // PDF Preview modal state
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [previewTitle, setPreviewTitle] = useState<string>("");

  // --- TAB 2 & 3: FEEDBACK LINKS & EXECUTIVE SUMMARY STATE ---
  const [feedbackLinks, setFeedbackLinks] = useState<FeedbackLinks>(DEFAULT_FEEDBACK_LINKS);
  const [initialFeedbackLinks, setInitialFeedbackLinks] = useState<FeedbackLinks>(DEFAULT_FEEDBACK_LINKS);
  const [executiveSummary, setExecutiveSummary] = useState<string>(DEFAULT_EXECUTIVE_SUMMARY);
  const [initialExecutiveSummary, setInitialExecutiveSummary] = useState<string>(DEFAULT_EXECUTIVE_SUMMARY);
  const [planTitle, setPlanTitle] = useState<string>("Strategic Plans & Future Directions");
  const [initialPlanTitle, setInitialPlanTitle] = useState<string>("Strategic Plans & Future Directions");
  const [frameworkData, setFrameworkData] = useState<StrategicFrameworkData>(DEFAULT_FRAMEWORK_DATA);
  const [initialFrameworkData, setInitialFrameworkData] = useState<StrategicFrameworkData>(DEFAULT_FRAMEWORK_DATA);
  const [vision2047Data, setVision2047Data] = useState<Vision2047Data>(DEFAULT_VISION_2047_DATA);
  const [initialVision2047Data, setInitialVision2047Data] = useState<Vision2047Data>(DEFAULT_VISION_2047_DATA);

  const [feedbackLoading, setFeedbackLoading] = useState(true);
  const [feedbackSaving, setFeedbackSaving] = useState(false);
  const [feedbackSaveSuccess, setFeedbackSaveSuccess] = useState(false);
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  // --- FETCH DOCUMENTS ---
  const fetchDocuments = async () => {
    try {
      setDocsLoading(true);
      setDocsError(null);
      const res = await fetch("/api/admin/strategic-plan/documents", { cache: "no-store" });
      const json = await res.json();
      if (json.success && Array.isArray(json.documents)) {
        setDocuments(json.documents);
        setInitialDocuments(json.documents);
      }
    } catch (err: any) {
      console.error("Error fetching documents:", err);
      setDocsError("Failed to load strategic documents from Sanity.");
    } finally {
      setDocsLoading(false);
    }
  };

  // --- FETCH FEEDBACK & EXECUTIVE DATA ---
  const fetchFeedbackData = async () => {
    try {
      setFeedbackLoading(true);
      setFeedbackError(null);
      const res = await fetch("/api/admin/strategic-plan", { cache: "no-store" });
      const json = await res.json();
      if (json.success) {
        if (json.links) {
          setFeedbackLinks(json.links);
          setInitialFeedbackLinks(json.links);
        }
        if (json.executiveSummary !== undefined) {
          setExecutiveSummary(json.executiveSummary);
          setInitialExecutiveSummary(json.executiveSummary);
        }
        if (json.title !== undefined) {
          setPlanTitle(json.title);
          setInitialPlanTitle(json.title);
        }
        const mergedFramework = mergeFrameworkData(json.frameworkData);
        setFrameworkData(mergedFramework);
        setInitialFrameworkData(mergedFramework);
        const mergedVision = mergeVision2047Data(json.vision2047Data);
        setVision2047Data(mergedVision);
        setInitialVision2047Data(mergedVision);
      }
    } catch (err: any) {
      console.error("Error fetching feedback data:", err);
      setFeedbackError("Failed to load strategic feedback and vision details.");
    } finally {
      setFeedbackLoading(false);
    }
  };

  useEffect(() => {
    fetchDocuments();
    fetchFeedbackData();
  }, []);

  // Dirty checks
  const isDocsDirty = JSON.stringify(documents) !== JSON.stringify(initialDocuments);
  const isFeedbackDirty = JSON.stringify(feedbackLinks) !== JSON.stringify(initialFeedbackLinks);
  const isFrameworkDirty = JSON.stringify(frameworkData) !== JSON.stringify(initialFrameworkData);
  const isVisionDirty = JSON.stringify(vision2047Data) !== JSON.stringify(initialVision2047Data);
  const isExecutiveDirty =
    executiveSummary !== initialExecutiveSummary || planTitle !== initialPlanTitle || isVisionDirty;
  const isPlanDirty = isFeedbackDirty || isExecutiveDirty || isFrameworkDirty;

  // --- SAVE DOCUMENTS ---
  const handleSaveDocuments = async () => {
    try {
      setDocsSaving(true);
      setDocsError(null);
      setDocsSaveSuccess(false);

      const res = await fetch("/api/admin/strategic-plan/documents", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ documents }),
      });

      const json = await res.json();
      if (!json.success) {
        throw new Error(json.error || "Failed to save documents to Sanity.");
      }

      setInitialDocuments(documents);
      setDocsSaveSuccess(true);
      setTimeout(() => setDocsSaveSuccess(false), 5000);
    } catch (err: any) {
      setDocsError(err.message || "An error occurred while saving documents.");
    } finally {
      setDocsSaving(false);
    }
  };

  // --- SAVE FEEDBACK & EXECUTIVE SUMMARY ---
  const handleSaveFeedbackAndSummary = async () => {
    try {
      setFeedbackSaving(true);
      setFeedbackError(null);
      setFeedbackSaveSuccess(false);

      const res = await fetch("/api/admin/strategic-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: planTitle,
          executiveSummary,
          ...feedbackLinks,
          frameworkData,
          vision2047Data: {
            ...vision2047Data,
            focusAreas: (vision2047Data.focusAreas || []).map((area: VisionFocusArea) => ({
              ...area,
              bullets: (area.bullets || []).map((b) => String(b || "").trim()).filter(Boolean),
              links: (area.links || []).filter((l) => l && (l.text?.trim() || l.url?.trim())),
            })),
          },
        }),
      });

      const json = await res.json();
      if (!json.success) {
        throw new Error(json.error || "Failed to save strategic plan changes to Sanity.");
      }

      setInitialFeedbackLinks(feedbackLinks);
      setInitialExecutiveSummary(executiveSummary);
      setInitialPlanTitle(planTitle);
      setInitialFrameworkData(frameworkData);
      setInitialVision2047Data(vision2047Data);
      setFeedbackSaveSuccess(true);
      setTimeout(() => setFeedbackSaveSuccess(false), 5000);
    } catch (err: any) {
      setFeedbackError(err.message || "An error occurred while saving.");
    } finally {
      setFeedbackSaving(false);
    }
  };

  // Reordering helpers
  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    setDocuments((prev) => {
      const updated = [...prev];
      const temp = updated[index - 1];
      updated[index - 1] = updated[index];
      updated[index] = temp;
      return updated;
    });
  };

  const handleMoveDown = (index: number) => {
    if (index === documents.length - 1) return;
    setDocuments((prev) => {
      const updated = [...prev];
      const temp = updated[index + 1];
      updated[index + 1] = updated[index];
      updated[index] = temp;
      return updated;
    });
  };

  // Delete document
  const handleDeleteDoc = (index: number) => {
    const docToDelete = documents[index];
    if (window.confirm(`Are you sure you want to delete "${docToDelete.title}"?`)) {
      setDocuments((prev) => prev.filter((_, i) => i !== index));
    }
  };

  // Open modal to add new document
  const handleOpenAddModal = () => {
    setEditingDoc({
      _key: `doc_${Date.now()}`,
      title: "",
      fileUrl: "",
    });
    setIsEditingExisting(false);
    setEditIndex(null);
    setIsDocModalOpen(true);
  };

  // Open modal to edit existing document
  const handleOpenEditModal = (doc: StrategicDocumentItem, index: number) => {
    setEditingDoc({ ...doc });
    setIsEditingExisting(true);
    setEditIndex(index);
    setIsDocModalOpen(true);
  };

  // File upload handler
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf" && !file.name.toLowerCase().endsWith(".pdf")) {
      alert("Please select a valid PDF file.");
      return;
    }

    try {
      setUploadingPdf(true);
      const formData = new FormData();
      formData.append("file", file);
      formData.append("type", "file");

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });

      const json = await res.json();
      if (!json.success) {
        throw new Error(json.error || "Upload failed");
      }

      setEditingDoc((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          fileUrl: json.url,
          assetId: json.assetId,
          title: prev.title ? prev.title : file.name.replace(/\.[^/.]+$/, ""),
        };
      });
    } catch (err: any) {
      alert(`Upload failed: ${err.message}`);
    } finally {
      setUploadingPdf(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  // Save changes from modal
  const handleSaveDocModal = () => {
    if (!editingDoc || !editingDoc.title.trim()) {
      alert("Please provide a title for the document.");
      return;
    }

    if (!editingDoc.fileUrl.trim()) {
      alert("Please upload a PDF file or provide a valid PDF URL.");
      return;
    }

    if (isEditingExisting && editIndex !== null) {
      setDocuments((prev) => {
        const updated = [...prev];
        updated[editIndex] = { ...editingDoc };
        return updated;
      });
    } else {
      // Add new document at the very top (index 0) so it becomes the latest!
      setDocuments((prev) => [editingDoc, ...prev]);
    }

    setIsDocModalOpen(false);
    setEditingDoc(null);
  };

  // Filtered documents list for search
  const filteredDocs = documents.filter((doc) =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Feedback form field definitions
  const FORM_FIELDS: {
    key: keyof FeedbackLinks;
    label: string;
    subLabel: string;
    icon: any;
    placeholder: string;
    accentBg: string;
    accentText: string;
  }[] = [
    {
      key: "studentFeedbackFormUrl",
      label: "a. Student Feedback Form",
      subLabel: "Feedback from students on curriculum, teaching, infrastructure & mentoring",
      icon: Users,
      placeholder: "https://forms.gle/...",
      accentBg: "bg-blue-50 border-blue-200",
      accentText: "text-blue-700",
    },
    {
      key: "facultyFeedbackFormUrl",
      label: "b. Faculty Feedback Form",
      subLabel: "Curriculum planning, resources, infrastructure & institutional support",
      icon: Building,
      placeholder: "https://forms.gle/... or https://www.google.com",
      accentBg: "bg-indigo-50 border-indigo-200",
      accentText: "text-indigo-700",
    },
    {
      key: "parentFeedbackFormUrl",
      label: "c. Parent / Guardian Feedback Form",
      subLabel: "Academic support, communication, facilities & student career guidance",
      icon: HeartHandshake,
      placeholder: "https://forms.gle/... or https://www.google.com",
      accentBg: "bg-purple-50 border-purple-200",
      accentText: "text-purple-700",
    },
    {
      key: "alumniFeedbackFormUrl",
      label: "d. Alumni Feedback Form",
      subLabel: "Curriculum relevance, skill readiness, career development & networking",
      icon: Globe,
      placeholder: "https://forms.gle/... or https://www.google.com",
      accentBg: "bg-sky-50 border-sky-200",
      accentText: "text-sky-700",
    },
    {
      key: "communityFeedbackFormUrl",
      label: "e. Stakeholder / Community Feedback Form",
      subLabel: "Extension activities, social impact, women empowerment & community outreach",
      icon: Network,
      placeholder: "https://forms.gle/... or https://www.google.com",
      accentBg: "bg-emerald-50 border-emerald-200",
      accentText: "text-emerald-700",
    },
    {
      key: "employerFeedbackFormUrl",
      label: "f. Employer Feedback Form",
      subLabel: "Technical competency, communication, professional skills & employability",
      icon: Briefcase,
      placeholder: "https://forms.gle/... or https://www.google.com",
      accentBg: "bg-amber-50 border-amber-200",
      accentText: "text-amber-700",
    },
  ];

  return (
    <div className="space-y-4 animate-fadeIn pb-6 font-sans">
      {/* 1. CLEAN TOP ACTION BAR (LAYMAN FRIENDLY) */}
      <div className="bg-white border border-slate-200 rounded-3xl p-5 sm:p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-[#002147] text-amber-400 flex items-center justify-center shadow-md shrink-0">
            <Compass className="h-7 w-7" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-outfit text-2xl font-black text-[#002147] tracking-tight">
                Strategic Plan &amp; Framework
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-black border border-emerald-200">
                Live Sanity Sync
              </span>
            </div>
            <p className="text-slate-500 text-xs sm:text-sm font-medium mt-0.5">
              Manage framework documents, deployment archives, stakeholder survey forms, and executive vision statement.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href="/strategic-plans-and-future-directions"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-all cursor-pointer"
          >
            <ExternalLink className="h-4 w-4 text-slate-500" />
            <span>View Public Page</span>
          </a>

          {activeTab === "documents" && (
            <>
              <button
                type="button"
                onClick={fetchDocuments}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-all cursor-pointer"
                title="Reload list from Sanity"
              >
                <RefreshCw className={`h-4 w-4 ${docsLoading ? "animate-spin" : ""}`} />
                <span>Reload</span>
              </button>

              <button
                type="button"
                onClick={handleOpenAddModal}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black text-slate-950 bg-amber-400 hover:bg-amber-300 transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Document</span>
              </button>

              <button
                type="button"
                onClick={handleSaveDocuments}
                disabled={!isDocsDirty || docsSaving}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-black text-xs shadow-md transition-all cursor-pointer ${
                  isDocsDirty && !docsSaving
                    ? "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/30 ring-2 ring-emerald-400/50"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                {docsSaving ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin text-white" />
                    <span>Saving to Sanity...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>{isDocsDirty ? "Save Changes to Sanity" : "Saved to Sanity"}</span>
                  </>
                )}
              </button>
            </>
          )}

          {(activeTab === "feedback" || activeTab === "executive" || activeTab === "framework") && (
            <>
              <button
                type="button"
                onClick={fetchFeedbackData}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs border border-slate-200 transition-all cursor-pointer"
                title="Reload data from Sanity"
              >
                <RefreshCw className={`h-4 w-4 ${feedbackLoading ? "animate-spin" : ""}`} />
                <span>Reload</span>
              </button>

              <button
                type="button"
                onClick={handleSaveFeedbackAndSummary}
                disabled={!isPlanDirty || feedbackSaving}
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-white font-black text-xs shadow-md transition-all cursor-pointer ${
                  isPlanDirty && !feedbackSaving
                    ? "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-900/30 ring-2 ring-emerald-400/50"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                {feedbackSaving ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin text-white" />
                    <span>Saving to Sanity...</span>
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    <span>{isPlanDirty ? "Save Changes to Sanity" : "Saved to Sanity"}</span>
                  </>
                )}
              </button>
            </>
          )}
        </div>
      </div>

      {feedbackSaveSuccess && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold flex items-center gap-2 shadow-xs">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span>Strategic Plan updates saved and published to the live website.</span>
        </div>
      )}

      {feedbackError && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-bold flex items-center gap-2 shadow-xs">
          <AlertCircle className="h-4 w-4 text-red-600 shrink-0" />
          <span>{feedbackError}</span>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 1: STRATEGIC DOCUMENTS & REPORTS */}
      {/* ========================================================================= */}
      {activeTab === "documents" && (
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
          {/* Controls Bar */}
          <div className="p-4 sm:p-6 border-b border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 bg-slate-50/50">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search documents by title..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 text-xs sm:text-sm font-medium bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#002147]/20 focus:border-[#002147] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-bold text-slate-500 bg-white px-3 py-2 rounded-xl border border-slate-200">
                Total Documents: <strong className="text-[#002147]">{documents.length}</strong>
              </span>

              <button
                type="button"
                onClick={handleOpenAddModal}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-black text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-all shadow-xs cursor-pointer active:scale-95"
              >
                <Plus className="h-4 w-4" />
                <span>Add Document</span>
              </button>
            </div>
          </div>

          {/* Documents Table */}
          {docsLoading ? (
            <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
              <Loader2 className="h-8 w-8 animate-spin text-[#002147]" />
              <p className="text-sm font-semibold">Loading strategic documents from Sanity...</p>
            </div>
          ) : filteredDocs.length === 0 ? (
            <div className="p-12 text-center text-slate-400 flex flex-col items-center justify-center gap-3">
              <FolderOpen className="h-10 w-10 text-slate-300" />
              <p className="text-sm font-semibold">No strategic documents found.</p>
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002147] bg-indigo-50 hover:bg-indigo-100 px-3.5 py-2 rounded-xl"
              >
                <Plus className="h-4 w-4" /> Add your first document
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50/80 text-[11px] font-black uppercase tracking-wider text-slate-500">
                    <th className="py-3 px-4 text-center w-24">Priority</th>
                    <th className="py-3 px-6">Document Title</th>
                    <th className="py-3 px-4">Visibility</th>
                    <th className="py-3 px-4 text-center">PDF Link / Test</th>
                    <th className="py-3 px-4 text-center w-36">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDocs.map((doc, idx) => {
                    const originalIndex = documents.findIndex((d) => d._key === doc._key);
                    const isTop3 = originalIndex < 3;

                    return (
                      <tr
                        key={doc._key || idx}
                        className={`hover:bg-slate-50/80 transition-colors ${
                          isTop3 ? "bg-amber-50/20" : ""
                        }`}
                      >
                        {/* Priority / Reorder */}
                        <td className="py-3.5 px-4 text-center">
                          <div className="flex items-center justify-center gap-1.5">
                            <span
                              className={`h-7 w-7 rounded-lg flex items-center justify-center font-outfit text-xs font-black shrink-0 ${
                                isTop3
                                  ? "bg-[#002147] text-white ring-1 ring-amber-400/50"
                                  : "bg-slate-100 text-slate-600 border border-slate-200"
                              }`}
                            >
                              #{originalIndex + 1}
                            </span>
                            <div className="flex flex-col">
                              <button
                                type="button"
                                onClick={() => handleMoveUp(originalIndex)}
                                disabled={originalIndex === 0}
                                className={`p-0.5 rounded transition-colors ${
                                  originalIndex === 0
                                    ? "text-slate-200 cursor-not-allowed"
                                    : "text-slate-500 hover:text-[#002147] cursor-pointer"
                                }`}
                                title="Move Up (Higher Priority)"
                              >
                                <ArrowUp className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleMoveDown(originalIndex)}
                                disabled={originalIndex === documents.length - 1}
                                className={`p-0.5 rounded transition-colors ${
                                  originalIndex === documents.length - 1
                                    ? "text-slate-200 cursor-not-allowed"
                                    : "text-slate-500 hover:text-[#002147] cursor-pointer"
                                }`}
                                title="Move Down (Lower Priority)"
                              >
                                <ArrowDown className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </td>

                        {/* Title */}
                        <td className="py-3.5 px-6">
                          <div className="flex flex-col">
                            <span className="font-outfit font-black text-slate-900 text-sm">
                              {doc.title}
                            </span>
                            <span className="text-[11px] text-slate-400 font-mono truncate max-w-xs sm:max-w-md">
                              {doc.fileUrl}
                            </span>
                          </div>
                        </td>

                        {/* Visibility */}
                        <td className="py-3.5 px-4">
                          {isTop3 ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200 px-2 py-0.5 rounded-md">
                              <Sparkles className="h-3 w-3 text-emerald-600" />
                              Live on Webpage (Top 3)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded-md">
                              Archive Modal
                            </span>
                          )}
                        </td>

                        {/* Document Link / Test */}
                        <td className="py-3.5 px-4 text-center">
                          {doc.fileUrl ? (
                            <a
                              href={doc.fileUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs transition-colors"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              <span>View PDF</span>
                              <ExternalLink className="h-3 w-3 opacity-60" />
                            </a>
                          ) : (
                            <span className="text-xs text-red-500 font-bold">No URL</span>
                          )}
                        </td>

                        {/* Actions */}
                        <td className="py-3.5 px-4 text-center">
                          <div className="flex items-center justify-center gap-1">
                            <button
                              type="button"
                              onClick={() => {
                                setPreviewUrl(doc.fileUrl);
                                setPreviewTitle(doc.title);
                              }}
                              className="p-1.5 text-slate-600 hover:text-[#002147] hover:bg-indigo-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                              title="Preview PDF"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleOpenEditModal(doc, originalIndex)}
                              className="p-1.5 text-slate-600 hover:text-[#002147] hover:bg-indigo-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                              title="Edit Title & File"
                            >
                              <Edit2 className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteDoc(originalIndex)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                              title="Delete Document"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: STAKEHOLDER FEEDBACK FORMS */}
      {/* ========================================================================= */}
      {activeTab === "feedback" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-50 border border-blue-200 text-blue-700 shadow-xs">
                <MessageSquare className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg sm:text-xl font-black text-slate-900">
                    Stakeholder Feedback Form Links
                  </h3>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wider">
                    Live in Sanity
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-0.5">
                  Enter Google Form or survey URLs for all 6 stakeholder categories. These links connect directly with the feedback action cards on the public page.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={fetchFeedbackData}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-xl transition-all cursor-pointer shadow-2xs"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${feedbackLoading ? "animate-spin" : ""}`} />
                <span>Refresh</span>
              </button>

              <button
                type="button"
                onClick={handleSaveFeedbackAndSummary}
                disabled={feedbackSaving || !isFeedbackDirty}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs ${
                  isFeedbackDirty
                    ? "bg-[#002147] text-white hover:bg-blue-900"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                }`}
              >
                {feedbackSaving ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving to Sanity...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Links to Sanity</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Inputs List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-6">
            {FORM_FIELDS.map((field) => {
              const Icon = field.icon;
              const currentVal = feedbackLinks[field.key];
              const hasValidUrl = currentVal && currentVal.startsWith("http");

              return (
                <div
                  key={field.key}
                  className="border border-slate-200/90 rounded-2xl p-4.5 bg-slate-50/50 hover:bg-white hover:shadow-sm transition-all flex flex-col justify-between gap-3"
                >
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`p-1.5 rounded-lg border ${field.accentBg} ${field.accentText}`}>
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="text-xs font-extrabold text-slate-800">
                          {field.label}
                        </span>
                      </div>
                      {hasValidUrl && (
                        <a
                          href={currentVal}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[11px] font-bold text-blue-600 hover:text-blue-800 hover:underline inline-flex items-center gap-1"
                        >
                          Test <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-1">
                      {field.subLabel}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="url"
                      value={currentVal || ""}
                      onChange={(e) =>
                        setFeedbackLinks((prev) => ({ ...prev, [field.key]: e.target.value }))
                      }
                      placeholder={field.placeholder}
                      className="flex-1 bg-white border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 rounded-xl px-3 py-2 text-xs font-mono text-slate-800 transition-all outline-none"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: EXECUTIVE SUMMARY & VISION STATEMENT */}
      {/* ========================================================================= */}
      {activeTab === "executive" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 border border-amber-200 text-amber-700 shadow-xs">
                <Sparkles className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Executive Summary &amp; Vision Statement
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Customize the top institutional vision paragraph and alignment goals displayed on the Strategic Plans public portal.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPlanTitle("Strategic Plans & Future Directions");
                  setExecutiveSummary(DEFAULT_EXECUTIVE_SUMMARY);
                  setVision2047Data(DEFAULT_VISION_2047_DATA);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
                title="Reset Vision 2047 to official template"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset All Vision Defaults</span>
              </button>

              <button
                type="button"
                onClick={handleSaveFeedbackAndSummary}
                disabled={feedbackSaving || !isExecutiveDirty}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer shadow-xs ${
                  isExecutiveDirty
                    ? "bg-[#002147] text-white hover:bg-blue-900"
                    : "bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200"
                }`}
              >
                {feedbackSaving ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Saving to Sanity...</span>
                  </>
                ) : (
                  <>
                    <Save className="w-3.5 h-3.5" />
                    <span>Save Summary</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Form Controls */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">
                Page Main Title
              </label>
              <input
                type="text"
                value={planTitle}
                onChange={(e) => setPlanTitle(e.target.value)}
                placeholder="Strategic Plans & Future Directions"
                className="w-full px-4 py-2.5 text-sm font-semibold bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#002147]/20 focus:border-[#002147]"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">
                Executive Vision &amp; Alignment Statement
              </label>
              <textarea
                rows={5}
                value={executiveSummary}
                onChange={(e) => setExecutiveSummary(e.target.value)}
                placeholder="Enter executive statement..."
                className="w-full px-4 py-3 text-sm font-medium bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#002147]/20 focus:border-[#002147] leading-relaxed"
              />
            </div>
          </div>

          {/* Live Preview Box */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-50 via-slate-50 to-emerald-50 border border-amber-200/60">
            <div className="flex items-center gap-2 mb-2 text-xs font-bold text-amber-800 uppercase tracking-wider">
              <Eye className="h-4 w-4 text-amber-600" />
              <span>Live Public Page Top Banner Preview</span>
            </div>
            <p className="text-sm font-semibold text-slate-800 leading-relaxed">
              {executiveSummary}
            </p>
          </div>

          {/* Section 4 Banner Intro */}
          <div className="pt-4 border-t border-slate-100 space-y-2">
            <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
              Section 4 Vision Banner Intro (Viksit Bharat @2047 &amp; Swarna Andhra @2047)
            </label>
            <textarea
              rows={3}
              value={vision2047Data.visionBannerText}
              onChange={(e) =>
                setVision2047Data({ ...vision2047Data, visionBannerText: e.target.value })
              }
              placeholder={DEFAULT_VISION_BANNER_TEXT}
              className="w-full px-4 py-2.5 text-sm font-medium bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#002147]/20 focus:border-[#002147] leading-relaxed"
            />
          </div>

          {/* 4a. Our Commitment & 4d. Our Vision for the Future */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <StringListEditor
              title="4a. Our Commitment (Core Pillars)"
              subtitle="8 commitment cards displayed under Section 4a."
              items={vision2047Data.visionCommitments}
              onChange={(visionCommitments) =>
                setVision2047Data({ ...vision2047Data, visionCommitments })
              }
              addLabel="Add Commitment"
            />
            <StringListEditor
              title="4d. Our Vision for the Future"
              subtitle="5 aspiration cards displayed under Section 4d."
              items={vision2047Data.futureVisions}
              onChange={(futureVisions) =>
                setVision2047Data({ ...vision2047Data, futureVisions })
              }
              addLabel="Add Vision Point"
            />
          </div>

          {/* 4c. Signature Initiatives */}
          <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
              <div>
                <h4 className="font-outfit font-extrabold text-sm text-[#002147]">
                  4c. Vision 2047 – Signature Initiatives
                </h4>
                <p className="text-[11px] text-slate-500 font-medium">
                  Flagship programs featured in the tricolor cards grid.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setVision2047Data({
                    ...vision2047Data,
                    signatureInitiatives: [
                      ...vision2047Data.signatureInitiatives,
                      { title: "", desc: "" },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#002147] hover:bg-blue-950 text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="h-3 w-3 text-amber-300" />
                <span>Add Initiative</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {vision2047Data.signatureInitiatives.map((initItem: VisionInitiative, idx: number) => (
                <div key={idx} className="p-3 rounded-xl bg-white border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={initItem.title}
                      onChange={(e) => {
                        const copy = [...vision2047Data.signatureInitiatives];
                        copy[idx] = { ...copy[idx], title: e.target.value };
                        setVision2047Data({ ...vision2047Data, signatureInitiatives: copy });
                      }}
                      placeholder="Initiative title..."
                      className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setVision2047Data({
                          ...vision2047Data,
                          signatureInitiatives: vision2047Data.signatureInitiatives.filter(
                            (_, i) => i !== idx
                          ),
                        })
                      }
                      className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                      title="Delete initiative"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={2}
                    value={initItem.desc}
                    onChange={(e) => {
                      const copy = [...vision2047Data.signatureInitiatives];
                      copy[idx] = { ...copy[idx], desc: e.target.value };
                      setVision2047Data({ ...vision2047Data, signatureInitiatives: copy });
                    }}
                    placeholder="Short initiative description..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* 4b. Strategic Focus Areas */}
          <div className="p-4 sm:p-5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-3">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
              <div>
                <h4 className="font-outfit font-extrabold text-sm text-[#002147]">
                  4b. Strategic Focus Areas (Key Thrusts)
                </h4>
                <p className="text-[11px] text-slate-500 font-medium">
                  Enter one bullet point per line inside each Focus Area card.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setVision2047Data({
                    ...vision2047Data,
                    focusAreas: [
                      ...vision2047Data.focusAreas,
                      { title: "", bullets: [""], links: [] },
                    ],
                  })
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#002147] hover:bg-blue-950 text-white text-[11px] font-bold cursor-pointer"
              >
                <Plus className="h-3 w-3 text-amber-300" />
                <span>Add Focus Area</span>
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {vision2047Data.focusAreas.map((area: VisionFocusArea, idx: number) => (
                <div key={idx} className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2.5">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={area.title}
                      onChange={(e) => {
                        const copy = [...vision2047Data.focusAreas];
                        copy[idx] = { ...copy[idx], title: e.target.value };
                        setVision2047Data({ ...vision2047Data, focusAreas: copy });
                      }}
                      placeholder="Focus Area Title..."
                      className="flex-1 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-extrabold text-[#002147]"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setVision2047Data({
                          ...vision2047Data,
                          focusAreas: vision2047Data.focusAreas.filter((_, i) => i !== idx),
                        })
                      }
                      className="p-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                      title="Delete focus area"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <textarea
                    rows={4}
                    value={area.bullets.join("\n")}
                    onChange={(e) => {
                      const copy = [...vision2047Data.focusAreas];
                      copy[idx] = {
                        ...copy[idx],
                        bullets: e.target.value.split("\n"),
                      };
                      setVision2047Data({ ...vision2047Data, focusAreas: copy });
                    }}
                    placeholder="One bullet point per line..."
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 leading-relaxed"
                  />

                  {/* Focus Area Reference Links */}
                  <div className="pt-2 border-t border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">
                        Reference Links
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const copy = [...vision2047Data.focusAreas];
                          const currentLinks = Array.isArray(copy[idx].links) ? copy[idx].links : [];
                          copy[idx] = {
                            ...copy[idx],
                            links: [...currentLinks, { text: "", url: "" }],
                          };
                          setVision2047Data({ ...vision2047Data, focusAreas: copy });
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-slate-100 hover:bg-slate-200 text-[10px] font-bold text-[#002147] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" /> Add Link
                      </button>
                    </div>
                    {(area.links || []).map((linkItem: { text: string; url: string }, lIdx: number) => (
                      <div key={lIdx} className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={linkItem.text || ""}
                          onChange={(e) => {
                            const copy = [...vision2047Data.focusAreas];
                            const nextLinks = [...(copy[idx].links || [])];
                            nextLinks[lIdx] = { ...nextLinks[lIdx], text: e.target.value };
                            copy[idx] = { ...copy[idx], links: nextLinks };
                            setVision2047Data({ ...vision2047Data, focusAreas: copy });
                          }}
                          placeholder="Label (e.g. NITI Aayog)"
                          className="w-1/3 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-semibold"
                        />
                        <input
                          type="url"
                          value={linkItem.url || ""}
                          onChange={(e) => {
                            const copy = [...vision2047Data.focusAreas];
                            const nextLinks = [...(copy[idx].links || [])];
                            nextLinks[lIdx] = { ...nextLinks[lIdx], url: e.target.value };
                            copy[idx] = { ...copy[idx], links: nextLinks };
                            setVision2047Data({ ...vision2047Data, focusAreas: copy });
                          }}
                          placeholder="https://..."
                          className="flex-1 px-2.5 py-1.5 rounded-lg border border-slate-200 text-[11px] font-mono"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const copy = [...vision2047Data.focusAreas];
                            const nextLinks = (copy[idx].links || []).filter((_, i) => i !== lIdx);
                            copy[idx] = { ...copy[idx], links: nextLinks };
                            setVision2047Data({ ...vision2047Data, focusAreas: copy });
                          }}
                          className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                          title="Remove link"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4e. Reference Resource Portals */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <PortalLinksEditor
              title="4e. Viksit Bharat @2047 National Portals"
              items={vision2047Data.externalResources.viksit}
              onChange={(viksit) =>
                setVision2047Data({
                  ...vision2047Data,
                  externalResources: { ...vision2047Data.externalResources, viksit },
                })
              }
            />
            <PortalLinksEditor
              title="4e. Swarna Andhra @2047 State Portals"
              items={vision2047Data.externalResources.swarna}
              onChange={(swarna) =>
                setVision2047Data({
                  ...vision2047Data,
                  externalResources: { ...vision2047Data.externalResources, swarna },
                })
              }
            />
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: STRATEGIC FRAMEWORK & PILLARS EDITOR (OPTION 2A) */}
      {/* ========================================================================= */}
      {activeTab === "framework" && (
        <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-6 sm:p-8 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div className="flex items-center gap-3.5">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-50 border border-purple-200 text-purple-700 shadow-xs">
                <Milestone className="h-5 w-5" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900">
                  Institutional Strategic Framework Editor
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Add, edit, reorder, or remove all 4 Performance Indicator cards and 4 Strategic Priority cards shown live on the portal.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFrameworkData(DEFAULT_FRAMEWORK_DATA)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>
              <a
                href="/strategic-plans-and-future-directions"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-all cursor-pointer"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Open Live Strategic Portal</span>
              </a>
            </div>
          </div>

          {/* Section 1: Institutional Performance Indicators */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#002147]">
              <GraduationCap className="h-5 w-5 text-blue-700" />
              <h4 className="font-outfit font-black text-base uppercase tracking-wider">
                1. Institutional Performance Indicators
              </h4>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <StringListEditor
                title="Academic Performance Indicators"
                items={frameworkData.academicIndicators}
                onChange={(academicIndicators) =>
                  setFrameworkData({ ...frameworkData, academicIndicators })
                }
                addLabel="Add Indicator"
              />
              <StringListEditor
                title="Research & Innovation Indicators"
                items={frameworkData.researchIndicators}
                onChange={(researchIndicators) =>
                  setFrameworkData({ ...frameworkData, researchIndicators })
                }
                addLabel="Add Indicator"
              />
              <StringListEditor
                title="Societal Impact Indicators"
                items={frameworkData.societalIndicators}
                onChange={(societalIndicators) =>
                  setFrameworkData({ ...frameworkData, societalIndicators })
                }
                addLabel="Add Indicator"
              />
              <StringListEditor
                title="Institutional Excellence Indicators"
                items={frameworkData.excellenceIndicators}
                onChange={(excellenceIndicators) =>
                  setFrameworkData({ ...frameworkData, excellenceIndicators })
                }
                addLabel="Add Indicator"
              />
            </div>
          </div>

          {/* Section 2: Strategic Priorities */}
          <div className="space-y-4 pt-6 border-t border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="flex items-center gap-2 text-[#002147]">
                <Milestone className="h-5 w-5 text-indigo-700" />
                <h4 className="font-outfit font-black text-base uppercase tracking-wider">
                  2. Strategic Priorities Cards
                </h4>
              </div>
              <div className="w-full sm:w-80">
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Section 2 Heading / Planning Period
                </label>
                <input
                  type="text"
                  value={frameworkData.prioritiesHeading}
                  onChange={(e) =>
                    setFrameworkData({ ...frameworkData, prioritiesHeading: e.target.value })
                  }
                  placeholder="2. Strategic Priorities – 2026–2031"
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-800"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <StringListEditor
                title="a. Academic Priorities"
                items={frameworkData.academicPriorities}
                onChange={(academicPriorities) =>
                  setFrameworkData({ ...frameworkData, academicPriorities })
                }
                addLabel="Add Priority"
              />
              <StringListEditor
                title="b. Infrastructure Priorities"
                items={frameworkData.infraPriorities}
                onChange={(infraPriorities) =>
                  setFrameworkData({ ...frameworkData, infraPriorities })
                }
                addLabel="Add Priority"
              />
              <StringListEditor
                title="c. Financial Priorities"
                items={frameworkData.financialPriorities}
                onChange={(financialPriorities) =>
                  setFrameworkData({ ...frameworkData, financialPriorities })
                }
                addLabel="Add Priority"
              />
              <StringListEditor
                title="d. Global Goals & Internationalization"
                items={frameworkData.globalPriorities}
                onChange={(globalPriorities) =>
                  setFrameworkData({ ...frameworkData, globalPriorities })
                }
                addLabel="Add Priority"
              />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* ADD / EDIT DOCUMENT MODAL */}
      {/* ========================================================================= */}
      {isDocModalOpen && editingDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div
            className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="bg-[#002147] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-amber-400" />
                <h3 className="font-outfit font-black text-lg text-white">
                  {isEditingExisting ? "Edit Strategic Document" : "Add New Strategic Document"}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDocModalOpen(false)}
                className="p-1 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Modal Form */}
            <div className="p-6 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-slate-700 mb-1.5">
                  Document Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="e.g., Annual Deployment Plan 2026–2027"
                  value={editingDoc.title}
                  onChange={(e) => setEditingDoc({ ...editingDoc, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm font-semibold bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#002147]/20 focus:border-[#002147]"
                />
              </div>

              {/* Upload or File URL */}
              <div className="space-y-2">
                <label className="block text-xs font-black uppercase tracking-wider text-slate-700">
                  PDF Document File <span className="text-red-500">*</span>
                </label>

                {/* Upload Box */}
                <div className="border-2 border-dashed border-slate-300 hover:border-[#002147] rounded-2xl p-4 text-center transition-colors bg-slate-50/50">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="doc-pdf-file-upload"
                  />
                  <label
                    htmlFor="doc-pdf-file-upload"
                    className="flex flex-col items-center justify-center gap-2 cursor-pointer"
                  >
                    {uploadingPdf ? (
                      <>
                        <Loader2 className="h-7 w-7 text-[#002147] animate-spin" />
                        <span className="text-xs font-bold text-slate-700">Uploading PDF to Sanity CDN...</span>
                      </>
                    ) : (
                      <>
                        <UploadCloud className="h-7 w-7 text-[#002147]" />
                        <span className="text-xs font-bold text-slate-700">
                          Click to browse and upload a PDF file
                        </span>
                        <span className="text-[11px] text-slate-400">
                          Directly uploads into Sanity Asset Pipeline
                        </span>
                      </>
                    )}
                  </label>
                </div>

                {/* Attached File URL (Read-only, Clear option) */}
                <div className="pt-2">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-bold text-slate-500">
                      Attached PDF URL (Use Upload above):
                    </span>
                    {editingDoc.fileUrl && (
                      <button
                        type="button"
                        onClick={() => setEditingDoc({ ...editingDoc, fileUrl: "", assetId: undefined })}
                        className="text-[11px] font-bold text-red-600 hover:underline cursor-pointer"
                      >
                        Clear / Remove PDF
                      </button>
                    )}
                  </div>
                  <input
                    type="text"
                    readOnly
                    placeholder="Use the PDF uploader above to attach a file"
                    value={editingDoc.fileUrl || ""}
                    className="w-full px-3.5 py-2 text-xs font-semibold bg-slate-100 text-slate-500 border border-slate-200 rounded-xl cursor-not-allowed focus:outline-none"
                    title="Use the PDF upload box above to attach a document"
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsDocModalOpen(false)}
                className="px-4 py-2 text-xs font-bold text-slate-600 hover:text-slate-900 rounded-xl hover:bg-slate-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveDocModal}
                className="px-5 py-2 text-xs font-bold text-white bg-[#002147] hover:bg-[#003366] rounded-xl transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                {isEditingExisting ? "Update Document" : "Add to List"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* PDF PREVIEW MODAL */}
      {/* ========================================================================= */}
      {previewUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-4xl w-full h-[85vh] shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
            <div className="bg-[#002147] text-white px-6 py-4 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2.5">
                <FileText className="h-5 w-5 text-amber-400" />
                <h3 className="font-outfit font-black text-sm sm:text-base text-white truncate max-w-xl">
                  {previewTitle}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={previewUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                  title="Open in new tab"
                >
                  <ExternalLink className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewUrl(null)}
                  className="p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10"
                  title="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 w-full bg-slate-100">
              <iframe
                src={`${previewUrl}#toolbar=0`}
                className="w-full h-full border-none"
                title="PDF Preview"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default StrategicPlanManager;
