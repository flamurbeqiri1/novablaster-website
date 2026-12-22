export const NEW_SITE_ORIGIN = "https://novashooter-website.vercel.app";

export const LEGACY_REDIRECTS = [
  { source: "/", destination: `${NEW_SITE_ORIGIN}/`, permanent: true },
  { source: "/privacy", destination: `${NEW_SITE_ORIGIN}/privacy`, permanent: true },
  { source: "/support", destination: `${NEW_SITE_ORIGIN}/support`, permanent: true },
  {
    source: "/((?!api/).*)",
    destination: `${NEW_SITE_ORIGIN}/$1`,
    permanent: true,
  },
] as const;

export function destinationForLegacyPath(pathname: string): string | null {
  if (pathname === "/api" || pathname.startsWith("/api/")) {
    return null;
  }
  if (pathname === "/") {
    return `${NEW_SITE_ORIGIN}/`;
  }
  return `${NEW_SITE_ORIGIN}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}
