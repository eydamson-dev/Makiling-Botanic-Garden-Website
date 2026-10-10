import { NextResponse } from "next/server";

// Next.js 16 "Proxy" (formerly Middleware). Optimistic auth check only: it
// looks at whether a session cookie is present. The real verification happens
// against the database in the admin pages via `requireUser()`.
export function proxy(request) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  if (!request.cookies.has("mbg_session")) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    url.search = "";
    url.searchParams.set("next", `${pathname}${search}`);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
