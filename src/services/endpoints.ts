/** Cartographie des endpoints — un seul endroit à maintenir côté backend. */
export const ENDPOINTS = {
  crus: "/crus",
  cru: (slug: string) => `/crus/${slug}`,
  journal: "/journal",
} as const;
