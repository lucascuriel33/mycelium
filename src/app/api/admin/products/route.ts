import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { products } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { requireAdmin } from "@/lib/session";


export async function GET() {
  await requireAdmin();
  const db = await getDb();
  const result = await db.select().from(products).orderBy(desc(products.createdAt)).all();
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  const db = await getDb();
  const id = crypto.randomUUID();

  await db.insert(products).values({
    id, name: body.name, slug: body.slug, description: body.description ?? "",
    price: body.price, compareAtPrice: body.compareAtPrice ?? null,
    currency: body.currency ?? "USD", imageUrl: body.imageUrl ?? null,
    gallery: body.gallery ?? null, category: body.category ?? null,
    stock: body.stock ?? 0, isFeatured: body.isFeatured ?? false, isActive: body.isActive ?? true,
  });

  return NextResponse.json({ success: true, id }, { status: 201 });
}

export async function PUT(req: NextRequest) {
  await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  if (!body.id) return NextResponse.json({ error: "id required" }, { status: 400 });

  const db = await getDb();
  await db.update(products).set({
    name: body.name, slug: body.slug, description: body.description,
    price: body.price, compareAtPrice: body.compareAtPrice, currency: body.currency,
    imageUrl: body.imageUrl, gallery: body.gallery, category: body.category,
    stock: body.stock, isFeatured: body.isFeatured, isActive: body.isActive,
    updatedAt: new Date().toISOString(),
  }).where(eq(products.id, body.id));

  return NextResponse.json({ success: true });
}

export async function DELETE(req: NextRequest) {
  await requireAdmin();
  const body = (await req.json()) as Record<string, any>;
  if (!body.id) return NextResponse.json({ error: "id required" }, { status: 400 });
  const db = await getDb();
  await db.delete(products).where(eq(products.id, body.id));
  return NextResponse.json({ success: true });
}
