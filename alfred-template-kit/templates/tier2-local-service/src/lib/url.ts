/**
 * Canonical URL for Open Graph / link previews.
 * Must be the stable link you share (e.g. YOUR-SITE.vercel.app).
 * Do NOT use VERCEL_URL — it changes every deploy and breaks Facebook previews.
 */
export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;

  return "https://YOUR-SITE.vercel.app";
}
