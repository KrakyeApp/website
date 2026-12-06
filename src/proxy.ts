import { NextResponse, type NextRequest } from 'next/server';

/**
 * Maintenance mode. With MAINTENANCE_MODE=on, every page shows the "back after the bell" page
 * with a 503 status, so search engines know it's temporary. Turn it off (or unset it) to reopen.
 */
export function proxy(request: NextRequest) {
  if (process.env.MAINTENANCE_MODE !== 'on' || request.nextUrl.pathname === '/maintenance') {
    return NextResponse.next();
  }
  const url = request.nextUrl.clone();
  url.pathname = '/maintenance';
  url.search = '';
  return NextResponse.rewrite(url, { status: 503, headers: { 'Retry-After': '600' } });
}

export const config = {
  // Everything except Next's own files and images.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|ico|webp)$).*)'],
};
