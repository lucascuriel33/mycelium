"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Post, Comment, User } from "@/db/schema";

// ── Types ──────────────────────────────────────────────────
interface PostWithAuthor extends Post {
  author: Pick<User, "id" | "name" | "image">;
}

interface CommentWithAuthor extends Comment {
  author: Pick<User, "id" | "name" | "image">;
}

interface BlogPostPageProps {
  post: PostWithAuthor;
  comments: CommentWithAuthor[];
  currentUser?: Pick<User, "id" | "name" | "image"> | null;
}

// ── Helpers ────────────────────────────────────────────────
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return formatDate(iso);
}

// ── Avatar ─────────────────────────────────────────────────
function Avatar({
  name,
  image,
  size = 40,
}: {
  name: string;
  image?: string | null;
  size?: number;
}) {
  return (
    <div
      className="rounded-full shadow-neu-inset overflow-hidden flex-shrink-0 flex items-center justify-center bg-neu-bg"
      style={{ width: size, height: size }}
    >
      {image ? (
        <Image src={image} alt={name} width={size} height={size} className="object-cover w-full h-full" />
      ) : (
        <span className="font-display font-bold text-neu-accent" style={{ fontSize: size * 0.35 }}>
          {name.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}

// ── Single Comment ─────────────────────────────────────────
function CommentItem({ comment }: { comment: CommentWithAuthor }) {
  return (
    <div className="flex gap-3 sm:gap-4">
      <Avatar name={comment.author.name} image={comment.author.image} size={36} />
      <div className="flex-1">
        <div className="neu-well rounded-[20px] p-4">
          <div className="flex items-center gap-2 mb-1.5">
            <span className="font-display font-bold text-sm text-neu-fg">
              {comment.author.name}
            </span>
            <span className="font-body text-xs text-neu-muted">
              {timeAgo(comment.createdAt)}
            </span>
          </div>
          <p className="font-body text-sm text-neu-fg leading-relaxed whitespace-pre-line">
            {comment.body}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Comment Form ───────────────────────────────────────────
function CommentForm({
  postId,
  user,
}: {
  postId: string;
  user: Pick<User, "id" | "name" | "image">;
}) {
  const [body, setBody] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!body.trim()) return;
    setLoading(true);
    try {
      // TODO: POST /api/comments
      console.log("New comment:", { postId, body });
      setBody("");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 sm:gap-4">
      <Avatar name={user.name} image={user.image} size={36} />
      <div className="flex-1 flex flex-col gap-3">
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Share your thoughts..."
          rows={3}
          className="neu-input resize-none rounded-[20px]"
          required
        />
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={loading || !body.trim()}
            className="neu-btn-accent text-sm px-5 py-2.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Posting..." : "Post Comment"}
          </button>
        </div>
      </div>
    </form>
  );
}

// ── Blog Post Page ─────────────────────────────────────────
export default function BlogPostPage({
  post,
  comments,
  currentUser,
}: BlogPostPageProps) {
  return (
    <main className="min-h-screen bg-neu-bg">
      {/* Breadcrumb */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-6 pb-2">
        <nav className="flex items-center gap-2 font-body text-sm text-neu-muted">
          <Link href="/" className="hover:text-neu-accent transition-colors">Home</Link>
          <span>/</span>
          <Link href="/blog" className="hover:text-neu-accent transition-colors">Blog</Link>
          <span>/</span>
          <span className="text-neu-fg font-medium truncate max-w-[250px]">{post.title}</span>
        </nav>
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 py-6">
        {/* ── Header Card ── */}
        <div className="neu-card overflow-hidden mb-8">
          {/* Cover image */}
          {post.coverImageUrl && (
            <div className="relative aspect-[2.2/1] m-4 mb-0 rounded-[24px] overflow-hidden shadow-neu-inset-deep">
              <Image
                src={post.coverImageUrl}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(max-width: 896px) 100vw, 896px"
                priority
              />
            </div>
          )}

          <div className="p-6 sm:p-8">
            {/* Meta */}
            {post.publishedAt && (
              <span className="text-xs font-body font-medium text-neu-accent uppercase tracking-[0.15em]">
                {formatDate(post.publishedAt)}
              </span>
            )}

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-neu-fg leading-tight mt-3">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="font-body text-base text-neu-muted leading-relaxed mt-3">
                {post.excerpt}
              </p>
            )}

            {/* Author bar */}
            <div className="flex items-center gap-3 mt-6 pt-5">
              <div className="flex-1 h-[2px] rounded-full shadow-neu-inset -mt-5 mb-0" />
            </div>
            <div className="flex items-center gap-3">
              <Avatar name={post.author.name} image={post.author.image} />
              <div>
                <span className="font-display font-bold text-sm text-neu-fg block">
                  {post.author.name}
                </span>
                <span className="font-body text-xs text-neu-muted">Author</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Article Body ── */}
        <div className="neu-card p-6 sm:p-8 mb-8">
          <div
            className="
              font-body text-neu-fg leading-[1.8] text-[15px]
              prose-headings:font-display prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:text-neu-fg
              prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4
              prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
              prose-p:mb-5
              prose-a:text-neu-accent prose-a:no-underline hover:prose-a:underline
              prose-strong:font-bold prose-strong:text-neu-fg
              prose-blockquote:border-l-4 prose-blockquote:border-neu-accent/30 prose-blockquote:pl-5 prose-blockquote:italic prose-blockquote:text-neu-muted
              prose-code:bg-neu-bg prose-code:shadow-neu-inset prose-code:rounded-inner prose-code:px-2 prose-code:py-0.5 prose-code:text-sm prose-code:font-mono
              prose-img:rounded-[20px] prose-img:shadow-neu-inset-deep
              prose-ul:list-disc prose-ul:pl-6 prose-ol:list-decimal prose-ol:pl-6
              prose-li:mb-2
            "
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>

        {/* ── Comments Section ── */}
        <div className="neu-card p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="font-display font-extrabold text-xl tracking-tight text-neu-fg">
              Comments
            </h2>
            <span className="neu-badge">{comments.length}</span>
          </div>

          {/* Comment form */}
          {currentUser ? (
            <div className="mb-8">
              <CommentForm postId={post.id} user={currentUser} />
            </div>
          ) : (
            <div className="neu-well rounded-[20px] p-5 mb-8 text-center">
              <p className="font-body text-sm text-neu-muted">
                <Link href="/login" className="text-neu-accent font-medium hover:text-neu-accent-light transition-colors">
                  Sign in
                </Link>{" "}
                to join the conversation.
              </p>
            </div>
          )}

          {/* Comment list */}
          {comments.length > 0 ? (
            <div className="flex flex-col gap-4">
              {comments.map((comment) => (
                <CommentItem key={comment.id} comment={comment} />
              ))}
            </div>
          ) : (
            <div className="neu-well-deep rounded-[20px] p-8 text-center">
              <p className="font-body text-sm text-neu-muted">
                No comments yet. Be the first to share your thoughts!
              </p>
            </div>
          )}
        </div>
      </article>
    </main>
  );
}
