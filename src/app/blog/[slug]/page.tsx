import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { posts, users, comments } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { validateRequest } from "@/lib/session";
import BlogPostPage from "@/components/blog/BlogPostPage";
import type { Metadata } from "next";

interface Props { params: Promise<{ slug: string }>; }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const db = await getDb();
  const post = await db.select({ title: posts.title, excerpt: posts.excerpt }).from(posts).where(eq(posts.slug, slug)).get();
  if (!post) return { title: "Artículo No Encontrado" };
  return { title: post.title, description: post.excerpt?.slice(0, 160) };
}

export default async function BlogDetailPage({ params }: Props) {
  const { slug } = await params;
  const db = await getDb();
  const postRow = await db.select({ id: posts.id, title: posts.title, slug: posts.slug, excerpt: posts.excerpt, content: posts.content, coverImageUrl: posts.coverImageUrl, status: posts.status, publishedAt: posts.publishedAt, createdAt: posts.createdAt, updatedAt: posts.updatedAt, authorId: posts.authorId, authorName: users.name, authorImage: users.image }).from(posts).leftJoin(users, eq(posts.authorId, users.id)).where(eq(posts.slug, slug)).get();
  if (!postRow || postRow.status !== "published") notFound();

  const post = { ...postRow, status: postRow.status as "draft" | "published", author: { id: postRow.authorId, name: postRow.authorName ?? "Desconocido", image: postRow.authorImage } };
  const commentRows = await db.select({ id: comments.id, body: comments.body, createdAt: comments.createdAt, postId: comments.postId, authorId: comments.authorId, authorName: users.name, authorImage: users.image }).from(comments).leftJoin(users, eq(comments.authorId, users.id)).where(eq(comments.postId, postRow.id)).orderBy(desc(comments.createdAt)).all();
  const postComments = commentRows.map((c) => ({ ...c, author: { id: c.authorId, name: c.authorName ?? "Desconocido", image: c.authorImage } }));

  let currentUser = null;
  try {
    const session = await validateRequest();
    if (session) currentUser = { id: session.user.id, name: session.user.name, image: session.user.image ?? null };
  } catch {}

  return <BlogPostPage post={post} comments={postComments} currentUser={currentUser} />;
}
