import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { posts } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "@/lib/session";


export async function GET() {
  await requireAdmin();
  const db = await getDb();
  const result = await db.select().from(posts).orderBy(desc(posts.createdAt)).all();
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const { user } = await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  const db = await getDb();
  const id = crypto.randomUUID();
  const now = new Date().toISOString();

  await db.insert(posts).values({
    id,
    title: body.title,
    slug: body.slug,
    excerpt: body.excerpt ?? "",
    content: body.content,
    coverImageUrl: body.coverImageUrl ?? null,
    authorId: user.id,
    status: body.status ?? "draft",
    publishedAt: body.status === "published" ? now : null,
  });

  return NextResponse.json({ success: true, id }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  if (!body.id) return NextResponse.json({ error: "Post id required." }, { status: 400 });

  const db = await getDb();
  const now = new Date().toISOString();

  await db.update(posts).set({
    title: body.title,
    slug: body.slug,
    excerpt: body.excerpt,
    content: body.content,
    coverImageUrl: body.coverImageUrl,
    status: body.status,
    publishedAt: body.status === "published" ? (body.publishedAt ?? now) : null,
    updatedAt: now,
  }).where(eq(posts.id, body.id));

  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  if (!body.id) return NextResponse.json({ error: "Post id required." }, { status: 400 });
  const db = await getDb();
  await db.delete(posts).where(eq(posts.id, body.id));
  return NextResponse.json({ success: true });
}
