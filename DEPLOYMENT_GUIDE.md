# Mycelium — Step-by-Step Cloudflare Deployment

## What You'll Set Up

```
Your Machine                    Cloudflare
┌──────────┐     deploy     ┌──────────────────────────┐
│ Next.js  │ ──────────────→│ Workers  (app runtime)   │
│ project  │                │ D1       (database)      │
└──────────┘                │ R2       (image storage)  │
                            │ DNS/TLS  (custom domain)  │
                            └──────────────────────────┘
                                       │
                                       ↓
                              Stripe (payments)
```

---

## Prerequisites

Before starting, make sure you have:

1. **Node.js 20+** installed → check with `node -v`
2. **A Cloudflare account** → sign up free at https://dash.cloudflare.com/sign-up
3. **A Stripe account** → sign up at https://dashboard.stripe.com/register
4. **Git** installed

---

## STEP 1 — Create Project Directory

Open your terminal and set up the project from the files we built:

```bash
# Create the project folder
mkdir mycelium && cd mycelium

# Initialize git
git init
```

Copy all the files from this project into the `mycelium/` folder following this structure:

```
mycelium/
├── src/
│   ├── app/          ← all files from app/
│   ├── components/   ← all files from components/
│   ├── db/           ← schema.ts
│   └── lib/          ← auth.ts, cart-store.ts, db.ts, r2.ts, session.ts
├── scripts/
│   └── seed.ts
├── middleware.ts
├── tailwind.config.ts
├── drizzle.config.ts
├── open-next.config.ts
├── wrangler.jsonc
├── next.config.js
├── postcss.config.js
├── tsconfig.json
├── package.json
├── env.d.ts
└── .gitignore
```

---

## STEP 2 — Install Dependencies

```bash
npm install
```

This installs everything listed in `package.json`: Next.js, React, Drizzle ORM, Lucia Auth, oslo, and all dev tools.

**Verify it worked:**
```bash
npx next --version
# Should print: Next.js 14.x.x
```

---

## STEP 3 — Install & Login to Wrangler CLI

```bash
# Install globally (or use npx)
npm install -g wrangler

# Login to your Cloudflare account
wrangler login
```

A browser window opens → click **Allow** → you'll see "Successfully logged in" in the terminal.

**Verify:**
```bash
wrangler whoami
# Should show your Cloudflare email and account ID
```

---

## STEP 4 — Create the D1 Database

```bash
wrangler d1 create mycelium-db
```

**You'll see output like this:**
```
✅ Successfully created DB 'mycelium-db'

[[d1_databases]]
binding = "DB"
database_name = "mycelium-db"
database_id = "xxxx-xxxx-xxxx-xxxx-xxxx"   ← COPY THIS
```

**Now update `wrangler.jsonc`** — replace `<YOUR_DATABASE_ID>` with the ID you just got:

```jsonc
"d1_databases": [
  {
    "binding": "DB",
    "database_name": "mycelium-db",
    "database_id": "xxxx-xxxx-xxxx-xxxx-xxxx"   ← paste here
  }
]
```

---

## STEP 5 — Create the R2 Bucket

```bash
wrangler r2 bucket create mycelium-uploads
```

**You'll see:**
```
✅ Created bucket 'mycelium-uploads'
```

The `wrangler.jsonc` already references this bucket name, so no edits needed.

### Make R2 publicly accessible (for serving images)

1. Go to https://dash.cloudflare.com
2. Navigate to **R2 → mycelium-uploads → Settings**
3. Under **Public Access**, either:
   - **Option A:** Enable the `*.r2.dev` subdomain (easy, good for dev)
   - **Option B:** Connect a custom domain like `cdn.mycelium.store` (production)
4. Copy the public URL and update the `R2_PUBLIC_URL` in `wrangler.jsonc`

---

## STEP 6 — Generate & Apply Database Migrations

```bash
# Generate SQL migration files from your Drizzle schema
npm run db:generate
```

**You'll see** a new `drizzle/` folder with `.sql` migration files.

```bash
# Apply migrations to your LOCAL database (for development)
npm run db:migrate:local
```

**You'll see:**
```
Migrations applied:
✅ 0000_initial_migration.sql
```

```bash
# Apply migrations to your PRODUCTION D1 database
npm run db:migrate:prod
```

---

## STEP 7 — Seed Demo Data (Optional)

```bash
# Seed locally
npm run db:seed

# Seed production
npm run db:seed -- --remote
```

This creates an admin user, 6 products, 3 blog posts, and 3 hero slides.

**⚠️ Important:** The seed creates a placeholder admin user with email `admin@mycelium.store`. You should register a real admin account through the app and then update their role to `admin` via:

```bash
wrangler d1 execute mycelium-db --remote --command="UPDATE users SET role='admin' WHERE email='your-real-email@example.com'"
```

---

## STEP 8 — Set Stripe Secrets

Get your keys from https://dashboard.stripe.com/apikeys

```bash
# Your Stripe secret key (starts with sk_live_ or sk_test_)
wrangler secret put STRIPE_SECRET_KEY
# Paste your key when prompted, press Enter

# Your webhook signing secret (we'll create the webhook in Step 12)
# For now, use a test value — we'll update it later
wrangler secret put STRIPE_WEBHOOK_SECRET
# Paste whsec_... when prompted, press Enter
```

---

## STEP 9 — Test Locally

```bash
# Fast development with HMR (hot reload)
npm run dev
```

Open http://localhost:3000 — you should see the Mycelium homepage with the neumorphic design.

**For a more accurate test** (runs on actual Cloudflare Workers runtime locally):

```bash
npm run preview
```

---

## STEP 10 — Deploy to Cloudflare

```bash
npm run deploy
```

**What happens behind the scenes:**
1. `next build` compiles the Next.js app
2. `opennextjs-cloudflare build` transforms it for Workers
3. `opennextjs-cloudflare deploy` uploads to Cloudflare

**You'll see:**
```
✅ Deployed to https://mycelium.your-subdomain.workers.dev
```

**Visit that URL** — your app is now live on Cloudflare's global network.

---

## STEP 11 — Connect a Custom Domain

1. Open https://dash.cloudflare.com
2. Go to **Workers & Pages → mycelium**
3. Click **Settings → Domains & Routes**
4. Click **Add → Custom Domain**
5. Enter your domain: `mycelium.store` (or whatever you own)
6. Cloudflare automatically:
   - Creates the DNS record
   - Provisions a free TLS/SSL certificate
   - Routes traffic to your Worker

**Wait 1-2 minutes**, then visit `https://mycelium.store`.

### Update environment variables

After connecting your domain, update `wrangler.jsonc`:

```jsonc
"vars": {
  "NEXT_PUBLIC_APP_URL": "https://mycelium.store",
  "R2_PUBLIC_URL": "https://cdn.mycelium.store"
}
```

Then redeploy:
```bash
npm run deploy
```

---

## STEP 12 — Set Up Stripe Webhook

Now that you have a live URL, create the Stripe webhook:

1. Go to https://dashboard.stripe.com/webhooks
2. Click **Add endpoint**
3. Enter your URL: `https://mycelium.store/api/webhooks/stripe`
4. Select events to listen for:
   - `checkout.session.completed`
5. Click **Add endpoint**
6. Click **Reveal** next to the signing secret → copy it (starts with `whsec_`)

Now update the secret on Cloudflare:

```bash
wrangler secret put STRIPE_WEBHOOK_SECRET
# Paste the whsec_... value, press Enter
```

---

## STEP 13 — Set Up CI/CD (Optional)

For automatic deployments on every git push:

### Option A: Cloudflare Dashboard (easiest)

1. Push your code to GitHub
2. Go to **Workers & Pages → Create → Import from Git**
3. Connect your GitHub repo
4. Set build settings:
   - **Build command:** `npx opennextjs-cloudflare build`
   - **Build output directory:** `.open-next`
   - **Environment variable:** `NODE_VERSION` = `20`
5. In **Settings → Bindings**, attach:
   - D1 database → `DB` → `mycelium-db`
   - R2 bucket → `BUCKET` → `mycelium-uploads`

### Option B: GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Cloudflare
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20

      - run: npm ci

      # Apply database migrations
      - run: npx wrangler d1 migrations apply DB --remote
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CF_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CF_ACCOUNT_ID }}

      # Build and deploy
      - run: npx opennextjs-cloudflare build && npx opennextjs-cloudflare deploy
        env:
          CLOUDFLARE_API_TOKEN: ${{ secrets.CF_API_TOKEN }}
          CLOUDFLARE_ACCOUNT_ID: ${{ secrets.CF_ACCOUNT_ID }}
```

**To get the GitHub Action secrets:**

1. Go to https://dash.cloudflare.com/profile/api-tokens
2. Click **Create Token → Custom Token**
3. Permissions needed:
   - Account: Workers Scripts → Edit
   - Account: Workers R2 Storage → Edit
   - Account: D1 → Edit
4. Copy the token → add as `CF_API_TOKEN` in GitHub repo → Settings → Secrets
5. Your Account ID is on the right sidebar of the dashboard → add as `CF_ACCOUNT_ID`

---

## Verification Checklist

After deployment, verify each part works:

| Check | How to Test |
|---|---|
| Homepage loads | Visit `https://mycelium.store` |
| Products display | Go to `/products` |
| Blog posts show | Go to `/blog` |
| Hero slider works | Check homepage slider auto-rotates |
| Registration works | Create an account at `/register` |
| Login works | Sign in at `/login` |
| Cart works | Add a product, check the drawer opens |
| Checkout redirects | Click checkout → should go to Stripe |
| Admin loads | Visit `/admin` (requires admin role) |
| Admin CRUD | Create/edit/delete a blog post |
| Image upload | Upload a product image in admin |
| Comments work | Post a comment on a blog post |

---

## Troubleshooting

**"No Cloudflare runtime detected"**
→ You're running code that accesses D1/R2 outside of the Workers runtime. Make sure all server code uses `export const runtime = "edge"` and you're testing with `npm run preview`, not just `npm run dev`.

**"D1 error: no such table"**
→ Migrations haven't been applied. Run:
```bash
npm run db:migrate:local    # for local
npm run db:migrate:prod     # for production
```

**"R2: bucket not found"**
→ Check that the bucket name in `wrangler.jsonc` matches what you created:
```bash
wrangler r2 bucket list
```

**Stripe webhook returns 400**
→ The signing secret doesn't match. Re-copy from Stripe dashboard and update:
```bash
wrangler secret put STRIPE_WEBHOOK_SECRET
```

**Images not loading**
→ R2 public access isn't enabled. Go to R2 → bucket → Settings → enable public access.

**Build fails with "module not found"**
→ Run `npm install` again. Check that `tsconfig.json` has the `@/*` path alias pointing to `./src/*`.

---

## Cost Summary

| Service | Free Tier | Paid Tier |
|---|---|---|
| Workers | 100K requests/day | $5/mo → 10M requests/month |
| D1 | 5M rows read/day, 100K writes/day | $0.75/M reads, $1/M writes |
| R2 | 10GB storage, 10M reads/mo | $0.015/GB/mo storage |
| Stripe | No monthly fee | 2.9% + $0.30 per transaction |
| Custom domain | Free (if DNS on CF) | Free |
| TLS/SSL | Free | Free |

For a small store, the free tier covers everything during development and early launch.

---

## Quick Command Reference

| What | Command |
|---|---|
| Install dependencies | `npm install` |
| Start dev server | `npm run dev` |
| Preview on Workers locally | `npm run preview` |
| Deploy to production | `npm run deploy` |
| Create D1 database | `wrangler d1 create mycelium-db` |
| Create R2 bucket | `wrangler r2 bucket create mycelium-uploads` |
| Generate DB migration | `npm run db:generate` |
| Apply migration (local) | `npm run db:migrate:local` |
| Apply migration (prod) | `npm run db:migrate:prod` |
| Seed demo data | `npm run db:seed` |
| Add a secret | `wrangler secret put SECRET_NAME` |
| Check deployment logs | `wrangler tail` |
| Open DB browser | `npm run db:studio` |
| Check account | `wrangler whoami` |
