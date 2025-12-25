import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';

const routeRoles: Record<string, string[]> = {
  "/bugs": ["1430984999456215372", "1430985067294883941", "1430985519722139792"],
  "/updates": ["1430984999456215372", "1430985067294883941", "1430985519722139792"],
  "/player-logs": ["1430984999456215372", "1430985169166270494", "1430985284560097392"],
  "/server-logs": ["1430984999456215372", "1430985067294883941", "1430985169166270494", "1430985519722139792"],
  "/chat-logs": ["1430984999456215372", "1430985169166270494", "1430985284560097392"],
  "/server-analytics": ["1430984999456215372"],
};

export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const path = req.nextUrl.pathname;

  // If the route is protected
  const matchedRoute = Object.keys(routeRoles).find(route => path.startsWith(route));

  if (!matchedRoute) {
    // Not a protected route → allow
    return NextResponse.next();
  }

  // Not logged in → redirect
  if (!token) {
    const url = req.nextUrl.clone();
    url.pathname = '/unauthorized';
    return NextResponse.redirect(url);
  }

  // Logged in → check roles
  const requiredRoles = routeRoles[matchedRoute];
  const userRoles = Array.isArray(token.roles) ? token.roles : [];
  const hasAccess = requiredRoles.some(role => userRoles.includes(role));

  if (!hasAccess) {
    const url = req.nextUrl.clone();
    url.pathname = '/unauthorized';
    return NextResponse.redirect(url);
  }

  // User has access → allow
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/bugs/:path*',
    '/updates/:path*',
    '/player-logs/:path*',
    '/server-logs/:path*',
    '/chat-logs/:path*',
    '/server-analytics/:path*'
  ],
};
