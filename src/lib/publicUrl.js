/**
 * Builds a URL for a file inside /public that stays correct under the
 * GitHub Pages base path (e.g. "/my-portfolio/").
 */
export function publicUrl(path = "") {
  const base = import.meta.env.BASE_URL || "/";
  return `${base}${String(path).replace(/^\/+/, "")}`;
}
