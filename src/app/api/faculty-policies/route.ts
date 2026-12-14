import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { DEFAULT_FACULTY_POLICY_DOCS } from "@/components/faculty/staticData";

const PROJECT_ID = "fhjwqub5";
const DATASET = "production";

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

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function GET() {
  try {
    const client = getSanityClient();
    const query = `*[_type in ["facultyPolicyDocument", "facultyPdfDocument"] && !(_id in path("drafts.**"))] | order(displayOrder asc, _createdAt asc) {
      _id,
      _type,
      documentId,
      title,
      subtitle,
      category,
      year,
      "fileUrl": coalesce(fileUrl, pdfFile.asset->url),
      certificatesUrl,
      displayOrder
    }`;
    const docs = await client.fetch(query);

    const formatted = Array.isArray(docs)
      ? docs.map((d: any) => ({
          id: d.documentId || d._id,
          _id: d._id,
          _type: d._type,
          title: d.title,
          subtitle: d.subtitle || "",
          category: d.category || "recruitment",
          year: d.year || "2025–2026",
          fileUrl: d.fileUrl || "",
          certificatesUrl: d.certificatesUrl || "",
          displayOrder: d.displayOrder || 0,
        }))
      : [];
    return NextResponse.json(
      { success: true, documents: formatted },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  } catch (err: any) {
    console.error("Failed to fetch public faculty policy documents:", err);
    return NextResponse.json(
      { success: true, documents: DEFAULT_FACULTY_POLICY_DOCS },
      {
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0",
        },
      }
    );
  }
}
