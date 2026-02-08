import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  // Check for both cookie names (dev and prod)
  const sessionToken =
    request.cookies.get("__Secure-next-auth.session-token") || // Production
    request.cookies.get("next-auth.session-token");            // Development const sessionToken = request.cookies.get("next-auth.session-token");

  if (!sessionToken) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/bookmark/:path*", "/settings/:path*"],
};
