import { getDb } from "@/lib/db";
import { posts, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import BlogGrid from "@/components/blog/BlogGrid";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog" };

export default async function BlogPage() {
  const db = await getDb();
  const allPosts = await db.select({ id: posts.id, title: posts.title, slug: posts.slug, excerpt: posts.excerpt, coverImageUrl: posts.coverImageUrl, publishedAt: posts.publishedAt, authorName: users.name, authorImage: users.image }).from(posts).leftJoin(users, eq(posts.authorId, users.id)).where(eq(posts.status, "published")).orderBy(desc(posts.publishedAt)).all();
  const blogPosts = allPosts.map((p) => ({ id: p.id, title: p.title, slug: p.slug, excerpt: p.excerpt, coverImageUrl: p.coverImageUrl, publishedAt: p.publishedAt, author: { name: p.authorName ?? "Desconocido", image: p.authorImage } }));
  return <BlogGrid posts={blogPosts} title="Todos los Artículos" subtitle="Ideas sobre micología" showViewAll={false} />;
}
