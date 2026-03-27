"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/lib/cart-store";

interface NavItem { label: string; href: string; }
interface NavbarProps { user?: { name: string; image?: string | null; role: string } | null; }

const NAV_ITEMS: NavItem[] = [
  { label: "Tienda", href: "/products" },
  { label: "Blog", href: "/blog" },
  { label: "Nosotros", href: "/about" },
  { label: "Contacto", href: "/contact" },
];

function CartIcon({ count = 0, onClick }: { count?: number; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label={`Carrito con ${count} productos`}
      className="neu-icon relative group transition-all duration-neu ease-neu hover:shadow-neu-ext-sm hover:-translate-y-[1px] active:shadow-neu-inset active:translate-y-[0.5px]">
      <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
      </svg>
      {count > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center rounded-full bg-neu-accent text-white text-[10px] font-bold shadow-[2px_2px_4px_rgba(163,177,198,0.6)]">{count}</span>
      )}
    </button>
  );
}

function HamburgerButton({ isOpen, onClick }: { isOpen: boolean; onClick: () => void }) {
  return (
    <button onClick={onClick} aria-label={isOpen ? "Cerrar menú" : "Abrir menú"} aria-expanded={isOpen}
      className="lg:hidden neu-icon transition-all duration-neu ease-neu hover:shadow-neu-ext-sm hover:-translate-y-[1px] active:shadow-neu-inset active:translate-y-[0.5px]">
      <div className="flex flex-col gap-[5px] w-4">
        <span className={`block h-[2px] w-full bg-neu-fg rounded-full transition-all duration-300 ${isOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
        <span className={`block h-[2px] w-full bg-neu-fg rounded-full transition-all duration-300 ${isOpen ? "opacity-0 scale-x-0" : ""}`} />
        <span className={`block h-[2px] w-full bg-neu-fg rounded-full transition-all duration-300 ${isOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
      </div>
    </button>
  );
}

export default function Navbar({ user }: NavbarProps = {}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems, toggleCart } = useCart();
  const isLoggedIn = !!user;

  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="absolute inset-0 bg-neu-bg/80 backdrop-blur-xl" />
      <nav className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full shadow-neu-ext flex items-center justify-center bg-neu-bg transition-all duration-neu ease-neu group-hover:shadow-neu-ext-hover group-hover:-translate-y-[1px]">
              <svg viewBox="0 0 24 24" className="w-5 h-5 text-neu-accent" fill="currentColor">
                <path d="M12 2C6.48 2 2 5.58 2 10c0 3.07 2.13 5.72 5.2 7.08-.14.85-.52 2.45-1.17 3.45a.5.5 0 00.43.75h11.08a.5.5 0 00.43-.75c-.65-1-1.03-2.6-1.17-3.45C19.87 15.72 22 13.07 22 10c0-4.42-4.48-8-10-8z" />
              </svg>
            </div>
            <span className="font-display font-extrabold text-xl tracking-tight text-neu-fg">Mycelium</span>
          </Link>

          <ul className="hidden lg:flex items-center gap-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="px-5 py-2.5 rounded-base font-body font-medium text-sm text-neu-muted transition-all duration-neu ease-neu hover:text-neu-fg hover:shadow-neu-ext-sm hover:-translate-y-[1px] active:shadow-neu-inset active:translate-y-[0.5px]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <CartIcon count={totalItems} onClick={toggleCart} />
            {isLoggedIn ? (
              <Link href={user?.role === "admin" ? "/admin" : "/account"} className="w-10 h-10 rounded-full shadow-neu-ext bg-neu-bg flex items-center justify-center cursor-pointer transition-all duration-neu ease-neu hover:shadow-neu-ext-hover hover:-translate-y-[1px]" title={user?.name}>
                <span className="font-display font-bold text-sm text-neu-accent">{user?.name?.charAt(0)?.toUpperCase() ?? "U"}</span>
              </Link>
            ) : (
              <Link href="/login" className="hidden sm:inline-flex neu-btn-accent text-sm px-5 py-2.5">Ingresar</Link>
            )}
            <HamburgerButton isOpen={mobileMenuOpen} onClick={() => setMobileMenuOpen((prev) => !prev)} />
          </div>
        </div>

        <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-neu ${mobileMenuOpen ? "max-h-80 opacity-100 pb-6" : "max-h-0 opacity-0"}`}>
          <div className="neu-card p-4 mt-2">
            <ul className="flex flex-col gap-1 stagger-children">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setMobileMenuOpen(false)} className="block px-4 py-3 rounded-base font-body font-medium text-neu-muted transition-all duration-neu ease-neu hover:text-neu-fg hover:shadow-neu-inset">
                    {item.label}
                  </Link>
                </li>
              ))}
              {!isLoggedIn && (
                <li className="pt-2">
                  <Link href="/login" onClick={() => setMobileMenuOpen(false)} className="neu-btn-accent w-full text-center text-sm">Ingresar</Link>
                </li>
              )}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
