import { getDb } from "@/lib/db";
import { products } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import ProductGrid from "@/components/products/ProductGrid";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Productos" };

export default async function ProductsPage() {
  const db = await getDb();
  const allProducts = await db.select().from(products).where(eq(products.isActive, true)).orderBy(desc(products.createdAt)).all();
  return <ProductGrid products={allProducts} title="Todos los Productos" subtitle="Explorá nuestra colección" showViewAll={false} />;
}
