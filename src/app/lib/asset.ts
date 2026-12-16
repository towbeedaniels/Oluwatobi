// Resolve a file in public/ against Vite's base, so it works at a domain root
// (Freebuff preview) or a subpath (GitHub Pages).
export function asset(path: string) {
  return `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`
}
