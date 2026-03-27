import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// ─── Helper ────────────────────────────────────────────────
// D1/SQLite doesn't have a native UUID or TIMESTAMP type.
// We store ISO-8601 strings and generate IDs in the app layer.

const timestamp = (name: string) =>
  text(name).notNull().default(sql`(strftime('%Y-%m-%dT%H:%M:%fZ','now'))`);

// ─── Users ─────────────────────────────────────────────────
export const users = sqliteTable("users", {
  id: text("id").primaryKey(), // cuid / nanoid generated at app level
  name: text("name").notNull(),
  email: text("email").notNull().unique(),
  emailVerifiedAt: text("email_verified_at"),
  hashedPassword: text("hashed_password"), // null when using OAuth
  image: text("image"), // avatar URL (R2 or external)
  // ⚠️  D1 (SQLite) does NOT enforce text enums at the DB level.
  // These enum values only provide Drizzle/TS type-narrowing.
  // You MUST validate with Zod (or similar) before every insert/update.
  role: text("role", { enum: ["user", "admin"] })
    .notNull()
    .default("user"),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});

// ─── Auth Sessions (for Lucia / Auth.js) ───────────────────
export const sessions = sqliteTable("sessions", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expiresAt: integer("expires_at").notNull(), // unix epoch (ms)
});

// ─── OAuth Accounts (optional, for Auth.js providers) ──────
export const oauthAccounts = sqliteTable("oauth_accounts", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  provider: text("provider").notNull(), // e.g. "google", "github"
  providerAccountId: text("provider_account_id").notNull(),
  accessToken: text("access_token"),
  refreshToken: text("refresh_token"),
  expiresAt: integer("expires_at"),
});

// ─── Products ──────────────────────────────────────────────
export const products = sqliteTable("products", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  description: text("description").notNull().default(""),
  priceInCents: integer("price_in_cents").notNull(), // amount in smallest currency unit (e.g. cents) — Stripe-compatible
  compareAtPriceInCents: integer("compare_at_price_in_cents"), // optional "was" price in cents
  currency: text("currency").notNull().default("USD"),
  imageUrl: text("image_url"), // primary image on R2
  gallery: text("gallery"), // JSON array of R2 URLs: '["url1","url2"]'
  category: text("category"), // e.g. "kits", "lab", "extracts"
  stock: integer("stock").notNull().default(0),
  isFeatured: integer("is_featured", { mode: "boolean" })
    .notNull()
    .default(false),
  isActive: integer("is_active", { mode: "boolean" })
    .notNull()
    .default(true),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});

// ─── Blog Posts ────────────────────────────────────────────
export const posts = sqliteTable("posts", {
  id: text("id").primaryKey(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull().default(""),
  content: text("content").notNull(), // HTML or Markdown
  coverImageUrl: text("cover_image_url"), // R2 URL
  authorId: text("author_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  // ⚠️  D1 (SQLite) does NOT enforce text enums at the DB level.
  // Validate with Zod before every insert/update.
  status: text("status", { enum: ["draft", "published"] })
    .notNull()
    .default("draft"),
  publishedAt: text("published_at"),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});

// ─── Comments ──────────────────────────────────────────────
export const comments = sqliteTable("comments", {
  id: text("id").primaryKey(),
  body: text("body").notNull(),
  postId: text("post_id")
    .notNull()
    .references(() => posts.id, { onDelete: "cascade" }),
  authorId: text("author_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  createdAt: timestamp("created_at"),
});

// ─── Hero Slides (Homepage Slider) ─────────────────────────
export const heroSlides = sqliteTable("hero_slides", {
  id: text("id").primaryKey(),
  imageUrl: text("image_url").notNull(), // R2 URL
  heading: text("heading").notNull().default(""),
  subheading: text("subheading").notNull().default(""),
  ctaText: text("cta_text"), // e.g. "Shop Now"
  ctaLink: text("cta_link"), // e.g. "/products"
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: integer("is_active", { mode: "boolean" })
    .notNull()
    .default(true),
  createdAt: timestamp("created_at"),
  updatedAt: timestamp("updated_at"),
});

// ─── Type helpers (infer Insert & Select shapes) ───────────
export type User = typeof users.$inferSelect;
export type NewUser = typeof users.$inferInsert;

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;

export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;

export type Comment = typeof comments.$inferSelect;
export type NewComment = typeof comments.$inferInsert;

export type HeroSlide = typeof heroSlides.$inferSelect;
export type NewHeroSlide = typeof heroSlides.$inferInsert;
