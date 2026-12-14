import { NextRequest, NextResponse } from "next/server";
import { SITE_ALIASES, SITE_HOST } from "@/lib/site";

export function middleware(request: NextRequest) {
  if (!SITE_ALIASES.has(request.nextUrl.hostname)) {
    return NextResponse.next();
  }

  const destination = request.nextUrl.clone();
  destination.hostname = SITE_HOST;
  destination.protocol = "https:";
  destination.port = "";

  return NextResponse.redirect(destination, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)"],
};
