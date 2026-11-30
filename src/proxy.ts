import { NextResponse, type NextRequest } from "next/server";

const actions: Record<string, string[]> = {
  "/login": ["POST"], "/logout": ["POST"], "/register": ["POST"],
  "/account": ["PUT", "PATCH", "POST"], "/personal-info": ["PUT", "PATCH", "POST"],
  "/change-password": ["PUT", "POST"], "/password/email": ["POST"],
  "/password/reset": ["POST"], "/password/confirm": ["POST"],
  "/email/verification-notification": ["POST"],
};

const backendPath = /^\/(?:(?:api|oauth|web3)(?:\/|$)|sanctum\/csrf-cookie$|storage\/[^/]+\/[^/]+$|email\/verify\/[^/]+\/[^/]+$)/;

export function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  if (!backendPath.test(pathname) && !actions[pathname]?.includes(request.method)) {
    return NextResponse.next();
  }

  const apiOrigin = process.env.API_ORIGIN ??
    (process.env.NODE_ENV === "development" ? "http://127.0.0.1:8080" : "");
  let destination: URL;
  try {
    destination = new URL(apiOrigin);
    if (
      !["http:", "https:"].includes(destination.protocol) ||
      destination.username || destination.password ||
      destination.pathname !== "/" || destination.search || destination.hash
    ) {
      throw new Error("API_ORIGIN must be an HTTP(S) origin");
    }
  } catch {
    console.error("API request could not be proxied. Set API_ORIGIN to a reachable HTTP(S) origin.");
    return NextResponse.json({ message: "Service unavailable." }, { status: 503 });
  }

  destination.pathname = pathname;
  destination.search = search;
  return NextResponse.rewrite(destination);
}

export const config = {
  matcher: [
    "/api/:path*", "/oauth/:path*", "/web3/:path*", "/sanctum/csrf-cookie",
    "/storage/:media/:filename", "/email/verify/:id/:hash",
    "/login", "/logout", "/register", "/account", "/personal-info",
    "/change-password", "/password/email", "/password/reset", "/password/confirm",
    "/email/verification-notification",
  ],
};
