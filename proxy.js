import { NextResponse } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

// Fast first gate: no session cookie -> go to login and come back after.
// (Role checks happen in the dashboard layouts and, for real, on the Express server.)
export function proxy(request) {
  if (!getSessionCookie(request)) {
    const url = new URL("/login", request.url);
    url.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*", "/profile/:path*", "/checkout/:path*", "/wishlist/:path*"] };
