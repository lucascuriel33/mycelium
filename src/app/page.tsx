import { getDb } from "@/lib/db";
import { heroSlides, products, posts, users } from "@/db/schema";
import { eq, desc, asc, and } from "drizzle-orm";
import HeroSlider from "@/components/home/HeroSlider";
import ProductGrid from "@/components/products/ProductGrid";
import BlogGrid from "@/components/blog/BlogGrid";

export default async function HomePage() {
  const db = await getDb();
  const slides = await db.select().from(heroSlides).where(eq(heroSlides.isActive, true)).orderBy(asc(heroSlides.sortOrder)).all();
  const featuredProducts = await db.select().from(products).where(and(eq(products.isActive, true), eq(products.isFeatured, true))).orderBy(desc(products.createdAt)).limit(8).all();
  const latestPosts = await db.select({ id: posts.id, title: posts.title, slug: posts.slug, excerpt: posts.excerpt, coverImageUrl: posts.coverImageUrl, publishedAt: posts.publishedAt, authorName: users.name, authorImage: users.image }).from(posts).leftJoin(users, eq(posts.authorId, users.id)).where(eq(posts.status, "published")).orderBy(desc(posts.publishedAt)).limit(3).all();
  const blogPosts = latestPosts.map((p) => ({ id: p.id, title: p.title, slug: p.slug, excerpt: p.excerpt, coverImageUrl: p.coverImageUrl, publishedAt: p.publishedAt, author: { name: p.authorName ?? "Desconocido", image: p.authorImage } }));

  return (
    <>
      <HeroSlider slides={slides} />
      <ProductGrid products={featuredProducts} title="Productos Destacados" subtitle="Selección para cultivadores" showFilters={false} />
      <BlogGrid posts={blogPosts} />
    </>
  );
}
