export const dynamic = "force-dynamic";
import { getDb } from "@/lib/db";
import { products, posts, comments, users, heroSlides } from "@/db/schema";
import { eq, count } from "drizzle-orm";


async function StatCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: number | string;
  icon: string;
}) {
  return (
    <div className="neu-card p-6 flex items-center gap-5">
      <div className="w-12 h-12 rounded-full shadow-neu-inset-deep flex items-center justify-center flex-shrink-0">
        <svg
          className="w-5 h-5 text-neu-accent"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.5}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
      </div>
      <div>
        <p className="font-display font-extrabold text-2xl tracking-tight text-neu-fg">
          {value}
        </p>
        <p className="font-body text-sm text-neu-muted">{label}</p>
      </div>
    </div>
  );
}

export default async function AdminDashboard() {
  const db = await getDb();

  const [productCount] = await db
    .select({ n: count() })
    .from(products)
    .all();
  const [postCount] = await db
    .select({ n: count() })
    .from(posts)
    .all();
  const [publishedCount] = await db
    .select({ n: count() })
    .from(posts)
    .where(eq(posts.status, "published"))
    .all();
  const [commentCount] = await db
    .select({ n: count() })
    .from(comments)
    .all();
  const [userCount] = await db
    .select({ n: count() })
    .from(users)
    .all();
  const [slideCount] = await db
    .select({ n: count() })
    .from(heroSlides)
    .all();

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display font-extrabold text-2xl tracking-tight text-neu-fg">
          Dashboard
        </h1>
        <p className="font-body text-sm text-neu-muted mt-1">
          Overview of your Mycelium store.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger-children">
        <StatCard
          label="Products"
          value={productCount.n}
          icon="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
        />
        <StatCard
          label="Published Posts"
          value={publishedCount.n}
          icon="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z"
        />
        <StatCard
          label="Draft Posts"
          value={postCount.n - publishedCount.n}
          icon="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
        <StatCard
          label="Comments"
          value={commentCount.n}
          icon="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
        <StatCard
          label="Users"
          value={userCount.n}
          icon="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
        />
        <StatCard
          label="Hero Slides"
          value={slideCount.n}
          icon="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </div>
    </div>
  );
}
