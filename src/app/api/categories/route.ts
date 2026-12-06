import { getPublishingTaxonomy } from "@/data/categories";

export async function GET() {
  return Response.json({ data: getPublishingTaxonomy() }, { status: 200 });
}
