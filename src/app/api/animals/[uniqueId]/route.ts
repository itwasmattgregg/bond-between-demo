import { NextResponse } from "next/server";
import { fetchAnimalDetail } from "@/lib/shelterluv";

type Params = { params: Promise<{ uniqueId: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { uniqueId } = await params;
  const animal = await fetchAnimalDetail(uniqueId);

  if (!animal) {
    return NextResponse.json({ error: "Animal not found" }, { status: 404 });
  }

  return NextResponse.json(animal, {
    headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
  });
}
