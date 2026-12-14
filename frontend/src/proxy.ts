import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  if (request.nextUrl.searchParams.get("lang") !== "kk") return NextResponse.next();
  const url = request.nextUrl.clone();
  url.pathname = "/kk" + url.pathname;
  url.searchParams.delete("lang");
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/privacy-policy", "/terms", "/company-details"],
};
