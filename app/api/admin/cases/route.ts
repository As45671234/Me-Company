import { NextRequest, NextResponse } from "next/server";
import { getAllCases, createCase, updateCase, deleteCase, initDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  await initDb();
  const cases = await getAllCases();
  return NextResponse.json(cases);
}

export async function POST(request: NextRequest) {
  await initDb();
  const body = await request.json();
  const id = await createCase({
    name: body.name,
    desc: body.desc,
    tag: body.tag,
    stats: body.stats ?? [],
    href: body.href ?? "/portfolio",
    featured: body.featured ?? false,
    sort_order: body.sort_order ?? 0,
  });
  return NextResponse.json({ id });
}

export async function PUT(request: NextRequest) {
  await initDb();
  const body = await request.json();
  const { id, ...data } = body;
  await updateCase(Number(id), data);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  await initDb();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await deleteCase(Number(id));
  return NextResponse.json({ ok: true });
}
