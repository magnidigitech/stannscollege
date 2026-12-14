import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { verifyAdminSessionToken } from "@/lib/admin-auth";
import {
  UG_PROGRAMMES_INTAKE,
  PG_PROGRAMMES_INTAKE,
  UG_ELIGIBILITY_CRITERIA,
  PG_ELIGIBILITY_CRITERIA,
  ADMISSION_DOCUMENTS,
  ADMISSION_DESK_INFO,
  ADMISSION_YEARLY_RECORDS,
} from "@/components/admissions/staticData";

const PROJECT_ID = "fhjwqub5";
const DATASET = "production";
const COOKIE_NAME = "stanns_admin_session";
const ADMISSIONS_DOC_ID = "admissions-portal-singleton";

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

const DEFAULT_ADMISSIONS_DATA = {
  ugProgrammes: UG_PROGRAMMES_INTAKE,
  pgProgrammes: PG_PROGRAMMES_INTAKE,
  ugEligibility: UG_ELIGIBILITY_CRITERIA,
  pgEligibility: PG_ELIGIBILITY_CRITERIA,
  documents: ADMISSION_DOCUMENTS,
  deskInfo: ADMISSION_DESK_INFO,
  yearlyRecords: ADMISSION_YEARLY_RECORDS,
};

/**
 * GET /api/admin/admissions
 * Returns current admissions data from Sanity or fallback static defaults
 */
export async function GET() {
  try {
    const client = getSanityClient();
    const query = `*[_type == "admissionsPortal" && !(_id in path("drafts.**"))][0]`;
    const prosQuery = `*[_type == "collegeProspectus" && !(_id in path("drafts.**"))] | order(isCurrent desc, displayOrder asc) {
      _id,
      title,
      academicYear,
      description,
      isCurrent,
      "fileUrl": coalesce(file.asset->url, ""),
      "assetId": file.asset._ref
    }`;
    const [doc, prosList] = await Promise.all([
      client.fetch(query),
      client.fetch(prosQuery),
    ]);
    const activePros = Array.isArray(prosList) && prosList.length > 0 ? prosList[0] : null;

    if (doc && doc.portalData) {
      const mergedData = {
        ...doc.portalData,
        documents: {
          ...(doc.portalData.documents || {}),
          prospectusCount: Array.isArray(prosList) ? prosList.length : 0,
          prospectusPdf: activePros ? activePros.fileUrl : "",
          prospectusDocId: activePros?._id || "",
          prospectusAssetId: activePros?.assetId || "",
          prospectusTitle: activePros?.title || "",
          prospectusYear: activePros?.academicYear || "",
          prospectusDescription: activePros?.description || "",
        },
      };
      return NextResponse.json(
        {
          success: true,
          data: mergedData,
          lastUpdated: doc._updatedAt || null,
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    // Return default structured data if not yet saved in Sanity
    return NextResponse.json(
      {
        success: true,
        data: DEFAULT_ADMISSIONS_DATA,
        lastUpdated: null,
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("Error fetching admissions data:", err);
    return NextResponse.json(
      {
        success: true,
        data: DEFAULT_ADMISSIONS_DATA,
        error: err.message,
      },
      { headers: NO_STORE_HEADERS }
    );
  }
}

/**
 * POST /api/admin/admissions
 * Updates the admissions singleton in Sanity
 */
export async function POST(req: NextRequest) {
  if (!checkAdminAuth(req)) {
    return NextResponse.json(
      { success: false, error: "Unauthorized. Admin session required." },
      { status: 401 }
    );
  }

  try {
    const body = await req.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { success: false, error: "Invalid admissions payload" },
        { status: 400 }
      );
    }

    const client = getSanityClient();
    const doc = {
      _id: ADMISSIONS_DOC_ID,
      _type: "admissionsPortal",
      title: "Admissions Portal Data",
      lastUpdated: new Date().toISOString(),
      portalData: body,
    };

    const result = await client.createOrReplace(doc);

    // Sync Prospectus PDF upload back to Sanity collegeProspectus so Home & Admissions always match
    const prosAssetId = body?.documents?.prospectusAssetId;
    if (prosAssetId) {
      const targetId =
        body?.documents?.prospectusDocId ||
        (await client.fetch(
          `*[_type == "collegeProspectus" && !(_id in path("drafts.**"))] | order(isCurrent desc, displayOrder asc)[0]._id`
        ));
      if (targetId) {
        await client
          .patch(targetId)
          .set({
            file: { _type: "file", asset: { _type: "reference", _ref: prosAssetId } },
          })
          .commit();
      } else {
        await client.create({
          _type: "collegeProspectus",
          title: body?.documents?.prospectusTitle || "St. Ann's Comprehensive Prospectus",
          academicYear: body?.documents?.prospectusYear || "2025-2026",
          description: body?.documents?.prospectusDescription || "",
          isCurrent: true,
          displayOrder: 1,
          highlights: [],
          file: { _type: "file", asset: { _type: "reference", _ref: prosAssetId } },
        });
      }
    }

    return NextResponse.json({
      success: true,
      data: result.portalData,
      message: "Admissions data updated successfully in Sanity.",
    });
  } catch (err: any) {
    console.error("Error saving admissions data to Sanity:", err);
    return NextResponse.json(
      { success: false, error: err.message || "Failed to save admissions data" },
      { status: 500 }
    );
  }
}
