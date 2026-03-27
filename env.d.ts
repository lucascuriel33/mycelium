// env.d.ts — Type declarations for Cloudflare bindings
// These match the bindings defined in wrangler.toml

interface CloudflareEnv {
  DB: D1Database;
  BUCKET: R2Bucket;
  STRIPE_SECRET_KEY: string;
  STRIPE_WEBHOOK_SECRET: string;
  R2_PUBLIC_URL: string;
  NEXT_PUBLIC_APP_URL: string;
}

// Augment the global scope for @cloudflare/next-on-pages
declare global {
  namespace NodeJS {
    interface ProcessEnv {
      NEXT_PUBLIC_APP_URL?: string;
    }
  }
}

export {};
