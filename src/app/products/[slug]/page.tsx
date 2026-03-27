import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { products } from "@/db/schema";
import { eq } from "drizzle-orm";
import ProductDetail from "@/components/products/ProductDetail";
import type { Metadata } from "next";

interface Props { params: Promise<{ slug: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const db = await getDb();
  const product = await db.select({ name: products.name, description: products.description }).from(products).where(eq(products.slug, slug)).get();
  if (!product) return { title: "Producto No Encontrado" };
  return { title: product.name, description: product.description?.slice(0, 160) };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const db = await getDb();
  const product = await db.select().from(products).where(eq(products.slug, slug)).get();
  if (!product) notFound();
  return <ProductDetail product={product} />;
}
