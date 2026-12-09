import { NextRequest, NextResponse } from "next/server";
import {
  allowedHomePath,
  canAccessPath,
  isRoleAllowed,
} from "@/constants/roles";

const PRICING_PATH = "/authpricing";
const PRICING_REALM = "Nepal Tech Pricing";
const PRICING_COOKIE = "pricing_access_token";
const PRICING_SESSION_SECONDS = 24 * 60 * 60;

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

async function postToPricingApi(apiBase: string, path: string, body: unknown) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3000);
  try {
    const res = await fetch(`${apiBase}${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
    const data = await res.json().catch(() => null);
    return { status: res.status, data };
  } finally {
    clearTimeout(timeout);
  }
}

async function handlePricingAuth(req: NextRequest) {
  const apiBase =
    process.env.NEXT_PUBLIC_SERVER_API || "http://localhost:3005/v1";

  try {
    // A login stays valid for 24 hours via this cookie — check it first
    // so the visitor is not asked for the password again.
    const sessionToken = req.cookies.get(PRICING_COOKIE)?.value;
    if (sessionToken) {
      const { status, data } = await postToPricingApi(
        apiBase,
        "/pricing-access/verify-pricing-token",
        { token: sessionToken }
      );
      if (status !== 404) {
        const result = data?.pricingAccess ?? data;
        if (!result?.configured || result.valid) {
          return NextResponse.next();
        }
        // Session expired or password changed — fall through to login.
      }
    }

    const { username, password } = parseBasicAuth(req);
    const { status, data } = await postToPricingApi(
      apiBase,
      "/pricing-access/verify-pricing-access",
      { username, password }
    );

    // Backend not deployed yet — leave the page as it is today.
    if (status === 404) {
      return NextResponse.next();
    }

    const result = data?.pricingAccess ?? data;

    // No credentials saved in the dashboard yet — gate stays off.
    if (!result?.configured) {
      return NextResponse.next();
    }

    if (result.valid) {
      const response = NextResponse.next();
      if (result.token) {
        response.cookies.set(PRICING_COOKIE, result.token, {
          httpOnly: true,
          sameSite: "lax",
          secure: req.nextUrl.protocol === "https:",
          path: "/",
          maxAge: PRICING_SESSION_SECONDS,
        });
      }
      return response;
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
  matcher: ["/dashboard/:path*", "/authpricing", "/authpricing/:path*"],
};
