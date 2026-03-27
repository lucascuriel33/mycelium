import { NextResponse } from "next/server";
import { getAuth } from "@/lib/auth";
import { validateRequest } from "@/lib/session";


export async function POST() {
  const result = await validateRequest();
  if (!result) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const auth = getAuth();
  await auth.invalidateSession(result.session.id);
  const blankCookie = auth.createBlankSessionCookie();

  return NextResponse.json({ success: true }, { headers: { "Set-Cookie": blankCookie.serialize() } });
}
