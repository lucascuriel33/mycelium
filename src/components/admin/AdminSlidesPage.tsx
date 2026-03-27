"use client";

import { useState } from "react";
import Image from "next/image";
import type { HeroSlide } from "@/db/schema";

// ── Slide Row ──────────────────────────────────────────────
function SlideRow({
  slide,
  onEdit,
  onDelete,
  onToggle,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
}: {
  slide: HeroSlide;
  onEdit: () => void;
  onDelete: () => void;
  onToggle: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
}) {
  return (
    <div className="neu-card p-4 flex items-center gap-4 transition-all duration-neu ease-neu hover:shadow-neu-ext-hover">
      {/* Sort controls */}
      <div className="flex flex-col gap-1">
        <button
          onClick={onMoveUp}
          disabled={isFirst}
          className="w-7 h-7 rounded-full shadow-neu-ext-sm flex items-center justify-center
                     text-neu-muted hover:text-neu-fg hover:-translate-y-[1px]
                     disabled:opacity-30 disabled:cursor-not-allowed
                     active:shadow-neu-inset transition-all duration-neu ease-neu"
          aria-label="Move up"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
          </svg>
        </button>
        <button
          onClick={onMoveDown}
          disabled={isLast}
          className="w-7 h-7 rounded-full shadow-neu-ext-sm flex items-center justify-center
                     text-neu-muted hover:text-neu-fg hover:translate-y-[1px]
                     disabled:opacity-30 disabled:cursor-not-allowed
                     active:shadow-neu-inset transition-all duration-neu ease-neu"
          aria-label="Move down"
        >
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>

      {/* Preview thumbnail */}
      <div className="relative w-28 h-16 rounded-inner overflow-hidden shadow-neu-inset-deep flex-shrink-0">
        <Image src={slide.imageUrl} alt={slide.heading} fill className="object-cover" sizes="112px" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="font-display font-bold text-sm text-neu-fg truncate">
          {slide.heading || "(No heading)"}
        </p>
        <p className="font-body text-xs text-neu-muted truncate mt-0.5">
          {slide.subheading || "—"}
        </p>
      </div>

      {/* CTA preview */}
      {slide.ctaText && (
        <span className="neu-badge hidden sm:inline-flex text-neu-accent">
          {slide.ctaText}
        </span>
      )}

      {/* Active toggle */}
      <button
        onClick={onToggle}
        className={`relative w-11 h-6 rounded-full transition-all duration-300 ease-neu
                    ${slide.isActive ? "shadow-neu-inset bg-neu-accent/20" : "shadow-neu-inset"}`}
        aria-label={slide.isActive ? "Deactivate slide" : "Activate slide"}
      >
        <span
          className={`absolute top-0.5 w-5 h-5 rounded-full shadow-neu-ext-sm transition-all duration-300
                      ${slide.isActive ? "left-[22px] bg-neu-accent" : "left-0.5 bg-neu-muted"}`}
        />
      </button>

      {/* Actions */}
      <div className="flex items-center gap-1.5">
        <button
          onClick={onEdit}
          className="w-8 h-8 rounded-full shadow-neu-ext-sm flex items-center justify-center
                     text-neu-muted hover:text-neu-accent hover:shadow-neu-ext hover:-translate-y-[1px]
                     active:shadow-neu-inset transition-all duration-neu ease-neu"
          aria-label="Edit slide"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        </button>
        <button
          onClick={onDelete}
          className="w-8 h-8 rounded-full shadow-neu-ext-sm flex items-center justify-center
                     text-neu-muted hover:text-red-500 hover:shadow-neu-ext hover:-translate-y-[1px]
                     active:shadow-neu-inset transition-all duration-neu ease-neu"
          aria-label="Delete slide"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </button>
      </div>
    </div>
  );
}

// ── Slide Editor Modal ─────────────────────────────────────
function SlideEditor({
  slide,
  onSave,
  onCancel,
}: {
  slide: Partial<HeroSlide> | null;
  onSave: (data: Partial<HeroSlide>) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    imageUrl: slide?.imageUrl ?? "",
    heading: slide?.heading ?? "",
    subheading: slide?.subheading ?? "",
    ctaText: slide?.ctaText ?? "",
    ctaLink: slide?.ctaLink ?? "",
    isActive: slide?.isActive ?? true,
  });

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-neu-fg/20 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative w-full max-w-xl mx-4 neu-card p-6 sm:p-8 animate-fade-in-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-extrabold text-xl tracking-tight text-neu-fg">
            {slide?.id ? "Edit Slide" : "New Slide"}
          </h2>
          <button onClick={onCancel} className="neu-icon w-9 h-9" aria-label="Close">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Image preview */}
        {form.imageUrl && (
          <div className="relative aspect-[2.4/1] rounded-inner overflow-hidden shadow-neu-inset-deep mb-5">
            <img src={form.imageUrl} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#3D4852]/60 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-4">
              <p className="font-display font-extrabold text-lg text-white drop-shadow-lg">
                {form.heading || "Heading preview"}
              </p>
              <p className="font-body text-xs text-white/80">{form.subheading}</p>
            </div>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave({ ...slide, ...form });
          }}
          className="flex flex-col gap-4"
        >
          <div>
            <label className="block font-body text-sm font-medium text-neu-fg mb-2">
              Image URL
              <span className="text-neu-muted font-normal"> (R2 or external)</span>
            </label>
            <input value={form.imageUrl} onChange={update("imageUrl")}
              placeholder="https://..." required className="neu-input" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">Heading</label>
              <input value={form.heading} onChange={update("heading")}
                placeholder="Slide heading" className="neu-input" />
            </div>
            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">Subheading</label>
              <input value={form.subheading} onChange={update("subheading")}
                placeholder="Tagline" className="neu-input" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">CTA Text</label>
              <input value={form.ctaText} onChange={update("ctaText")}
                placeholder="Shop Now" className="neu-input" />
            </div>
            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">CTA Link</label>
              <input value={form.ctaLink} onChange={update("ctaLink")}
                placeholder="/products" className="neu-input" />
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-2">
            <button type="button" onClick={onCancel} className="neu-btn text-sm">Cancel</button>
            <button type="submit" className="neu-btn-accent text-sm">
              {slide?.id ? "Update Slide" : "Add Slide"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Admin Slides Page ──────────────────────────────────────
export default function AdminSlidesPage({
  initialSlides = [],
}: {
  initialSlides?: HeroSlide[];
}) {
  const [slides, setSlides] = useState<HeroSlide[]>(
    [...initialSlides].sort((a, b) => a.sortOrder - b.sortOrder)
  );
  const [editing, setEditing] = useState<Partial<HeroSlide> | null | "new">(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  function handleSave(data: Partial<HeroSlide>) {
    // TODO: call API
    console.log("Save slide:", data);
    setEditing(null);
  }

  function handleDelete() {
    if (!deleting) return;
    setSlides((s) => s.filter((x) => x.id !== deleting));
    setDeleting(null);
  }

  function handleToggle(id: string) {
    setSlides((s) =>
      s.map((x) => (x.id === id ? { ...x, isActive: !x.isActive } : x))
    );
  }

  function handleMove(index: number, dir: -1 | 1) {
    setSlides((prev) => {
      const next = [...prev];
      const target = index + dir;
      if (target < 0 || target >= next.length) return prev;
      [next[index], next[target]] = [next[target], next[index]];
      return next.map((s, i) => ({ ...s, sortOrder: i }));
    });
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-neu-fg">
            Hero Slides
          </h1>
          <p className="font-body text-sm text-neu-muted mt-1">
            Manage the homepage slider. Drag to reorder.
          </p>
        </div>
        <button onClick={() => setEditing("new")} className="neu-btn-accent text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" d="M12 4v16m8-8H4" />
          </svg>
          New Slide
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {slides.map((slide, i) => (
          <SlideRow
            key={slide.id}
            slide={slide}
            isFirst={i === 0}
            isLast={i === slides.length - 1}
            onEdit={() => setEditing(slide)}
            onDelete={() => setDeleting(slide.id)}
            onToggle={() => handleToggle(slide.id)}
            onMoveUp={() => handleMove(i, -1)}
            onMoveDown={() => handleMove(i, 1)}
          />
        ))}

        {slides.length === 0 && (
          <div className="neu-card p-12 text-center">
            <p className="font-body text-sm text-neu-muted">
              No slides yet. Add your first hero slide!
            </p>
          </div>
        )}
      </div>

      {/* Editor modal */}
      {editing !== null && (
        <SlideEditor
          slide={editing === "new" ? null : editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {/* Delete confirm */}
      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-neu-fg/20 backdrop-blur-sm" onClick={() => setDeleting(null)} />
          <div className="relative neu-card p-8 max-w-sm mx-4 text-center animate-fade-in-up">
            <div className="w-14 h-14 rounded-full shadow-neu-inset-deep mx-auto mb-4 flex items-center justify-center">
              <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-lg text-neu-fg mb-2">Delete Slide?</h3>
            <p className="font-body text-sm text-neu-muted mb-6">This action cannot be undone.</p>
            <div className="flex justify-center gap-3">
              <button onClick={() => setDeleting(null)} className="neu-btn text-sm">Cancel</button>
              <button onClick={handleDelete} className="neu-btn text-sm bg-red-500 text-white hover:bg-red-600">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
