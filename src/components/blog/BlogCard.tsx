"use client";
import Image from "next/image";
import Link from "next/link";

export interface BlogCardData { id: string; title: string; slug: string; excerpt: string; coverImageUrl?: string | null; publishedAt?: string | null; author: { name: string; image?: string | null }; }

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("es-UY", { month: "short", day: "numeric", year: "numeric" });
}
function readingTime(text: string) { return `${Math.max(1, Math.round(text.split(/\s+/).length / 200))} min de lectura`; }

export default function BlogCard({ post }: { post: BlogCardData }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group neu-card flex flex-col overflow-hidden transition-all duration-neu ease-neu hover:shadow-neu-ext-hover hover:-translate-y-1">
      <div className="relative aspect-[16/9] m-4 mb-0 rounded-[24px] overflow-hidden shadow-neu-inset-deep">
        {post.coverImageUrl ? (
          <Image src={post.coverImageUrl} alt={post.title} fill className="object-cover transition-transform duration-500 ease-neu group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-neu-bg"><svg className="w-10 h-10 text-neu-muted/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg></div>
        )}
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neu-bg/80 backdrop-blur-sm text-[11px] font-body font-medium text-neu-muted shadow-[3px_3px_6px_rgba(163,177,198,0.4)]">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            {readingTime(post.excerpt)}
          </span>
        </div>
      </div>
      <div className="flex flex-col flex-1 p-5 pt-4 gap-3">
        {post.publishedAt && <span className="text-[11px] font-body font-medium text-neu-accent uppercase tracking-[0.15em]">{formatDate(post.publishedAt)}</span>}
        <h3 className="font-display font-bold text-lg text-neu-fg leading-snug line-clamp-2 group-hover:text-neu-accent transition-colors duration-300">{post.title}</h3>
        <p className="font-body text-sm text-neu-muted leading-relaxed line-clamp-3 flex-1">{post.excerpt}</p>
        <div className="flex items-center justify-between pt-2 mt-auto">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full shadow-neu-inset overflow-hidden flex-shrink-0">
              {post.author.image ? <Image src={post.author.image} alt={post.author.name} width={32} height={32} className="object-cover w-full h-full" /> : <div className="w-full h-full flex items-center justify-center bg-neu-bg"><span className="font-display font-bold text-xs text-neu-accent">{post.author.name.charAt(0)}</span></div>}
            </div>
            <span className="font-body text-xs font-medium text-neu-muted">{post.author.name}</span>
          </div>
          <div className="w-8 h-8 rounded-full shadow-neu-ext-sm flex items-center justify-center group-hover:shadow-neu-inset group-hover:text-neu-accent transition-all duration-neu ease-neu text-neu-muted">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </div>
        </div>
      </div>
    </Link>
  );
}
