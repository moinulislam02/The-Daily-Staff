import type { NextRequest } from "next/server";
import { verifyApiAuth } from "@/lib/api-auth";
import { getPublicBaseUrl } from "@/lib/article-serializer";
import { connectDB } from "@/lib/mongodb";
import { MediaModel } from "@/models/Media";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/avif",
]);

const MAX_FILE_BYTES = 8 * 1024 * 1024; // 8 MB

export async function POST(req: NextRequest) {
  const auth = verifyApiAuth(req);
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return Response.json(
      { error: "Request must be multipart/form-data with field name 'file'." },
      { status: 400 }
    );
  }

  const fileEntry = formData.get("file");
  if (!(fileEntry instanceof File)) {
    return Response.json(
      { error: "Missing uploaded file under form field 'file'." },
      { status: 400 }
    );
  }

  if (!ALLOWED_MIME_TYPES.has(fileEntry.type)) {
    return Response.json(
      {
        error: `Unsupported mime type "${fileEntry.type}". Allowed: image/jpeg, image/png, image/webp, image/avif.`,
      },
      { status: 400 }
    );
  }

  if (fileEntry.size <= 0) {
    return Response.json({ error: "Uploaded file is empty." }, { status: 400 });
  }

  if (fileEntry.size > MAX_FILE_BYTES) {
    return Response.json(
      { error: "File exceeds maximum 8 MB limit." },
      { status: 413 }
    );
  }

  const altRaw = formData.get("alt");
  const alt = typeof altRaw === "string" ? altRaw.trim().slice(0, 200) : undefined;

  try {
    await connectDB();
    const arrayBuffer = await fileEntry.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const safeName =
      fileEntry.name.replace(/[^a-zA-Z0-9._-]+/g, "-").slice(0, 120) ||
      "upload";

    const doc = await MediaModel.create({
      filename: `${Date.now()}-${safeName}`,
      original_name: fileEntry.name.slice(0, 200),
      mime_type: fileEntry.type,
      size: fileEntry.size,
      alt,
      data: buffer,
    });

    const baseUrl = getPublicBaseUrl(req);
    const path = `/api/media/${String(doc._id)}`;

    return Response.json(
      {
        data: {
          id: String(doc._id),
          url: `${baseUrl}${path}`,
          path,
          mime_type: doc.mime_type,
          size: doc.size,
          alt: doc.alt ?? null,
          created_at: new Date(doc.createdAt).toISOString(),
        },
      },
      { status: 201 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to store media asset.";
    return Response.json({ error: message }, { status: 500 });
  }
}
