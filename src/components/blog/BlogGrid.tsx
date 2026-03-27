"use client";
import BlogCard from "@/components/blog/BlogCard";
import { SectionHeader } from "@/components/products/ProductGrid";
import type { BlogCardData } from "@/components/blog/BlogCard";

export default function BlogGrid({ posts, title = "Del Diario", subtitle = "Ideas sobre micología", showViewAll = true }: { posts: BlogCardData[]; title?: string; subtitle?: string; showViewAll?: boolean }) {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeader title={title} subtitle={subtitle} href={showViewAll ? "/blog" : undefined} linkLabel="Todos los Artículos" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
        {posts.map((post) => <BlogCard key={post.id} post={post} />)}
      </div>
      {posts.length === 0 && <div className="neu-well-deep rounded-container p-12 text-center"><p className="font-body text-neu-muted">Aún no hay artículos publicados.</p></div>}
    </section>
  );
}
