"use client";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/db/schema";

function PriceTag({ price, compareAtPrice, currency }: { price: number; compareAtPrice?: number | null; currency: string }) {
  const fmt = (v: number) => new Intl.NumberFormat("es-UY", { style: "currency", currency }).format(v);
  return (
    <div className="flex items-baseline gap-2">
      <span className="font-display font-extrabold text-lg text-neu-fg">{fmt(price)}</span>
      {compareAtPrice && compareAtPrice > price && <span className="font-body text-sm text-neu-muted line-through">{fmt(compareAtPrice)}</span>}
    </div>
  );
}

function StockBadge({ stock }: { stock: number }) {
  if (stock <= 0) return <span className="neu-badge text-red-500"><span className="w-1.5 h-1.5 rounded-full bg-red-400 mr-1.5" />Agotado</span>;
  if (stock <= 5) return <span className="neu-badge text-amber-600"><span className="w-1.5 h-1.5 rounded-full bg-amber-400 mr-1.5" />Quedan {stock}</span>;
  return <span className="neu-badge text-neu-accent-secondary"><span className="w-1.5 h-1.5 rounded-full bg-neu-accent-secondary mr-1.5" />En stock</span>;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.slug}`} className="group neu-card p-4 flex flex-col gap-4 transition-all duration-neu ease-neu hover:shadow-neu-ext-hover hover:-translate-y-1">
      <div className="relative aspect-square rounded-[24px] overflow-hidden shadow-neu-inset-deep">
        {product.imageUrl ? (
          <Image src={product.imageUrl} alt={product.name} fill className="object-cover transition-transform duration-500 ease-neu group-hover:scale-105" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-neu-bg">
            <svg className="w-12 h-12 text-neu-muted/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
          </div>
        )}
        {product.isFeatured && (
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neu-accent text-white text-[11px] font-display font-bold shadow-[3px_3px_6px_rgba(0,0,0,0.2)]">★ Destacado</span>
          </div>
        )}
        <div className="absolute inset-x-3 bottom-3 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-neu">
          <button onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} className="w-full py-2.5 rounded-base font-display font-bold text-sm bg-neu-accent text-white shadow-[4px_4px_8px_rgba(0,0,0,0.2)] hover:bg-neu-accent-light active:shadow-[inset_3px_3px_6px_rgba(0,0,0,0.2)] transition-all duration-200">+ Agregar al Carrito</button>
        </div>
      </div>
      <div className="flex flex-col gap-2 px-1">
        {product.category && <span className="text-[11px] font-body font-medium text-neu-accent uppercase tracking-widest">{product.category}</span>}
        <h3 className="font-display font-bold text-base text-neu-fg leading-snug line-clamp-2">{product.name}</h3>
        <p className="font-body text-sm text-neu-muted leading-relaxed line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mt-1">
          <PriceTag price={product.price} compareAtPrice={product.compareAtPrice} currency={product.currency} />
          <StockBadge stock={product.stock} />
        </div>
      </div>
    </Link>
  );
}
