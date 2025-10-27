import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const host = request.headers.get("host") || "";

  // Match subdomains of localhost, allow optional port (e.g. "app.localhost" or "app.localhost:3000")
  const subdomainMatch = host.match(/^([^.]+)\.localhost(?:\:\d+)?$/);

  if (!subdomainMatch) {
    return NextResponse.json(
      { error: "Invalid domain format" },
      { status: 400 }
    );
  }

  const subdomain = subdomainMatch[1];

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-subdomain", subdomain);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
