// app/api/products/route.ts
import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { products } from "@/db/schema";
import { eq, desc, and } from "drizzle-orm";

// Force Next.js to treat this as a dynamic route, skipping static prerendering

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured");
  const limit = Math.min(parseInt(searchParams.get("limit") ?? "50"), 100);

  // Note: If the build still fails, await getDb() internally needs to become async
  const db = await getDb();

  const conditions = [eq(products.isActive, true)];
  if (category) conditions.push(eq(products.category, category));
  if (featured === "true") conditions.push(eq(products.isFeatured, true));

  const result = await db
    .select()
    .from(products)
    .where(and(...conditions))
    .orderBy(desc(products.createdAt))
    .limit(limit)
    .all();

  return NextResponse.json(result);
}