"use client";
import type { Product } from "@/db/schema";
import ProductCard from "@/components/products/ProductCard";
import Link from "next/link";

export function SectionHeader({ title, subtitle, href, linkLabel = "Ver Todos" }: { title: string; subtitle?: string; href?: string; linkLabel?: string }) {
  return (
    <div className="flex items-end justify-between mb-8">
      <div>
        {subtitle && <span className="block text-xs font-body font-medium text-neu-accent uppercase tracking-[0.2em] mb-2">{subtitle}</span>}
        <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-neu-fg">{title}</h2>
      </div>
      {href && (
        <Link href={href} className="neu-btn text-sm text-neu-muted hover:text-neu-fg">
          {linkLabel}
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
        </Link>
      )}
    </div>
  );
}

export function CategoryFilter({ categories, active, onChange }: { categories: string[]; active: string; onChange: (cat: string) => void }) {
  const all = ["Todos", ...categories];
  return (
    <div className="flex flex-wrap gap-2 mb-8">
      {all.map((cat) => {
        const isActive = cat === active;
        return (
          <button key={cat} onClick={() => onChange(cat)}
            className={`px-5 py-2 rounded-full font-body text-sm font-medium transition-all duration-neu ease-neu cursor-pointer ${isActive ? "shadow-neu-inset text-neu-accent" : "shadow-neu-ext-sm text-neu-muted hover:text-neu-fg hover:shadow-neu-ext hover:-translate-y-[1px] active:shadow-neu-inset active:translate-y-[0.5px]"}`}>
            {cat}
          </button>
        );
      })}
    </div>
  );
}

export default function ProductGrid({ products, title = "Nuestros Productos", subtitle = "Selección para cultivadores", showFilters = true, showViewAll = true }: { products: Product[]; title?: string; subtitle?: string; showFilters?: boolean; showViewAll?: boolean }) {
  const categories = [...new Set(products.map((p) => p.category).filter(Boolean))] as string[];
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <SectionHeader title={title} subtitle={subtitle} href={showViewAll ? "/products" : undefined} />
      {showFilters && categories.length > 1 && <CategoryFilter categories={categories} active="Todos" onChange={() => {}} />}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 stagger-children">
        {products.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {products.length === 0 && <div className="neu-well-deep rounded-container p-12 text-center"><p className="font-body text-neu-muted">No se encontraron productos.</p></div>}
    </section>
  );
}
