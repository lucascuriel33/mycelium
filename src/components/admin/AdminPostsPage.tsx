"use client";

import { useState } from "react";
import type { Post } from "@/db/schema";

// ── Status Badge ───────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const isDraft = status === "draft";
  return (
    <span
      className={`neu-badge ${isDraft ? "text-amber-600" : "text-neu-accent-secondary"}`}
    >
      <span
        className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isDraft ? "bg-amber-400" : "bg-neu-accent-secondary"}`}
      />
      {isDraft ? "Draft" : "Published"}
    </span>
  );
}

// ── Data Table ─────────────────────────────────────────────
function PostsTable({
  posts,
  onEdit,
  onDelete,
}: {
  posts: Post[];
  onEdit: (post: Post) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="neu-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {["Title", "Status", "Date", "Actions"].map((h) => (
                <th
                  key={h}
                  className="text-left font-display text-xs font-bold uppercase tracking-wider
                             text-neu-muted px-6 py-4 first:pl-8 last:pr-8"
                >
                  {h}
                </th>
              ))}
            </tr>
            <tr>
              <td colSpan={4}>
                <div className="h-[2px] shadow-neu-inset rounded-full mx-4" />
              </td>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr
                key={post.id}
                className="group transition-colors duration-200 hover:bg-[#d8dde4]/40"
              >
                <td className="px-6 py-4 first:pl-8">
                  <div>
                    <p className="font-display font-bold text-sm text-neu-fg leading-snug line-clamp-1">
                      {post.title}
                    </p>
                    <p className="font-body text-xs text-neu-muted mt-0.5 line-clamp-1">
                      /blog/{post.slug}
                    </p>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <StatusBadge status={post.status} />
                </td>
                <td className="px-6 py-4 font-body text-sm text-neu-muted whitespace-nowrap">
                  {post.publishedAt
                    ? new Date(post.publishedAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    : "—"}
                </td>
                <td className="px-6 py-4 last:pr-8">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(post)}
                      className="w-8 h-8 rounded-full shadow-neu-ext-sm flex items-center justify-center
                                 text-neu-muted hover:text-neu-accent hover:shadow-neu-ext hover:-translate-y-[1px]
                                 active:shadow-neu-inset transition-all duration-neu ease-neu"
                      aria-label="Edit post"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button
                      onClick={() => onDelete(post.id)}
                      className="w-8 h-8 rounded-full shadow-neu-ext-sm flex items-center justify-center
                                 text-neu-muted hover:text-red-500 hover:shadow-neu-ext hover:-translate-y-[1px]
                                 active:shadow-neu-inset transition-all duration-neu ease-neu"
                      aria-label="Delete post"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {posts.length === 0 && (
        <div className="p-12 text-center">
          <p className="font-body text-sm text-neu-muted">No posts yet. Create your first one!</p>
        </div>
      )}
    </div>
  );
}

// ── Post Editor Modal ──────────────────────────────────────
function PostEditor({
  post,
  onSave,
  onCancel,
}: {
  post: Partial<Post> | null;
  onSave: (data: Partial<Post>) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    title: post?.title ?? "",
    slug: post?.slug ?? "",
    excerpt: post?.excerpt ?? "",
    content: post?.content ?? "",
    coverImageUrl: post?.coverImageUrl ?? "",
    status: post?.status ?? "draft",
  });

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  // Auto-slug from title
  function autoSlug() {
    if (!form.slug || form.slug === slugify(post?.title ?? "")) {
      setForm((f) => ({ ...f, slug: slugify(f.title) }));
    }
  }

  function slugify(s: string) {
    return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 pb-12 overflow-y-auto">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-neu-fg/20 backdrop-blur-sm" onClick={onCancel} />

      <div className="relative w-full max-w-3xl mx-4 neu-card p-6 sm:p-8 animate-fade-in-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-extrabold text-xl tracking-tight text-neu-fg">
            {post?.id ? "Edit Post" : "New Post"}
          </h2>
          <button onClick={onCancel} className="neu-icon w-9 h-9" aria-label="Close">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({ ...post, ...form });
          }}
          className="flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">Title</label>
              <input value={form.title} onChange={update("title")} onBlur={autoSlug}
                placeholder="Post title" required className="neu-input" />
            </div>
            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">Slug</label>
              <input value={form.slug} onChange={update("slug")}
                placeholder="post-url-slug" required className="neu-input" />
            </div>
          </div>

          <div>
            <label className="block font-body text-sm font-medium text-neu-fg mb-2">Cover Image URL</label>
            <input value={form.coverImageUrl} onChange={update("coverImageUrl")}
              placeholder="https://r2.example.com/image.jpg" className="neu-input" />
          </div>

          <div>
            <label className="block font-body text-sm font-medium text-neu-fg mb-2">Excerpt</label>
            <textarea value={form.excerpt} onChange={update("excerpt")} rows={2}
              placeholder="Brief summary..." className="neu-input resize-none" />
          </div>

          <div>
            <label className="block font-body text-sm font-medium text-neu-fg mb-2">Content (HTML)</label>
            <textarea value={form.content} onChange={update("content")} rows={10}
              placeholder="<p>Write your article...</p>" required
              className="neu-input resize-y font-mono text-sm" />
          </div>

          <div className="flex items-center gap-4">
            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">Status</label>
              <div className="relative">
                <select value={form.status} onChange={update("status")}
                  className="neu-input appearance-none pr-10 cursor-pointer">
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
                <svg className="w-4 h-4 absolute right-4 top-1/2 -translate-y-1/2 text-neu-muted pointer-events-none"
                  fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <button type="button" onClick={onCancel} className="neu-btn text-sm">
              Cancel
            </button>
            <button type="submit" className="neu-btn-accent text-sm">
              {post?.id ? "Update Post" : "Create Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Delete Confirmation ────────────────────────────────────
function DeleteConfirm({
  onConfirm,
  onCancel,
}: {
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-neu-fg/20 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative neu-card p-8 max-w-sm mx-4 text-center animate-fade-in-up">
        <div className="w-14 h-14 rounded-full shadow-neu-inset-deep mx-auto mb-4 flex items-center justify-center">
          <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
          </svg>
        </div>
        <h3 className="font-display font-bold text-lg text-neu-fg mb-2">Delete Post?</h3>
        <p className="font-body text-sm text-neu-muted mb-6">This action cannot be undone.</p>
        <div className="flex justify-center gap-3">
          <button onClick={onCancel} className="neu-btn text-sm">Cancel</button>
          <button onClick={onConfirm}
            className="neu-btn text-sm bg-red-500 text-white hover:bg-red-600">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Admin Posts Page ────────────────────────────────────────
export default function AdminPostsPage({ initialPosts = [] }: { initialPosts?: Post[] }) {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [editing, setEditing] = useState<Partial<Post> | null | "new">(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  function handleSave(data: Partial<Post>) {
    // TODO: call API, then refresh
    console.log("Save post:", data);
    setEditing(null);
  }

  function handleDelete() {
    if (!deleting) return;
    // TODO: call API
    setPosts((p) => p.filter((x) => x.id !== deleting));
    setDeleting(null);
  }

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-neu-fg">
            Blog Posts
          </h1>
          <p className="font-body text-sm text-neu-muted mt-1">
            Manage your articles and drafts.
          </p>
        </div>
        <button onClick={() => setEditing("new")} className="neu-btn-accent text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" d="M12 4v16m8-8H4" />
          </svg>
          New Post
        </button>
      </div>

      <PostsTable
        posts={posts}
        onEdit={(p) => setEditing(p)}
        onDelete={(id) => setDeleting(id)}
      />

      {/* Editor modal */}
      {editing !== null && (
        <PostEditor
          post={editing === "new" ? null : editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {/* Delete modal */}
      {deleting && (
        <DeleteConfirm
          onConfirm={handleDelete}
          onCancel={() => setDeleting(null)}
        />
      )}
    </div>
  );
}
