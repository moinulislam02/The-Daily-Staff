import type { NextRequest } from "next/server";
import mongoose from "mongoose";
import { verifyApiAuth } from "@/lib/api-auth";
import { connectDB } from "@/lib/mongodb";
import { MediaModel, type MediaDoc } from "@/models/Media";

interface RouteParams {
  params: Promise<{ id: string }>;
}

export async function GET(_req: NextRequest, { params }: RouteParams) {
  const { id } = await params;

  if (!mongoose.isValidObjectId(id)) {
    return Response.json({ error: "Invalid media ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const doc = await MediaModel.findById(id);
    if (!doc) {
      return Response.json({ error: "Media not found." }, { status: 404 });
    }

    const buf = Buffer.isBuffer(doc.data) ? doc.data : Buffer.from(doc.data);
    const body = new ArrayBuffer(buf.byteLength);
    new Uint8Array(body).set(buf);

    return new Response(body, {
      status: 200,
      headers: {
        "Content-Type": doc.mime_type,
        "Content-Length": String(doc.size),
        "Cache-Control": "public, max-age=31536000, immutable",
        ETag: `"${String(doc._id)}"`,
      },
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to retrieve media.";
    return Response.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: RouteParams) {
  const auth = verifyApiAuth(req);
  if (!auth.ok) {
    return Response.json({ error: auth.error }, { status: auth.status });
  }

  const { id } = await params;
  if (!mongoose.isValidObjectId(id)) {
    return Response.json({ error: "Invalid media ID." }, { status: 400 });
  }

  try {
    await connectDB();
    const deleted = await MediaModel.findByIdAndDelete(id).lean<MediaDoc | null>();
    if (!deleted) {
      return Response.json({ error: "Media not found." }, { status: 404 });
    }
    return Response.json(
      { data: { id: String(deleted._id), deleted: true } },
      { status: 200 }
    );
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete media.";
    return Response.json({ error: message }, { status: 500 });
  }
}
