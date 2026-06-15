import { NextRequest, NextResponse } from "next/server";
import { createLead, initDb } from "@/lib/db";

export async function POST(request: NextRequest) {
  try {
    await initDb();
    const body = await request.json();
    const { name, contact, message } = body;
    if (!name || !contact || !message) {
      return NextResponse.json({ error: "Все поля обязательны" }, { status: 400 });
    }
    const id = await createLead({ name, contact, message });
    return NextResponse.json({ id });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Ошибка сервера" }, { status: 500 });
  }
}
