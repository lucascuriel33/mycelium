export const dynamic = "force-dynamic";
import { getDb } from "@/lib/db";
import { heroSlides } from "@/db/schema";
import { asc } from "drizzle-orm";
import AdminSlidesPage from "@/components/admin/AdminSlidesPage";


export default async function AdminSlidesRoute() {
  const db = await getDb();
  const allSlides = await db
    .select()
    .from(heroSlides)
    .orderBy(asc(heroSlides.sortOrder))
    .all();

  return <AdminSlidesPage initialSlides={allSlides} />;
}
