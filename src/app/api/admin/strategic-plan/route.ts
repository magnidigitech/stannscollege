import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { verifyAdminSessionToken } from "@/lib/admin-auth";
import {
  DEFAULT_FEEDBACK_LINKS,
  mergeFrameworkData,
  mergeVision2047Data,
} from "@/lib/strategic-plan-defaults";

const PROJECT_ID = "fhjwqub5";
const DATASET = "production";
const COOKIE_NAME = "stanns_admin_session";
const STRATEGIC_PLAN_DOC_ID = "strategic-plan-2024-2030";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
};

function getSanityClient() {
  const token = process.env.SANITY_WRITE_TOKEN;
  return createClient({
    projectId: PROJECT_ID,
    dataset: DATASET,
    apiVersion: "2024-03-01",
    token: token || undefined,
    useCdn: false,
  });
}

function checkAdminAuth(req: NextRequest): boolean {
  const token = req.cookies.get(COOKIE_NAME)?.value;
  if (!token) return false;
  const session = verifyAdminSessionToken(token);
  return !!session;
}

/**
 * GET /api/admin/strategic-plan
 * Returns current strategic plan feedback form links
 */
export async function GET() {
  try {
    const client = getSanityClient();
    const doc = await client.fetch(
      `*[_type == "strategicPlan" && !(_id in path("drafts.**"))][0]{
        _id,
        title,
        executiveSummary,
        studentFeedbackFormUrl,
        facultyFeedbackFormUrl,
        parentFeedbackFormUrl,
        alumniFeedbackFormUrl,
        communityFeedbackFormUrl,
        employerFeedbackFormUrl,
        frameworkData,
        vision2047Data
      }`
    );

    const cleanUrl = (url?: string, fallback: string = "https://www.google.com") => {
      if (!url || url === "https://www.google.com/search?q=%23" || url.trim() === "") {
        return fallback;
      }
      return url.trim();
    };

    const links = {
      studentFeedbackFormUrl: cleanUrl(doc?.studentFeedbackFormUrl, DEFAULT_FEEDBACK_LINKS.studentFeedbackFormUrl),
      facultyFeedbackFormUrl: cleanUrl(doc?.facultyFeedbackFormUrl, DEFAULT_FEEDBACK_LINKS.facultyFeedbackFormUrl),
      parentFeedbackFormUrl: cleanUrl(doc?.parentFeedbackFormUrl, DEFAULT_FEEDBACK_LINKS.parentFeedbackFormUrl),
      alumniFeedbackFormUrl: cleanUrl(doc?.alumniFeedbackFormUrl, DEFAULT_FEEDBACK_LINKS.alumniFeedbackFormUrl),
      communityFeedbackFormUrl: cleanUrl(doc?.communityFeedbackFormUrl, DEFAULT_FEEDBACK_LINKS.communityFeedbackFormUrl),
      employerFeedbackFormUrl: cleanUrl(doc?.employerFeedbackFormUrl, DEFAULT_FEEDBACK_LINKS.employerFeedbackFormUrl),
    };

    return NextResponse.json(
      {
        success: true,
        docId: doc?._id || STRATEGIC_PLAN_DOC_ID,
        title: doc?.title || "Strategic Plans & Future Directions",
        executiveSummary: doc?.executiveSummary || "",
        links,
        frameworkData: mergeFrameworkData(doc?.frameworkData),
        vision2047Data: mergeVision2047Data(doc?.vision2047Data),
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("Error fetching strategic plan feedback links:", err);
    return NextResponse.json(
      {
        success: true,
        docId: STRATEGIC_PLAN_DOC_ID,
        title: "Strategic Plans & Future Directions",
        executiveSummary: "",
        links: DEFAULT_FEEDBACK_LINKS,
        frameworkData: mergeFrameworkData(null),
        vision2047Data: mergeVision2047Data(null),
      },
      { headers: NO_STORE_HEADERS }
    );
  }
}

/**
 * POST /api/admin/strategic-plan
 * Updates strategic plan feedback form links in Sanity
 */
export async function POST(req: NextRequest) {
  try {
    if (!checkAdminAuth(req)) {
      return NextResponse.json(
        { success: false, error: "Unauthorized: Please log in to update links." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      title,
      executiveSummary,
      studentFeedbackFormUrl,
      facultyFeedbackFormUrl,
      parentFeedbackFormUrl,
      alumniFeedbackFormUrl,
      communityFeedbackFormUrl,
      employerFeedbackFormUrl,
      frameworkData,
      vision2047Data,
    } = body;

    const client = getSanityClient();

    // Check if strategicPlan doc exists
    const existing = await client.fetch(
      `*[_type == "strategicPlan" && !(_id in path("drafts.**"))][0]._id`
    );

    const docId = existing || STRATEGIC_PLAN_DOC_ID;

    const patchPayload: Record<string, any> = {};

    if (studentFeedbackFormUrl !== undefined) {
      patchPayload.studentFeedbackFormUrl = (studentFeedbackFormUrl || "").trim() || DEFAULT_FEEDBACK_LINKS.studentFeedbackFormUrl;
    }
    if (facultyFeedbackFormUrl !== undefined) {
      patchPayload.facultyFeedbackFormUrl = (facultyFeedbackFormUrl || "").trim() || DEFAULT_FEEDBACK_LINKS.facultyFeedbackFormUrl;
    }
    if (parentFeedbackFormUrl !== undefined) {
      patchPayload.parentFeedbackFormUrl = (parentFeedbackFormUrl || "").trim() || DEFAULT_FEEDBACK_LINKS.parentFeedbackFormUrl;
    }
    if (alumniFeedbackFormUrl !== undefined) {
      patchPayload.alumniFeedbackFormUrl = (alumniFeedbackFormUrl || "").trim() || DEFAULT_FEEDBACK_LINKS.alumniFeedbackFormUrl;
    }
    if (communityFeedbackFormUrl !== undefined) {
      patchPayload.communityFeedbackFormUrl = (communityFeedbackFormUrl || "").trim() || DEFAULT_FEEDBACK_LINKS.communityFeedbackFormUrl;
    }
    if (employerFeedbackFormUrl !== undefined) {
      patchPayload.employerFeedbackFormUrl = (employerFeedbackFormUrl || "").trim() || DEFAULT_FEEDBACK_LINKS.employerFeedbackFormUrl;
    }
    if (executiveSummary !== undefined) {
      patchPayload.executiveSummary = executiveSummary.trim();
    }
    if (title !== undefined) {
      patchPayload.title = title.trim();
    }
    if (frameworkData !== undefined) {
      patchPayload.frameworkData = mergeFrameworkData(frameworkData);
    }
    if (vision2047Data !== undefined) {
      patchPayload.vision2047Data = mergeVision2047Data(vision2047Data);
    }

    if (existing) {
      await client.patch(docId).set(patchPayload).commit();
    } else {
      await client.createIfNotExists({
        _id: STRATEGIC_PLAN_DOC_ID,
        _type: "strategicPlan",
        title: title || "Strategic Plans & Future Directions",
        ...patchPayload,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Strategic plan updated successfully in Sanity!",
      title,
      executiveSummary,
      links: {
        studentFeedbackFormUrl,
        facultyFeedbackFormUrl,
        parentFeedbackFormUrl,
        alumniFeedbackFormUrl,
        communityFeedbackFormUrl,
        employerFeedbackFormUrl,
      },
    });
  } catch (err: any) {
    console.error("Error saving strategic plan feedback links to Sanity:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to save links to Sanity." },
      { status: 500 }
    );
  }
}
