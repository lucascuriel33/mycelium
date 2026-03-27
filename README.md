# 🍄 Mycelium — Organic Mycology Store

A full-stack e-commerce application built with a strict Cloudflare-native stack and a Neumorphic (Soft UI) design system.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router, Edge Runtime) |
| Deployment | Cloudflare Workers via `@opennextjs/cloudflare` |
| Database | Cloudflare D1 (SQLite) + Drizzle ORM |
| Storage | Cloudflare R2 (images) |
| Auth | Lucia v3 + oslo (Edge-compatible Argon2id) |
| Payments | Stripe Checkout (REST API, no Node SDK) |
| Styling | Tailwind CSS (Neumorphic design tokens) |

## Features

**Storefront**
- Product catalog with category filtering, featured badges, stock indicators
- Product detail with gallery, quantity selector, add-to-cart
- Cart drawer with Stripe Checkout integration
- Checkout success/cancel pages

**Blog**
- Published articles with cover images and reading time
- Comment system (auth-gated)
- Author attribution

**Auth**
- Email/password registration with password strength meter
- Login with show/hide password toggle
- OAuth ready (Google, GitHub buttons wired)
- Session cookies via Lucia

**Admin Panel** (`/admin`, admin-only)
- Dashboard with stat cards
- Blog CRUD (create, edit, delete, draft/publish)
- Hero Slider management (reorder, toggle, live preview)
- Product CRUD with R2 image upload
- Collapsible sidebar

**Infrastructure**
- Edge Runtime everywhere (no Node.js APIs)
- Middleware: admin route protection, auth page redirects
- Loading skeletons (products, blog)
- Error boundaries (route-level + global)
- SEO: dynamic sitemap, robots.txt, OpenGraph metadata
- Seed script for demo data

## Quickstart

```bash
# 1. Clone and install
git clone <your-repo>
cd mycelium
npm install

# 2. Create Cloudflare resources
wrangler d1 create mycelium-db       # copy database_id → wrangler.jsonc
wrangler r2 bucket create mycelium-uploads

# 3. Generate and apply migrations
npm run db:generate
npm run db:migrate:local

# 4. Seed demo data
npm run db:seed

# 5. Set secrets
wrangler secret put STRIPE_SECRET_KEY
wrangler secret put STRIPE_WEBHOOK_SECRET

# 6. Run locally
npm run dev          # Next.js HMR (fast)
npm run preview      # Full Workers runtime (accurate)

# 7. Deploy
npm run deploy
```

## Project Structure

```
mycelium/
├── app/
│   ├── globals.css              # Neumorphic tokens + component classes
│   ├── layout.tsx               # Root layout (fonts, Navbar, Footer, CartProvider)
│   ├── page.tsx                 # Homepage (hero, products, blog)
│   ├── loading.tsx              # Global loading skeleton
│   ├── error.tsx                # Route error boundary
│   ├── global-error.tsx         # Fatal error boundary
│   ├── not-found.tsx            # 404 page
│   ├── sitemap.ts               # Dynamic sitemap
│   ├── robots.ts                # Robots.txt
│   ├── middleware.ts            # Auth + admin route protection
│   │
│   ├── products/
│   │   ├── page.tsx             # Products listing
│   │   ├── loading.tsx          # Products skeleton
│   │   └── [slug]/page.tsx      # Product detail
│   │
│   ├── blog/
│   │   ├── page.tsx             # Blog listing
│   │   ├── loading.tsx          # Blog skeleton
│   │   └── [slug]/page.tsx      # Blog post + comments
│   │
│   ├── login/page.tsx           # Login page
│   ├── register/page.tsx        # Register page
│   │
│   ├── checkout/
│   │   ├── success/page.tsx     # Payment success
│   │   └── cancel/page.tsx      # Payment cancelled
│   │
│   ├── admin/
│   │   ├── layout.tsx           # Admin guard + sidebar layout
│   │   ├── page.tsx             # Dashboard with stats
│   │   ├── posts/page.tsx       # Blog CRUD
│   │   ├── slides/page.tsx      # Hero slider CRUD
│   │   └── products/page.tsx    # Products CRUD
│   │
│   └── api/
│       ├── auth/
│       │   ├── register/route.ts
│       │   ├── login/route.ts
│       │   └── logout/route.ts
│       ├── products/route.ts
│       ├── posts/route.ts
│       ├── comments/route.ts
│       ├── checkout/route.ts    # Stripe session creation
│       ├── webhooks/stripe/route.ts
│       └── admin/
│           ├── posts/route.ts
│           ├── slides/route.ts
│           ├── products/route.ts
│           └── upload/route.ts  # R2 image upload
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx           # Sticky nav, cart badge, user avatar
│   │   └── Footer.tsx           # Newsletter, links, social, trust badges
│   ├── home/
│   │   └── HeroSlider.tsx       # Autoplay slider with progress bar
│   ├── products/
│   │   ├── ProductCard.tsx      # Card with quick-add overlay
│   │   ├── ProductGrid.tsx      # Grid + section header + category pills
│   │   └── ProductDetail.tsx    # Full PDP with gallery + qty selector
│   ├── blog/
│   │   ├── BlogCard.tsx         # Card with reading time + author
│   │   ├── BlogGrid.tsx         # Blog section wrapper
│   │   └── BlogPostPage.tsx     # Article + comments section
│   ├── cart/
│   │   └── CartDrawer.tsx       # Slide-out cart → Stripe checkout
│   ├── auth/
│   │   ├── LoginPage.tsx        # Email/pw + OAuth + forgot link
│   │   └── RegisterPage.tsx     # Name/email/pw + strength meter
│   └── admin/
│       ├── AdminLayout.tsx      # Collapsible sidebar
│       ├── AdminPostsPage.tsx   # Blog CRUD table + modal editor
│       ├── AdminSlidesPage.tsx  # Sortable slide list + editor
│       └── AdminProductsPage.tsx # Products table + editor + image upload
│
├── db/
│   └── schema.ts                # Drizzle schema (users, products, posts, comments, slides)
│
├── lib/
│   ├── db.ts                    # D1 → Drizzle factory (dual-adapter)
│   ├── auth.ts                  # Lucia factory (dual-adapter)
│   ├── session.ts               # validateRequest, requireAuth, requireAdmin
│   ├── r2.ts                    # R2 upload/delete helpers (dual-adapter)
│   └── cart-store.ts            # Client-side cart (Context + useSyncExternalStore)
│
├── scripts/
│   └── seed.ts                  # Demo data seeder
│
├── tailwind.config.ts           # Neumorphic design tokens
├── drizzle.config.ts            # Drizzle Kit config
├── open-next.config.ts          # OpenNext for Cloudflare
├── wrangler.jsonc               # Cloudflare bindings (D1, R2, secrets)
├── next.config.js               # Next.js config
├── tsconfig.json                # TypeScript paths
├── package.json                 # Scripts and dependencies
├── middleware.ts                 # Route protection
├── env.d.ts                     # Cloudflare env types
├── DEPLOYMENT_GUIDE.md          # Detailed deployment instructions
└── .gitignore
```

## Design System — Neumorphism (Soft UI)

All design tokens are centralized in `tailwind.config.ts` and `globals.css`:

| Token | Tailwind Class | Value |
|---|---|---|
| Background | `bg-neu-bg` | `#E0E5EC` |
| Foreground | `text-neu-fg` | `#3D4852` |
| Accent | `text-neu-accent` | `#6C63FF` |
| Extruded shadow | `shadow-neu-ext` | Dual-source soft shadow |
| Inset shadow | `shadow-neu-inset` | Inset pressed effect |
| Card radius | `rounded-container` | `32px` |
| Button radius | `rounded-base` | `16px` |
| Display font | `font-display` | Plus Jakarta Sans |
| Body font | `font-body` | DM Sans |

Pre-built component classes: `.neu-card`, `.neu-btn`, `.neu-btn-accent`, `.neu-input`, `.neu-well`, `.neu-well-deep`, `.neu-badge`, `.neu-icon`
