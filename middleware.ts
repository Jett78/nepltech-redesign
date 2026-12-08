import { NextRequest, NextResponse } from "next/server";
import {
  allowedHomePath,
  canAccessPath,
  isRoleAllowed,
} from "@/constants/roles";

const PRICING_PATH = "/pricing";
const PRICING_REALM = "Nepal Tech Pricing";

function isPricingPath(pathname: string) {
  return pathname === PRICING_PATH || pathname.startsWith(`${PRICING_PATH}/`);
}

function isDashboardPath(pathname: string) {
  return pathname === "/dashboard" || pathname.startsWith("/dashboard/");
}

function decodeBasicAuth(value: string) {
  try {
    const binary = atob(value);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  } catch {
    return null;
  }
}

function parseBasicAuth(req: NextRequest) {
  const authorization = req.headers.get("authorization");
  if (!authorization?.startsWith("Basic ")) {
    return { username: "", password: "" };
  }

  const decoded = decodeBasicAuth(authorization.slice("Basic ".length));
  if (!decoded) {
    return { username: "", password: "" };
  }

  const separator = decoded.indexOf(":");
  if (separator === -1) {
    return { username: decoded, password: "" };
  }

  return {
    username: decoded.slice(0, separator),
    password: decoded.slice(separator + 1),
  };
}

function pricingUnauthorized() {
  return new NextResponse("Authentication required", {
    status: 401,
    headers: {
      "WWW-Authenticate": `Basic realm="${PRICING_REALM}", charset="UTF-8"`,
    },
  });
}

async function handlePricingAuth(req: NextRequest) {
  const apiBase =
    process.env.NEXT_PUBLIC_SERVER_API || "http://localhost:3005/v1";
  const { username, password } = parseBasicAuth(req);

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);

    const res = await fetch(
      `${apiBase}/pricing-access/verify-pricing-access`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
        signal: controller.signal,
      }
    );
    clearTimeout(timeout);

    // Backend not deployed yet — leave the page as it is today.
    if (res.status === 404) {
      return NextResponse.next();
    }

    const data = await res.json().catch(() => null);
    const result = data?.pricingAccess ?? data;

    // No credentials saved in the dashboard yet — gate stays off.
    if (!result?.configured) {
      return NextResponse.next();
    }

    if (result.valid) {
      return NextResponse.next();
    }

    return pricingUnauthorized();
  } catch {
    // Backend unreachable — never lock the page because of it.
    return NextResponse.next();
  }
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (isPricingPath(pathname)) {
    return handlePricingAuth(req);
  }

  if (!isDashboardPath(pathname)) {
    return NextResponse.next();
  }

  const token = req.cookies.get("token")?.value;
  const role = req.cookies.get("role")?.value;

  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  if (!role) {
    return NextResponse.next();
  }

  if (!isRoleAllowed(role)) {
    const url = req.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  if (!canAccessPath(role, pathname)) {
    const url = req.nextUrl.clone();
    url.pathname = allowedHomePath(role);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/pricing", "/pricing/:path*"],
};
