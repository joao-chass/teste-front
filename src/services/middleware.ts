import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('token')?.value;
  
  const { pathname } = request.nextUrl;
  const isLogged = !!token;
  
  if (pathname.startsWith('/produtos') && !isLogged) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  if (pathname === '/login' && isLogged) {
    return NextResponse.redirect(new URL('/produtos', request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/login', '/produtos/:path*'],
};