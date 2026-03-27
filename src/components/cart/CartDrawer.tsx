"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import { useCart, type CartItem } from "@/lib/cart-store";

function fmt(v: number, c: string) { return new Intl.NumberFormat("es-UY", { style: "currency", currency: c }).format(v); }

function QuantityStepper({ quantity, max, onChange }: { quantity: number; max: number; onChange: (q: number) => void }) {
  return (
    <div className="inline-flex items-center rounded-inner shadow-neu-inset">
      <button onClick={() => onChange(quantity - 1)} disabled={quantity <= 1} className="w-8 h-8 flex items-center justify-center text-neu-muted hover:text-neu-fg disabled:opacity-30 disabled:cursor-not-allowed transition-colors" aria-label="Disminuir">−</button>
      <span className="w-7 text-center font-display font-bold text-xs text-neu-fg select-none">{quantity}</span>
      <button onClick={() => onChange(quantity + 1)} disabled={quantity >= max} className="w-8 h-8 flex items-center justify-center text-neu-muted hover:text-neu-fg disabled:opacity-30 disabled:cursor-not-allowed transition-colors" aria-label="Aumentar">+</button>
    </div>
  );
}

function CartLineItem({ item, onUpdate, onRemove }: { item: CartItem; onUpdate: (qty: number) => void; onRemove: () => void }) {
  return (
    <div className="neu-card p-3 flex gap-3 transition-all duration-neu ease-neu">
      <div className="relative w-20 h-20 flex-shrink-0 rounded-inner overflow-hidden shadow-neu-inset-deep">
        {item.imageUrl ? <Image src={item.imageUrl} alt={item.name} fill className="object-cover" sizes="80px" /> : <div className="w-full h-full flex items-center justify-center bg-neu-bg"><svg className="w-6 h-6 text-neu-muted/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}><path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg></div>}
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div><h4 className="font-display font-bold text-sm text-neu-fg leading-snug line-clamp-1">{item.name}</h4><p className="font-body text-xs text-neu-muted mt-0.5">{fmt(item.price, item.currency)} c/u</p></div>
        <div className="flex items-center justify-between mt-2">
          <QuantityStepper quantity={item.quantity} max={item.maxStock} onChange={onUpdate} />
          <span className="font-display font-extrabold text-sm text-neu-fg">{fmt(item.price * item.quantity, item.currency)}</span>
        </div>
      </div>
      <button onClick={onRemove} className="self-start w-7 h-7 rounded-full shadow-neu-ext-sm flex items-center justify-center text-neu-muted hover:text-red-500 hover:shadow-neu-ext hover:-translate-y-[1px] active:shadow-neu-inset transition-all duration-neu ease-neu flex-shrink-0" aria-label={`Quitar ${item.name}`}>
        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
    </div>
  );
}

function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-6">
      <div className="w-20 h-20 rounded-full shadow-neu-inset-deep flex items-center justify-center mb-6">
        <svg className="w-9 h-9 text-neu-muted/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
      </div>
      <h3 className="font-display font-bold text-lg text-neu-fg mb-1">Tu carrito está vacío</h3>
      <p className="font-body text-sm text-neu-muted text-center mb-6">Explorá nuestra colección y agregá productos.</p>
      <button onClick={onClose} className="neu-btn-accent">Empezar a Comprar <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg></button>
    </div>
  );
}

export default function CartDrawer() {
  const { items, isOpen, totalItems, totalPrice, updateQuantity, removeItem, closeCart } = useCart();
  const [checkingOut, setCheckingOut] = useState(false);

  useEffect(() => { document.body.style.overflow = isOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [isOpen]);
  useEffect(() => { function handleKey(e: KeyboardEvent) { if (e.key === "Escape") closeCart(); } if (isOpen) window.addEventListener("keydown", handleKey); return () => window.removeEventListener("keydown", handleKey); }, [isOpen, closeCart]);

  async function handleCheckout() {
    setCheckingOut(true);
    try {
      const res = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })) }) });
      const data = await res.json() as Record<string, any>;
      if (data.url) window.location.href = data.url;
      else console.error("Checkout error:", data.error);
    } catch (err) { console.error("Checkout failed:", err); }
    finally { setCheckingOut(false); }
  }

  const currency = items[0]?.currency ?? "UYU";

  return (
    <>
      <div className={`fixed inset-0 z-[60] bg-neu-fg/30 backdrop-blur-sm transition-opacity duration-300 ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`} onClick={closeCart} aria-hidden="true" />
      <aside role="dialog" aria-modal="true" aria-label="Carrito de compras" className={`fixed top-0 right-0 z-[70] h-full w-full max-w-md bg-neu-bg shadow-[-20px_0_40px_rgba(163,177,198,0.5)] flex flex-col transition-transform duration-300 ease-neu ${isOpen ? "translate-x-0" : "translate-x-full"}`}>
        <div className="flex items-center justify-between px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full shadow-neu-inset flex items-center justify-center"><svg className="w-5 h-5 text-neu-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg></div>
            <div><h2 className="font-display font-extrabold text-lg tracking-tight text-neu-fg">Tu Carrito</h2>{totalItems > 0 && <p className="font-body text-xs text-neu-muted">{totalItems} {totalItems === 1 ? "producto" : "productos"}</p>}</div>
          </div>
          <button onClick={closeCart} className="w-10 h-10 rounded-full shadow-neu-ext-sm flex items-center justify-center text-neu-muted bg-neu-bg transition-all duration-neu ease-neu hover:text-neu-fg hover:shadow-neu-ext hover:-translate-y-[1px] active:shadow-neu-inset active:translate-y-[0.5px]" aria-label="Cerrar carrito"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg></button>
        </div>
        <div className="h-[2px] mx-6 rounded-full shadow-neu-inset" />
        {items.length === 0 ? <EmptyCart onClose={closeCart} /> : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4"><div className="flex flex-col gap-3">{items.map((item) => <CartLineItem key={item.productId} item={item} onUpdate={(qty) => updateQuantity(item.productId, qty)} onRemove={() => removeItem(item.productId)} />)}</div></div>
            <div className="px-6 pb-6 pt-2">
              <div className="neu-card p-5">
                <div className="flex items-center justify-between mb-1"><span className="font-body text-sm text-neu-muted">Subtotal</span><span className="font-display font-bold text-sm text-neu-fg">{fmt(totalPrice, currency)}</span></div>
                <p className="font-body text-xs text-neu-muted mb-4">Envío calculado en el checkout</p>
                <div className="h-[2px] rounded-full shadow-neu-inset mb-4" />
                <div className="flex items-center justify-between mb-5"><span className="font-display font-extrabold text-base text-neu-fg">Total</span><span className="font-display font-extrabold text-xl text-neu-fg">{fmt(totalPrice, currency)}</span></div>
                <button onClick={handleCheckout} disabled={checkingOut} className="neu-btn-accent w-full justify-center py-3.5 text-base disabled:opacity-60 disabled:cursor-not-allowed">
                  {checkingOut ? (<><svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>Procesando...</>) : (<>Pagar — {fmt(totalPrice, currency)} <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg></>)}
                </button>
                <button onClick={closeCart} className="w-full text-center font-body text-xs text-neu-muted mt-3 hover:text-neu-accent transition-colors">Seguir Comprando</button>
              </div>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
