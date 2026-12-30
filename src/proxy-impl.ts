import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';
import { getRouteConfig } from './lib/auth/arboristConfig';
import { getLoginStatus, type LoginStatus } from './lib/auth/getLoginStatus';
import { fetchArboristMapping } from './lib/auth/fetchAuthz';
import type { AuthorizedRoutesConfig } from '@gen3/frontend/server';
import {
  checkRuleAccess,
  getAccessToken,
  resolveRoute,
} from '@gen3/frontend/server';

type RouteRule = AuthorizedRoutesConfig['routes'][string];

function isLoggedIn(loginStatus: LoginStatus) {
  return loginStatus.status === 'issued';
}

export async function proxy(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const { routes: routeConfig } = await getRouteConfig();
  const rule = resolveRoute(routeConfig, pathname);
  const loginStatus = await getLoginStatus(req.headers.get('Cookie') || '');
  const loggedIn = isLoggedIn(loginStatus);

  // Logged in users have no reason to see the Login page: send them to the data.
  if (pathname === '/Login') {
    if (loggedIn) {
      return NextResponse.redirect(new URL('/Discovery', req.url));
    } else {
      return NextResponse.next();
    }
  }

  // The landing page (The Lamp, src/pages/index.tsx) is public.
  if (pathname === '/') {
    return NextResponse.next();
  }

  // Public route: not listed in Arborist config
  if (!rule) {
    return NextResponse.next();
  }

  // "notFound": true in authz.json switches a page off, signed in or not. The "*" rule also has
  // "loginRequired": true, as the build only lets the proxy see every page with that setting
  // (scanSitePaths of @gen3/toolsff).
  if ((rule as RouteRule & { notFound?: boolean }).notFound) {
    const notFoundUrl = req.nextUrl.clone();
    notFoundUrl.pathname = '/404';
    return NextResponse.rewrite(notFoundUrl, { status: 404 });
  }

  const needsAuthz = Array.isArray(rule.authz) && rule.authz.length > 0;

  // Only hit Arborist when the route actually has authz entries. The cached
  // mapping is enough here: services re-check on every request.
  let mapping;
  if (needsAuthz && loggedIn) {
    const token = getAccessToken(req.headers.get('Cookie') || '') ?? null;
    mapping = await fetchArboristMapping(
      token,
      process.env.NODE_ENV === 'production',
    );
  }

  const access = checkRuleAccess(rule, { isLoggedIn: loggedIn, mapping });

  if (access === 'allowed') {
    return NextResponse.next();
  }

  if (access === 'loginRequired') {
    const loginUrl = req.nextUrl.clone();
    loginUrl.pathname = '/Login';
    loginUrl.searchParams.set('referer', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // forbidden: logged in but lacks the required service/method on the resource
  if (rule.redirect403) {
    return NextResponse.redirect(new URL(rule.redirect403, req.url));
  }
  const forbiddenUrl = req.nextUrl.clone();
  forbiddenUrl.pathname = '/403';
  return NextResponse.rewrite(forbiddenUrl);
}
