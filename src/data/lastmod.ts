// Real last-modified dates for the sitemap (and BlogPosting dateModified),
// taken from the commits that changed each page's main content. One fixed
// date for every URL told Google nothing had changed since July 2026.
//   2026-10-17  a3dcbdf  every indexable page brought to ten FAQs
//   2026-11-02  d0619c7  city pages: per-sticker price wording
//   2026-11-08  e931c3a  product pages: minimum-order wording
//   2026-12-04  index fix: thin product, city and blog pages rewritten
//   2026-12-04  US spelling: "Personalized" product names (2 products + pages that list them)
export const FAQ_PASS = '2026-10-17';
export const CITY_DEFAULT = '2026-11-02';
export const PRODUCT_DEFAULT = '2026-11-08';
export const INDEX_FIX = '2026-12-04';

export const LASTMOD_BY_PATH: Record<string, string> = {
  '/locations/': INDEX_FIX,
  '/holographic-die-cut-stickers/': INDEX_FIX,
  '/transfer-stickers/': INDEX_FIX,
  '/pro-cut-vinyl-stickers/': INDEX_FIX,
  '/locations/texas/austin/': INDEX_FIX,
  '/locations/texas/houston/': INDEX_FIX,
  '/locations/texas/dallas/': INDEX_FIX,
  '/locations/new-york/new-york-city/': INDEX_FIX,
  '/locations/new-york/brooklyn/': INDEX_FIX,
  '/locations/florida/miami/': INDEX_FIX,
  '/locations/illinois/chicago/': INDEX_FIX,
  '/locations/illinois/bloomington/': INDEX_FIX,
  '/georgia-custom-stickers/atlanta/': INDEX_FIX,
  '/georgia-custom-stickers/savannah/': INDEX_FIX,
  '/blog/how-to-choose-the-right-sticker-material/': INDEX_FIX,
  '/blog/die-cut-vs-kiss-cut-stickers/': INDEX_FIX,
  '/blog/custom-stickers-for-product-packaging-and-branding/': INDEX_FIX,
  '/blog/sticker-finishes-glossy-matte-and-holographic/': INDEX_FIX,
  '/bakery-stickers/': INDEX_FIX,
  '/cake-stickers/': INDEX_FIX,
  '/christmas-candy-stickers/': INDEX_FIX,
  '/burger-branding-stickers/': INDEX_FIX,
  '/sitemap-page/': INDEX_FIX,
};

export function lastmodFor(path: string, fallback: string): string {
  return LASTMOD_BY_PATH[path] ?? fallback;
}

export function later(a: string, b: string): string {
  return a > b ? a : b;
}
