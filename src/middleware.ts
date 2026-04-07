import { NextRequest, NextResponse } from 'next/server';

const SESSION_COOKIE_NAME = 'portfolio_session';
const LOGIN_PATH = '/admin/login';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const hasSessionCookie = !!request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const isLoginPage = pathname === LOGIN_PATH;

  // Forward pathname so server components can read it
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);

  // If accessing admin routes (excluding login) without session cookie, redirect to login
  if (pathname.startsWith('/admin') && !isLoginPage && !hasSessionCookie) {
    const loginUrl = new URL(LOGIN_PATH, request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Don't redirect from login page even with cookie - the login page will
  // validate the session and redirect if it's actually valid, or clear if invalid
  // This prevents redirect loops when users have expired session cookies

  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/admin/:path*'],
};
