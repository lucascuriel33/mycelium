"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  {
    label: "Dashboard",
    href: "/admin",
    icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  },
  {
    label: "Blog Posts",
    href: "/admin/posts",
    icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
  },
  {
    label: "Hero Slides",
    href: "/admin/slides",
    icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    label: "Products",
    href: "/admin/products",
    icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4",
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-neu-bg flex">
      {/* ── Sidebar ── */}
      <aside
        className={`flex-shrink-0 transition-all duration-300 ease-neu
                    ${collapsed ? "w-20" : "w-64"}`}
      >
        <div className="sticky top-0 h-screen flex flex-col p-4 gap-4">
          {/* Logo + collapse toggle */}
          <div className="flex items-center justify-between mb-2">
            {!collapsed && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full shadow-neu-inset flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 text-neu-accent" fill="currentColor">
                    <path d="M12 2C6.48 2 2 5.58 2 10c0 3.07 2.13 5.72 5.2 7.08-.14.85-.52 2.45-1.17 3.45a.5.5 0 00.43.75h11.08a.5.5 0 00.43-.75c-.65-1-1.03-2.6-1.17-3.45C19.87 15.72 22 13.07 22 10c0-4.42-4.48-8-10-8z" />
                  </svg>
                </div>
                <span className="font-display font-extrabold text-sm tracking-tight text-neu-fg">
                  Admin
                </span>
              </div>
            )}
            <button
              onClick={() => setCollapsed((c) => !c)}
              className="w-9 h-9 rounded-full shadow-neu-ext-sm flex items-center justify-center
                         text-neu-muted hover:text-neu-fg hover:shadow-neu-ext hover:-translate-y-[1px]
                         active:shadow-neu-inset transition-all duration-neu ease-neu"
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round"
                  d={collapsed ? "M13 5l7 7-7 7M5 5l7 7-7 7" : "M11 19l-7-7 7-7m8 14l-7-7 7-7"} />
              </svg>
            </button>
          </div>

          {/* Nav items */}
          <nav className="flex flex-col gap-1.5 flex-1">
            {NAV.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-base
                             font-body text-sm font-medium
                             transition-all duration-neu ease-neu
                             ${active
                               ? "shadow-neu-inset text-neu-accent"
                               : "text-neu-muted hover:text-neu-fg hover:shadow-neu-ext-sm hover:-translate-y-[1px]"
                             }`}
                  title={collapsed ? item.label : undefined}
                >
                  <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                  {!collapsed && <span>{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Back to site */}
          <Link
            href="/"
            className="flex items-center gap-3 px-3 py-2.5 rounded-base
                       font-body text-sm font-medium text-neu-muted
                       hover:text-neu-fg hover:shadow-neu-ext-sm
                       transition-all duration-neu ease-neu"
          >
            <svg className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {!collapsed && <span>Back to Site</span>}
          </Link>
        </div>
      </aside>

      {/* ── Content ── */}
      <div className="flex-1 min-w-0 p-6 lg:p-8">
        {children}
      </div>
    </div>
  );
}
