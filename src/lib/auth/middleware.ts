import { NextRequest, NextResponse } from 'next/server';
import { isValidSession } from './session';

export async function requireAuth(request: NextRequest): Promise<NextResponse | null> {
  const isValid = await isValidSession();

  if (!isValid) {
    const loginUrl = new URL('/admin/login', request.url);
    loginUrl.searchParams.set('redirect', request.nextUrl.pathname);
    return NextResponse.redirect(loginUrl);
  }

  return null;
}

export function assertAuth(): void {
  // This is a placeholder for use in API routes
  // In API routes, you'll call getSession() directly
}
