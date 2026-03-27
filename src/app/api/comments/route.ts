import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { comments, users } from "@/db/schema";
import { eq, desc } from "drizzle-orm";
import { validateRequest } from "@/lib/session";


export async function GET(req: NextRequest) {
  const postId = new URL(req.url).searchParams.get("postId");
  if (!postId) return NextResponse.json({ error: "postId required" }, { status: 400 });

  const db = await getDb();
  const result = await db
    .select({ id: comments.id, body: comments.body, createdAt: comments.createdAt,
      authorId: comments.authorId, authorName: users.name, authorImage: users.image })
    .from(comments)
    .leftJoin(users, eq(comments.authorId, users.id))
    .where(eq(comments.postId, postId))
    .orderBy(desc(comments.createdAt))
    .all();

  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const session = await validateRequest();
  if (!session) return NextResponse.json({ error: "Authentication required." }, { status: 401 });

  const body = (await req.json()) as Record<string, any>;
  if (!body.postId || !body.body?.trim()) {
    return NextResponse.json({ error: "postId and body required." }, { status: 400 });
  }

  const db = await getDb();
  const id = crypto.randomUUID();
  await db.insert(comments).values({ id, postId: body.postId, body: body.body.trim(), authorId: session.user.id });
  return NextResponse.json({ success: true, id }, { status: 201 });
}
