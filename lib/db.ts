import { createClient } from "@libsql/client";
import path from "path";

const DB_PATH = path.resolve(process.cwd(), "data", "app.db");

let _client: ReturnType<typeof createClient> | null = null;
let _initialized = false;

export function getDb() {
  if (!_client) {
    _client = createClient({ url: `file:${DB_PATH}` });
  }
  return _client;
}

export async function initDb() {
  if (_initialized) return;
  const db = getDb();

  await db.executeMultiple(`
    CREATE TABLE IF NOT EXISTS blog_posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      excerpt TEXT NOT NULL DEFAULT '',
      content TEXT NOT NULL DEFAULT '',
      published INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS cases (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      desc TEXT NOT NULL,
      tag TEXT NOT NULL,
      stats TEXT NOT NULL DEFAULT '[]',
      href TEXT NOT NULL DEFAULT '/portfolio',
      featured INTEGER NOT NULL DEFAULT 0,
      sort_order INTEGER NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS leads (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      contact TEXT NOT NULL,
      message TEXT NOT NULL,
      read INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);
  _initialized = true;
}

// ─── Types ────────────────────────────────────────────────────────────────────

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface Case {
  id: number;
  name: string;
  desc: string;
  tag: string;
  stats: string[];
  href: string;
  featured: boolean;
  sort_order: number;
}

export interface Lead {
  id: number;
  name: string;
  contact: string;
  message: string;
  read: boolean;
  created_at: string;
}

// ─── Blog ─────────────────────────────────────────────────────────────────────

export async function getAllPosts(onlyPublished = false): Promise<BlogPost[]> {
  const db = getDb();
  const where = onlyPublished ? "WHERE published = 1" : "";
  const res = await db.execute(`SELECT * FROM blog_posts ${where} ORDER BY created_at DESC`);
  return res.rows.map(rowToPost);
}

export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const db = getDb();
  const res = await db.execute({ sql: "SELECT * FROM blog_posts WHERE slug = ?", args: [slug] });
  if (!res.rows.length) return null;
  return rowToPost(res.rows[0]);
}

export async function createPost(data: Omit<BlogPost, "id" | "created_at" | "updated_at">): Promise<number> {
  const db = getDb();
  const res = await db.execute({
    sql: `INSERT INTO blog_posts (title, slug, excerpt, content, published) VALUES (?, ?, ?, ?, ?)`,
    args: [data.title, data.slug, data.excerpt, data.content, data.published ? 1 : 0],
  });
  return Number(res.lastInsertRowid);
}

export async function updatePost(id: number, data: Partial<Omit<BlogPost, "id" | "created_at">>): Promise<void> {
  const db = getDb();
  const fields: string[] = [];
  const args: (string | number)[] = [];
  if (data.title !== undefined) { fields.push("title = ?"); args.push(data.title); }
  if (data.slug !== undefined) { fields.push("slug = ?"); args.push(data.slug); }
  if (data.excerpt !== undefined) { fields.push("excerpt = ?"); args.push(data.excerpt); }
  if (data.content !== undefined) { fields.push("content = ?"); args.push(data.content); }
  if (data.published !== undefined) { fields.push("published = ?"); args.push(data.published ? 1 : 0); }
  fields.push("updated_at = datetime('now')");
  args.push(id);
  await db.execute({ sql: `UPDATE blog_posts SET ${fields.join(", ")} WHERE id = ?`, args });
}

export async function deletePost(id: number): Promise<void> {
  const db = getDb();
  await db.execute({ sql: "DELETE FROM blog_posts WHERE id = ?", args: [id] });
}

function rowToPost(row: Record<string, unknown>): BlogPost {
  return {
    id: Number(row.id),
    title: String(row.title),
    slug: String(row.slug),
    excerpt: String(row.excerpt ?? ""),
    content: String(row.content ?? ""),
    published: Number(row.published) === 1,
    created_at: String(row.created_at),
    updated_at: String(row.updated_at),
  };
}

// ─── Cases ────────────────────────────────────────────────────────────────────

export async function getAllCases(): Promise<Case[]> {
  const db = getDb();
  const res = await db.execute("SELECT * FROM cases ORDER BY sort_order ASC, id ASC");
  return res.rows.map(rowToCase);
}

export async function createCase(data: Omit<Case, "id">): Promise<number> {
  const db = getDb();
  const res = await db.execute({
    sql: `INSERT INTO cases (name, desc, tag, stats, href, featured, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)`,
    args: [data.name, data.desc, data.tag, JSON.stringify(data.stats), data.href, data.featured ? 1 : 0, data.sort_order],
  });
  return Number(res.lastInsertRowid);
}

export async function updateCase(id: number, data: Partial<Omit<Case, "id">>): Promise<void> {
  const db = getDb();
  const fields: string[] = [];
  const args: (string | number)[] = [];
  if (data.name !== undefined) { fields.push("name = ?"); args.push(data.name); }
  if (data.desc !== undefined) { fields.push("desc = ?"); args.push(data.desc); }
  if (data.tag !== undefined) { fields.push("tag = ?"); args.push(data.tag); }
  if (data.stats !== undefined) { fields.push("stats = ?"); args.push(JSON.stringify(data.stats)); }
  if (data.href !== undefined) { fields.push("href = ?"); args.push(data.href); }
  if (data.featured !== undefined) { fields.push("featured = ?"); args.push(data.featured ? 1 : 0); }
  if (data.sort_order !== undefined) { fields.push("sort_order = ?"); args.push(data.sort_order); }
  args.push(id);
  await db.execute({ sql: `UPDATE cases SET ${fields.join(", ")} WHERE id = ?`, args });
}

export async function deleteCase(id: number): Promise<void> {
  const db = getDb();
  await db.execute({ sql: "DELETE FROM cases WHERE id = ?", args: [id] });
}

function rowToCase(row: Record<string, unknown>): Case {
  let stats: string[] = [];
  try { stats = JSON.parse(String(row.stats ?? "[]")); } catch {}
  return {
    id: Number(row.id),
    name: String(row.name),
    desc: String(row.desc),
    tag: String(row.tag),
    stats,
    href: String(row.href ?? "/portfolio"),
    featured: Number(row.featured) === 1,
    sort_order: Number(row.sort_order ?? 0),
  };
}

// ─── Leads ────────────────────────────────────────────────────────────────────

export async function getAllLeads(): Promise<Lead[]> {
  const db = getDb();
  const res = await db.execute("SELECT * FROM leads ORDER BY created_at DESC");
  return res.rows.map(rowToLead);
}

export async function createLead(data: Omit<Lead, "id" | "created_at" | "read">): Promise<number> {
  const db = getDb();
  const res = await db.execute({
    sql: `INSERT INTO leads (name, contact, message) VALUES (?, ?, ?)`,
    args: [data.name, data.contact, data.message],
  });
  return Number(res.lastInsertRowid);
}

export async function markLeadRead(id: number): Promise<void> {
  const db = getDb();
  await db.execute({ sql: "UPDATE leads SET read = 1 WHERE id = ?", args: [id] });
}

export async function deleteLead(id: number): Promise<void> {
  const db = getDb();
  await db.execute({ sql: "DELETE FROM leads WHERE id = ?", args: [id] });
}

function rowToLead(row: Record<string, unknown>): Lead {
  return {
    id: Number(row.id),
    name: String(row.name),
    contact: String(row.contact),
    message: String(row.message),
    read: Number(row.read) === 1,
    created_at: String(row.created_at),
  };
}
