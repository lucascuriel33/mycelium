import { drizzle } from "drizzle-orm/d1";
import * as schema from "@/db/schema";
import { getCloudflareContext } from "@opennextjs/cloudflare";

export type Database = ReturnType<typeof createDb>;

export function createDb(d1: D1Database) {
  return drizzle(d1, { schema });
}

// 1. Made the function async
export async function getDb() {
  // 2. Await the context with the async flag set to true
  const ctx = await getCloudflareContext({ async: true });
  return createDb(ctx.env.DB as D1Database);
}