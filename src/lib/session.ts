import { cookies } from "next/headers";
import { getAuth } from "@/lib/auth";
import type { User, Session } from "lucia";

// ── Validate Session ───────────────────────────────────────
export async function validateRequest(): Promise<{
  user: User;
  session: Session;
} | null> {
  // 1. ADD AWAIT HERE:
  const auth = await getAuth(); 
  
  const cookieStore = await cookies();
  const sessionId = cookieStore.get(auth.sessionCookieName)?.value ?? null;

  if (!sessionId) return null;

  const result = await auth.validateSession(sessionId);

  if (!result.session) {
    const blankCookie = auth.createBlankSessionCookie();
    cookieStore.set(blankCookie.name, blankCookie.value, blankCookie.attributes);
    return null;
  }

  if (result.session.fresh) {
    const sessionCookie = auth.createSessionCookie(result.session.id);
    cookieStore.set(
      sessionCookie.name,
      sessionCookie.value,
      sessionCookie.attributes
    );
  }

  return { user: result.user, session: result.session };
}

// ── Require Auth ───────────────────────────────────────────
export async function requireAuth() {
  const result = await validateRequest();
  if (!result) {
    throw new Response(null, {
      status: 302,
      headers: { Location: "/login" },
    });
  }
  return result;
}

// ── Require Admin ──────────────────────────────────────────
export async function requireAdmin() {
  const result = await requireAuth();
  if (result.user.role !== "admin") {
    throw new Response("Forbidden", { status: 403 });
  }
  return result;
}