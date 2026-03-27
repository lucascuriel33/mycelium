import { NextRequest, NextResponse } from "next/server";


export const config = {
  matcher: ["/admin/:path*", "/login", "/register"],
};

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const sessionCookie = req.cookies.get("session")?.value;

  // ── Admin routes: require session ────────────────────────
  if (pathname.startsWith("/admin")) {
    if (!sessionCookie) {
      const loginUrl = new URL("/login", req.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }
    // Note: role check happens in the admin layout (server-side).
    // Middleware only checks for presence of session cookie.
    return NextResponse.next();
  }

  // ── Auth pages: redirect to home if already logged in ────
  if (pathname === "/login" || pathname === "/register") {
    if (sessionCookie) {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }

  return NextResponse.next();
}
