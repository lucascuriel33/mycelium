// scripts/seed.ts
// Run: npm run db:seed
// Uses wrangler D1 execute under the hood for local dev.
// For production, adapt to use the D1 HTTP API or run manually.

import { execSync } from "child_process";

const LOCAL = !process.argv.includes("--remote");
const flag = LOCAL ? "--local" : "--remote";

function sql(query: string) {
  const escaped = query.replace(/"/g, '\\"').replace(/\n/g, " ");
  execSync(`wrangler d1 execute DB ${flag} --command="${escaped}"`, {
    stdio: "inherit",
  });
}

console.log(`\n🍄 Seeding Mycelium database (${LOCAL ? "local" : "remote"})...\n`);

// ── Admin User ─────────────────────────────────────────────
// Password: "admin123" — hashed with Argon2id via oslo
// In production, change this immediately after first login.
const ADMIN_ID = "admin-001";
sql(`
  INSERT OR IGNORE INTO users (id, name, email, hashed_password, role, created_at, updated_at)
  VALUES (
    '${ADMIN_ID}',
    'Admin',
    'admin@mycelium.store',
    '$argon2id$v=19$m=19456,t=2,p=1$placeholder_hash_change_me',
    'admin',
    datetime('now'),
    datetime('now')
  );
`);
console.log("✅ Admin user created (admin@mycelium.store)");

// ── Products ───────────────────────────────────────────────
const products = [
  {
    id: "prod-001",
    name: "Lion's Mane Grow Kit",
    slug: "lions-mane-grow-kit",
    description: "Everything you need to grow beautiful lion's mane clusters at home. Includes fully colonized substrate block, humidity tent, and detailed guide. First fruits in 10-14 days.",
    price: 34.99,
    compareAtPrice: 44.99,
    category: "kits",
    stock: 24,
    isFeatured: 1,
    imageUrl: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=600&h=600&fit=crop",
  },
  {
    id: "prod-002",
    name: "Reishi Extract Tincture",
    slug: "reishi-extract-tincture",
    description: "Double-extracted reishi mushroom tincture for immune support and calm focus. 60ml bottle, 2-month supply at recommended dosage.",
    price: 28.0,
    category: "extracts",
    stock: 48,
    isFeatured: 1,
    imageUrl: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=600&h=600&fit=crop",
  },
  {
    id: "prod-003",
    name: "Sterile Grain Spawn Bag",
    slug: "sterile-grain-spawn-bag",
    description: "Pre-sterilized rye grain bags ready for inoculation. 3lb bags with self-healing injection port and 0.2μm filter patch.",
    price: 16.5,
    category: "lab",
    stock: 5,
    imageUrl: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?w=600&h=600&fit=crop",
  },
  {
    id: "prod-004",
    name: "Pink Oyster Mushroom Kit",
    slug: "pink-oyster-mushroom-kit",
    description: "Fast-fruiting tropical oyster mushroom kit. Vibrant pink clusters in just 7-10 days. Perfect for beginners.",
    price: 29.99,
    category: "kits",
    stock: 0,
    imageUrl: "https://images.unsplash.com/photo-1504545102780-26774c1bb073?w=600&h=600&fit=crop",
  },
  {
    id: "prod-005",
    name: "Laminar Flow Hood",
    slug: "laminar-flow-hood",
    description: "Compact benchtop laminar flow hood with HEPA filtration. Essential for clean agar work and grain transfers.",
    price: 389.0,
    compareAtPrice: 449.0,
    category: "lab",
    stock: 3,
    isFeatured: 1,
    imageUrl: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=600&h=600&fit=crop",
  },
  {
    id: "prod-006",
    name: "Chaga Extract Powder",
    slug: "chaga-extract-powder",
    description: "Wild-harvested Siberian chaga mushroom, dual-extracted and spray-dried. Rich in antioxidants and beta-glucans. 100g pouch.",
    price: 42.0,
    category: "extracts",
    stock: 18,
    imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=600&h=600&fit=crop",
  },
];

for (const p of products) {
  sql(`
    INSERT OR IGNORE INTO products (id, name, slug, description, price, compare_at_price, currency, image_url, category, stock, is_featured, is_active, created_at, updated_at)
    VALUES (
      '${p.id}', '${p.name.replace(/'/g, "''")}', '${p.slug}',
      '${p.description.replace(/'/g, "''")}',
      ${p.price}, ${p.compareAtPrice ?? "NULL"}, 'USD',
      '${p.imageUrl}', '${p.category}', ${p.stock},
      ${p.isFeatured ?? 0}, 1, datetime('now'), datetime('now')
    );
  `);
}
console.log(`✅ ${products.length} products seeded`);

// ── Blog Posts ─────────────────────────────────────────────
const blogPosts = [
  {
    id: "post-001",
    title: "The Beginner's Guide to Home Mycology",
    slug: "beginners-guide-home-mycology",
    excerpt: "Everything you need to know to start growing mushrooms at home, from substrate preparation to ideal fruiting conditions.",
    content: "<p>Mushroom cultivation at home is one of the most rewarding hobbies you can pick up. Whether you're interested in gourmet varieties like oyster and shiitake, or medicinal species like lion's mane and reishi, the process is surprisingly accessible.</p><h2>Getting Started</h2><p>The basics are simple: a spawn source, a suitable substrate, and the right environmental conditions. Most beginners start with ready-made grow kits, which eliminate the sterilization step entirely.</p><h2>Environment</h2><p>Temperature, humidity, and fresh air exchange are the three pillars of successful fruiting. Most species fruit best between 60-75°F with 85-95% relative humidity.</p>",
    coverImageUrl: "https://images.unsplash.com/photo-1590328073498-62d531e9d5f3?w=900&h=400&fit=crop",
    status: "published",
  },
  {
    id: "post-002",
    title: "Lion's Mane: Nature's Nootropic",
    slug: "lions-mane-natures-nootropic",
    excerpt: "Exploring the cognitive benefits of Hericium erinaceus and the latest research on nerve growth factors.",
    content: "<p>Lion's mane (Hericium erinaceus) has been used in traditional Chinese medicine for centuries. Modern research is now catching up, with studies showing promising results for cognitive function and nerve regeneration.</p><h2>The Science</h2><p>Two compounds unique to lion's mane — hericenones and erinacines — have been shown to stimulate the production of Nerve Growth Factor (NGF), a protein essential for the growth and survival of neurons.</p>",
    coverImageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=900&h=400&fit=crop",
    status: "published",
  },
  {
    id: "post-003",
    title: "Sterile Technique: A Lab Primer",
    slug: "sterile-technique-lab-primer",
    excerpt: "Master the fundamentals of aseptic technique to keep your cultures contamination-free.",
    content: "<p>Contamination is the number one enemy of mushroom cultivators. Learning proper sterile technique is what separates casual growers from serious mycologists.</p><h2>The Basics</h2><p>A still-air box (SAB) is the most accessible tool for beginners. For more advanced work, a laminar flow hood provides a stream of HEPA-filtered air that keeps your workspace clean.</p>",
    coverImageUrl: "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=900&h=400&fit=crop",
    status: "published",
  },
];

for (const p of blogPosts) {
  sql(`
    INSERT OR IGNORE INTO posts (id, title, slug, excerpt, content, cover_image_url, author_id, status, published_at, created_at, updated_at)
    VALUES (
      '${p.id}', '${p.title.replace(/'/g, "''")}', '${p.slug}',
      '${p.excerpt.replace(/'/g, "''")}',
      '${p.content.replace(/'/g, "''")}',
      '${p.coverImageUrl}', '${ADMIN_ID}', '${p.status}',
      datetime('now'), datetime('now'), datetime('now')
    );
  `);
}
console.log(`✅ ${blogPosts.length} blog posts seeded`);

// ── Hero Slides ────────────────────────────────────────────
const slides = [
  {
    id: "slide-001",
    imageUrl: "https://images.unsplash.com/photo-1518882570587-eca424886a6e?w=1200&h=500&fit=crop",
    heading: "Grow Your Own Gourmet Mushrooms",
    subheading: "New Season Collection",
    ctaText: "Shop Kits",
    ctaLink: "/products?category=kits",
    sortOrder: 0,
  },
  {
    id: "slide-002",
    imageUrl: "https://images.unsplash.com/photo-1504700610630-ac7f25484d6b?w=1200&h=500&fit=crop",
    heading: "Lab-Grade Mycology Supplies",
    subheading: "Professional Equipment",
    ctaText: "Explore Lab",
    ctaLink: "/products?category=lab",
    sortOrder: 1,
  },
  {
    id: "slide-003",
    imageUrl: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=1200&h=500&fit=crop",
    heading: "Medicinal Mushroom Extracts",
    subheading: "Wellness & Vitality",
    ctaText: "Shop Extracts",
    ctaLink: "/products?category=extracts",
    sortOrder: 2,
  },
];

for (const s of slides) {
  sql(`
    INSERT OR IGNORE INTO hero_slides (id, image_url, heading, subheading, cta_text, cta_link, sort_order, is_active, created_at, updated_at)
    VALUES (
      '${s.id}', '${s.imageUrl}', '${s.heading}', '${s.subheading}',
      '${s.ctaText}', '${s.ctaLink}', ${s.sortOrder}, 1,
      datetime('now'), datetime('now')
    );
  `);
}
console.log(`✅ ${slides.length} hero slides seeded`);

console.log("\n🎉 Seed complete!\n");
