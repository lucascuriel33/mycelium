export const dynamic = "force-dynamic";
import { getDb } from "@/lib/db";
import { products } from "@/db/schema";
import { desc } from "drizzle-orm";
import AdminProductsPage from "@/components/admin/AdminProductsPage";


export default async function AdminProductsRoute() {
  const db = await getDb();
  const all = await db.select().from(products).orderBy(desc(products.createdAt)).all();
  return <AdminProductsPage initialProducts={all} />;
}
