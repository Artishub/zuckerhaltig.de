// Filter, comparison, and dynamic OpenGraph image routes have no standalone search value;
// keep them out of the index while letting crawlers follow links.
export function isNoindexUrl(pathname: string, search: string) {
  if (pathname === "/opengraph-image" || pathname.endsWith("/opengraph-image")) return true;
  if (pathname === "/de/getraenke/vergleich" || pathname.startsWith("/de/getraenke/vergleich/")) return true;
  return pathname === "/de/getraenke" && search.length > 1;
}
