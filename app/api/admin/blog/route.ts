import { NextRequest, NextResponse } from "next/server";
import { getAllPosts, createPost, updatePost, deletePost, initDb } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  await initDb();
  const posts = await getAllPosts();
  return NextResponse.json(posts);
}

export async function POST(request: NextRequest) {
  await initDb();
  const body = await request.json();
  const id = await createPost({
    title: body.title,
    slug: body.slug,
    excerpt: body.excerpt ?? "",
    content: body.content ?? "",
    published: body.published ?? false,
  });
  return NextResponse.json({ id });
}

export async function PUT(request: NextRequest) {
  await initDb();
  const body = await request.json();
  const { id, ...data } = body;
  await updatePost(Number(id), data);
  return NextResponse.json({ ok: true });
}

export async function DELETE(request: NextRequest) {
  await initDb();
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await deletePost(Number(id));
  return NextResponse.json({ ok: true });
}
