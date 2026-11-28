import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.delete("x-credfacil-falha-layout");

  if (
    process.env.NEXT_PUBLIC_ENABLE_FAILURE_TESTS === "true" &&
    request.nextUrl.pathname === "/testes" &&
    request.nextUrl.searchParams.get("falha") === "layout"
  ) {
    requestHeaders.set("x-credfacil-falha-layout", "1");
  }

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: [
    "/testes",
    { source: "/:path*", has: [{ type: "header", key: "x-credfacil-falha-layout" }] },
  ],
};
