import { NextResponse, type NextRequest } from "next/server";
import { verifyToken, sessionCookieName } from "@/lib/auth/session";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminArea = pathname.startsWith("/admin");
  const isLoginPage = pathname === "/admin/login";

  if (!isAdminArea) {
    return NextResponse.next();
  }

  const token = request.cookies.get(sessionCookieName())?.value;
  const valid = token ? await verifyToken(token) : false;

  if (isLoginPage) {
    if (valid) {
      return NextResponse.redirect(new URL("/admin", request.url));
    }
    return NextResponse.next();
  }

  if (!valid) {
    const loginUrl = new URL("/admin/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"]
};
