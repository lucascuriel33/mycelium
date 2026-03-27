import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { heroSlides } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { requireAdmin } from "@/lib/session";


export async function GET() {
  await requireAdmin();
  const db = await getDb();
  const result = await db.select().from(heroSlides).orderBy(asc(heroSlides.sortOrder)).all();
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  const db = await getDb();
  const id = crypto.randomUUID();

  const last = await db.select({ sortOrder: heroSlides.sortOrder }).from(heroSlides).orderBy(asc(heroSlides.sortOrder)).all();
  const nextOrder = last.length ? Math.max(...last.map((s) => s.sortOrder)) + 1 : 0;

  await db.insert(heroSlides).values({
    id, imageUrl: body.imageUrl, heading: body.heading ?? "",
    subheading: body.subheading ?? "", ctaText: body.ctaText ?? null,
    ctaLink: body.ctaLink ?? null, sortOrder: nextOrder, isActive: body.isActive ?? true,
  });

  return NextResponse.json({ success: true, id }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  if (!body.id) return NextResponse.json({ error: "Slide id required." }, { status: 400 });

  const db = await getDb();
  await db.update(heroSlides).set({
    imageUrl: body.imageUrl, heading: body.heading, subheading: body.subheading,
    ctaText: body.ctaText, ctaLink: body.ctaLink, sortOrder: body.sortOrder,
    isActive: body.isActive, updatedAt: new Date().toISOString(),
  }).where(eq(heroSlides.id, body.id));

  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  if (!body.id) return NextResponse.json({ error: "Slide id required." }, { status: 400 });
  const db = await getDb();
  await db.delete(heroSlides).where(eq(heroSlides.id, body.id));
  return NextResponse.json({ success: true });
}
