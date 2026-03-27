"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/db/schema";

function Thumbnail({ src, alt, active, onClick }: { src: string; alt: string; active: boolean; onClick: () => void }) {
  return <button onClick={onClick} className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-inner overflow-hidden flex-shrink-0 transition-all duration-neu ease-neu ${active ? "shadow-neu-inset-deep ring-2 ring-neu-accent ring-offset-2 ring-offset-neu-bg" : "shadow-neu-ext-sm hover:shadow-neu-ext hover:-translate-y-[1px]"}`}><Image src={src} alt={alt} fill className="object-cover" sizes="80px" /></button>;
}

function QuantitySelector({ value, onChange, max }: { value: number; onChange: (v: number) => void; max: number }) {
  return (
    <div className="inline-flex items-center rounded-base shadow-neu-inset overflow-hidden">
      <button onClick={() => onChange(Math.max(1, value - 1))} disabled={value <= 1} className="w-11 h-11 flex items-center justify-center text-neu-muted hover:text-neu-fg transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed" aria-label="Disminuir"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" d="M5 12h14" /></svg></button>
      <span className="w-10 text-center font-display font-bold text-sm text-neu-fg select-none">{value}</span>
      <button onClick={() => onChange(Math.min(max, value + 1))} disabled={value >= max} className="w-11 h-11 flex items-center justify-center text-neu-muted hover:text-neu-fg transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed" aria-label="Aumentar"><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" d="M12 5v14m-7-7h14" /></svg></button>
    </div>
  );
}

export default function ProductDetail({ product }: { product: Product }) {
  const gallery: string[] = product.gallery ? JSON.parse(product.gallery) : product.imageUrl ? [product.imageUrl] : [];
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const fmt = (v: number) => new Intl.NumberFormat("es-UY", { style: "currency", currency: product.currency }).format(v);
  const inStock = product.stock > 0;

  function handleAddToCart() { setAddedFeedback(true); setTimeout(() => setAddedFeedback(false), 2000); }

  return (
    <main className="min-h-screen bg-neu-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <nav className="flex items-center gap-2 font-body text-sm text-neu-muted">
          <Link href="/" className="hover:text-neu-accent transition-colors">Inicio</Link><span>/</span>
          <Link href="/products" className="hover:text-neu-accent transition-colors">Productos</Link><span>/</span>
          <span className="text-neu-fg font-medium truncate max-w-[200px]">{product.name}</span>
        </nav>
      </div>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="flex flex-col gap-4">
            <div className="neu-card p-4">
              <div className="relative aspect-square rounded-[24px] overflow-hidden shadow-neu-inset-deep">
                {gallery[activeImage] ? <Image src={gallery[activeImage]} alt={`${product.name} — imagen ${activeImage + 1}`} fill className="object-cover transition-opacity duration-500" sizes="(max-width: 1024px) 100vw, 50vw" priority /> : <div className="absolute inset-0 flex items-center justify-center bg-neu-bg"><svg className="w-16 h-16 text-neu-muted/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>}
                {product.isFeatured && <div className="absolute top-4 left-4"><span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-neu-accent text-white text-xs font-display font-bold shadow-[3px_3px_6px_rgba(0,0,0,0.2)]">★ Destacado</span></div>}
              </div>
            </div>
            {gallery.length > 1 && <div className="flex gap-3 overflow-x-auto pb-1">{gallery.map((src, i) => <Thumbnail key={i} src={src} alt={`Miniatura ${i + 1}`} active={i === activeImage} onClick={() => setActiveImage(i)} />)}</div>}
          </div>
          <div className="flex flex-col gap-6">
            {product.category && <span className="text-xs font-body font-medium text-neu-accent uppercase tracking-[0.2em]">{product.category}</span>}
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight text-neu-fg leading-tight">{product.name}</h1>
            <div className="flex items-baseline gap-3">
              <span className="font-display font-extrabold text-2xl text-neu-fg">{fmt(product.price)}</span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (<><span className="font-body text-lg text-neu-muted line-through">{fmt(product.compareAtPrice)}</span><span className="neu-badge text-neu-accent">{Math.round((1 - product.price / product.compareAtPrice) * 100)}% OFF</span></>)}
            </div>
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${inStock ? "bg-neu-accent-secondary" : "bg-red-400"}`} />
              <span className={`font-body text-sm font-medium ${inStock ? "text-neu-accent-secondary" : "text-red-500"}`}>
                {product.stock <= 0 ? "Agotado" : product.stock <= 5 ? `Solo quedan ${product.stock} en stock` : "En stock"}
              </span>
            </div>
            <div className="neu-well-deep rounded-[20px] p-5"><p className="font-body text-sm text-neu-fg leading-relaxed whitespace-pre-line">{product.description}</p></div>
            <div className="flex items-center gap-4 flex-wrap">
              <QuantitySelector value={qty} onChange={setQty} max={Math.max(1, product.stock)} />
              <button onClick={handleAddToCart} disabled={!inStock} className={`neu-btn-accent flex-1 min-w-[180px] justify-center py-3.5 disabled:opacity-50 disabled:cursor-not-allowed ${addedFeedback ? "!bg-neu-accent-secondary" : ""}`}>
                {addedFeedback ? (<><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>¡Agregado!</>) : (<><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>Agregar — {fmt(product.price * qty)}</>)}
              </button>
            </div>
            <div className="flex flex-wrap gap-3 mt-2">
              {[{ icon: "🔒", text: "Pago Seguro" }, { icon: "🌿", text: "100% Orgánico" }, { icon: "📦", text: "Envío gratis +$2500" }].map((t) => <span key={t.text} className="neu-badge"><span className="mr-1.5">{t.icon}</span>{t.text}</span>)}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
