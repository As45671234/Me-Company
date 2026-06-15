import { NextRequest, NextResponse } from "next/server";
import { getAllLeads, markLeadRead, deleteLead, initDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  await initDb();
  const leads = await getAllLeads();
  return NextResponse.json(leads);
}

export async function PATCH(request: NextRequest) {
  await initDb();
  const { id } = await request.json();
  await markLeadRead(Number(id));
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  await initDb();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await deleteLead(Number(id));
  return NextResponse.json({ ok: true });
}
