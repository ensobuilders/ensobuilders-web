/** English-only at launch. Swedish (/sv) is phase 2 — see 00_ENSO_BRAND_CORE. */
export const routes = {
  home: '/',
  renovations: '/whole-home-renovation',
  comfort: '/year-round-comfort',
  outdoor: '/outdoor-living',
  method: '/how-we-work',
  partners: '/partners',
  enquiry: '/enquiry',
  thanks: '/enquiry/thank-you',
  legal: '/legal-notice',
  privacy: '/privacy-policy',
} as const;
export type RouteKey = keyof typeof routes;
