"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/db/schema";

// ── Helpers ────────────────────────────────────────────────
function fmt(v: number, c = "USD") {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: c }).format(v);
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// ── Image Upload ───────────────────────────────────────────
function ImageUpload({
  current,
  onUploaded,
  folder,
}: {
  current?: string | null;
  onUploaded: (url: string) => void;
  folder: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState(current ?? "");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Local preview
    setPreview(URL.createObjectURL(file));
    setUploading(true);

    try {
      const form = new FormData();
      form.append("file", file);
      form.append("folder", folder);
      const res = await fetch("/api/admin/upload", { method: "POST", body: form });
      const data = await res.json();
      if (data.url) {
        onUploaded(data.url);
        setPreview(data.url);
      }
    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <div className="relative w-full aspect-video rounded-inner overflow-hidden shadow-neu-inset-deep mb-2">
        {preview ? (
          <img src={preview} alt="Preview" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-neu-bg gap-2">
            <svg className="w-8 h-8 text-neu-muted/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="font-body text-xs text-neu-muted">No image</span>
          </div>
        )}
        {uploading && (
          <div className="absolute inset-0 bg-neu-bg/70 flex items-center justify-center">
            <svg className="w-6 h-6 text-neu-accent animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
          </div>
        )}
      </div>
      <label className="neu-btn text-xs cursor-pointer w-full justify-center">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
        {uploading ? "Uploading..." : "Upload Image"}
        <input type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </label>
    </div>
  );
}

// ── Product Editor Modal ───────────────────────────────────
function ProductEditor({
  product,
  onSave,
  onCancel,
}: {
  product: Partial<Product> | null;
  onSave: (data: Partial<Product>) => void;
  onCancel: () => void;
}) {
  const [form, setForm] = useState({
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    compareAtPrice: product?.compareAtPrice?.toString() ?? "",
    currency: product?.currency ?? "USD",
    imageUrl: product?.imageUrl ?? "",
    category: product?.category ?? "",
    stock: product?.stock?.toString() ?? "0",
    isFeatured: product?.isFeatured ?? false,
    isActive: product?.isActive ?? true,
  });

  const update = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  function autoSlug() {
    if (!form.slug || form.slug === slugify(product?.name ?? "")) {
      setForm((f) => ({ ...f, slug: slugify(f.name) }));
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-8 pb-8 overflow-y-auto">
      <div className="fixed inset-0 bg-neu-fg/20 backdrop-blur-sm" onClick={onCancel} />

      <div className="relative w-full max-w-3xl mx-4 neu-card p-6 sm:p-8 animate-fade-in-up">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display font-extrabold text-xl tracking-tight text-neu-fg">
            {product?.id ? "Edit Product" : "New Product"}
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
            onSave({
              ...product,
              ...form,
              price: parseFloat(form.price) || 0,
              compareAtPrice: form.compareAtPrice ? parseFloat(form.compareAtPrice) : null,
              stock: parseInt(form.stock) || 0,
            });
          }}
          className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-6"
        >
          {/* Left column — fields */}
          <div className="flex flex-col gap-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">Product Name</label>
                <input value={form.name} onChange={update("name")} onBlur={autoSlug}
                  placeholder="Lion's Mane Grow Kit" required className="neu-input" />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">Slug</label>
                <input value={form.slug} onChange={update("slug")}
                  placeholder="lions-mane-grow-kit" required className="neu-input" />
              </div>
            </div>

            <div>
              <label className="block font-body text-sm font-medium text-neu-fg mb-2">Description</label>
              <textarea value={form.description} onChange={update("description")} rows={4}
                placeholder="Product description..." className="neu-input resize-y" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">Price</label>
                <input type="number" step="0.01" value={form.price} onChange={update("price")}
                  placeholder="34.99" required className="neu-input" />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">Compare At</label>
                <input type="number" step="0.01" value={form.compareAtPrice} onChange={update("compareAtPrice")}
                  placeholder="44.99" className="neu-input" />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">Stock</label>
                <input type="number" value={form.stock} onChange={update("stock")}
                  placeholder="0" className="neu-input" />
              </div>
              <div>
                <label className="block font-body text-sm font-medium text-neu-fg mb-2">Category</label>
                <input value={form.category} onChange={update("category")}
                  placeholder="kits" className="neu-input" />
              </div>
            </div>

            {/* Toggles */}
            <div className="flex items-center gap-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, isFeatured: !f.isFeatured }))}
                  className={`relative w-11 h-6 rounded-full transition-all duration-300 ease-neu
                              ${form.isFeatured ? "shadow-neu-inset bg-neu-accent/20" : "shadow-neu-inset"}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full shadow-neu-ext-sm transition-all duration-300
                                    ${form.isFeatured ? "left-[22px] bg-neu-accent" : "left-0.5 bg-neu-muted"}`} />
                </button>
                <span className="font-body text-sm text-neu-fg">Featured</span>
              </label>

              <label className="flex items-center gap-3 cursor-pointer">
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, isActive: !f.isActive }))}
                  className={`relative w-11 h-6 rounded-full transition-all duration-300 ease-neu
                              ${form.isActive ? "shadow-neu-inset bg-neu-accent-secondary/20" : "shadow-neu-inset"}`}
                >
                  <span className={`absolute top-0.5 w-5 h-5 rounded-full shadow-neu-ext-sm transition-all duration-300
                                    ${form.isActive ? "left-[22px] bg-neu-accent-secondary" : "left-0.5 bg-neu-muted"}`} />
                </button>
                <span className="font-body text-sm text-neu-fg">Active</span>
              </label>
            </div>
          </div>

          {/* Right column — image */}
          <div>
            <label className="block font-body text-sm font-medium text-neu-fg mb-2">Product Image</label>
            <ImageUpload
              current={form.imageUrl}
              folder="products"
              onUploaded={(url) => setForm((f) => ({ ...f, imageUrl: url }))}
            />
            {/* Manual URL fallback */}
            <div className="mt-3">
              <input value={form.imageUrl} onChange={update("imageUrl")}
                placeholder="or paste URL..." className="neu-input text-xs" />
            </div>
          </div>

          {/* Actions */}
          <div className="lg:col-span-2 flex justify-end gap-3 mt-2">
            <button type="button" onClick={onCancel} className="neu-btn text-sm">Cancel</button>
            <button type="submit" className="neu-btn-accent text-sm">
              {product?.id ? "Update Product" : "Create Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ── Products Table ─────────────────────────────────────────
function ProductsTable({
  products,
  onEdit,
  onDelete,
}: {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="neu-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr>
              {["Product", "Category", "Price", "Stock", "Status", ""].map((h) => (
                <th key={h} className="text-left font-display text-xs font-bold uppercase tracking-wider text-neu-muted px-5 py-4 first:pl-6 last:pr-6">
                  {h}
                </th>
              ))}
            </tr>
            <tr><td colSpan={6}><div className="h-[2px] shadow-neu-inset rounded-full mx-4" /></td></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="group transition-colors duration-200 hover:bg-[#d8dde4]/40">
                <td className="px-5 py-3 first:pl-6">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-inner overflow-hidden shadow-neu-inset flex-shrink-0">
                      {p.imageUrl ? (
                        <Image src={p.imageUrl} alt={p.name} width={48} height={48} className="object-cover w-full h-full" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-neu-bg">
                          <svg className="w-5 h-5 text-neu-muted/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                          </svg>
                        </div>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-display font-bold text-sm text-neu-fg truncate">{p.name}</p>
                      <p className="font-body text-xs text-neu-muted truncate">/{p.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3">
                  <span className="neu-badge">{p.category || "—"}</span>
                </td>
                <td className="px-5 py-3 font-display font-bold text-sm text-neu-fg whitespace-nowrap">
                  {fmt(p.price, p.currency)}
                </td>
                <td className="px-5 py-3">
                  <span className={`font-body text-sm font-medium ${p.stock <= 0 ? "text-red-500" : p.stock <= 5 ? "text-amber-600" : "text-neu-accent-secondary"}`}>
                    {p.stock}
                  </span>
                </td>
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2">
                    {p.isFeatured && (
                      <span className="w-2 h-2 rounded-full bg-neu-accent" title="Featured" />
                    )}
                    <span className={`neu-badge ${p.isActive ? "text-neu-accent-secondary" : "text-neu-muted"}`}>
                      {p.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3 last:pr-6">
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => onEdit(p)}
                      className="w-8 h-8 rounded-full shadow-neu-ext-sm flex items-center justify-center text-neu-muted hover:text-neu-accent hover:shadow-neu-ext hover:-translate-y-[1px] active:shadow-neu-inset transition-all duration-neu ease-neu"
                      aria-label="Edit">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </button>
                    <button onClick={() => onDelete(p.id)}
                      className="w-8 h-8 rounded-full shadow-neu-ext-sm flex items-center justify-center text-neu-muted hover:text-red-500 hover:shadow-neu-ext hover:-translate-y-[1px] active:shadow-neu-inset transition-all duration-neu ease-neu"
                      aria-label="Delete">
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

      {products.length === 0 && (
        <div className="p-12 text-center">
          <p className="font-body text-sm text-neu-muted">No products yet. Create your first one!</p>
        </div>
      )}
    </div>
  );
}

// ── Admin Products Page ────────────────────────────────────
export default function AdminProductsPage({
  initialProducts = [],
}: {
  initialProducts?: Product[];
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [editing, setEditing] = useState<Partial<Product> | null | "new">(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  async function handleSave(data: Partial<Product>) {
    const method = data.id ? "PUT" : "POST";
    const res = await fetch("/api/admin/products", {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      // Refresh list
      const refreshed = await fetch("/api/admin/products").then((r) => r.json());
      setProducts(refreshed);
    }
    setEditing(null);
  }

  async function handleDelete() {
    if (!deleting) return;
    await fetch("/api/admin/products", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: deleting }),
    });
    setProducts((p) => p.filter((x) => x.id !== deleting));
    setDeleting(null);
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display font-extrabold text-2xl tracking-tight text-neu-fg">Products</h1>
          <p className="font-body text-sm text-neu-muted mt-1">Manage your product catalog.</p>
        </div>
        <button onClick={() => setEditing("new")} className="neu-btn-accent text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" d="M12 4v16m8-8H4" />
          </svg>
          New Product
        </button>
      </div>

      <ProductsTable products={products} onEdit={(p) => setEditing(p)} onDelete={(id) => setDeleting(id)} />

      {editing !== null && (
        <ProductEditor
          product={editing === "new" ? null : editing}
          onSave={handleSave}
          onCancel={() => setEditing(null)}
        />
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="fixed inset-0 bg-neu-fg/20 backdrop-blur-sm" onClick={() => setDeleting(null)} />
          <div className="relative neu-card p-8 max-w-sm mx-4 text-center animate-fade-in-up">
            <div className="w-14 h-14 rounded-full shadow-neu-inset-deep mx-auto mb-4 flex items-center justify-center">
              <svg className="w-7 h-7 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
              </svg>
            </div>
            <h3 className="font-display font-bold text-lg text-neu-fg mb-2">Delete Product?</h3>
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
