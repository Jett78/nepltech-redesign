import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    const loginUrl = new URL("/admin", request.url);
    return NextResponse.redirect(loginUrl);
  }

  // valid or expired
  if (token) {
    try {
      const decoded = jwt.decode(token) as { exp?: number } | null;

      if (!decoded || !decoded.exp) {
        throw new Error("Invalid token");
      }

      const currentTime = Math.floor(Date.now() / 1000);

      // If expired → redirect to login
      if (decoded.exp < currentTime) {
        const loginUrl = new URL("/admin", request.url);
        return NextResponse.redirect(loginUrl);
      }

      // Token valid → allow access
      return NextResponse.next();
    } catch (error) {
      // If decode fails or invalid → redirect
      const loginUrl = new URL("/admin", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
