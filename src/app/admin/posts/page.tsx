export const dynamic = "force-dynamic";
import { getDb } from "@/lib/db";
import { posts } from "@/db/schema";
import { desc } from "drizzle-orm";
import AdminPostsPage from "@/components/admin/AdminPostsPage";


export default async function AdminPostsRoute() {
  const db = await getDb();
  const allPosts = await db
    .select()
    .from(posts)
    .orderBy(desc(posts.createdAt))
    .all();

  return <AdminPostsPage initialPosts={allPosts} />;
}
