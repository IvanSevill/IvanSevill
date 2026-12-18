// GitHub-rendered README for project pages that declare `readme: { repo, path }`.
// Shared by the build script (scripts/fetch-project-readmes.mjs) and the live refresh in the page.
export const README_CACHE_PREFIX = 'portfolio:readme:v1:'
export const RENDERED_HTML = 'application/vnd.github.html'

export const readmeEndpoint = ({ repo, path }) => `https://api.github.com/repos/${repo}/contents/${path}`
export const readmeSourceUrl = ({ repo, path, branch = 'main' }) => `https://github.com/${repo}/blob/${branch}/${path}`

const ABSOLUTE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i

// GitHub returns HTML sanitised by its own pipeline; this only unwraps it and fixes links for a foreign host:
// relative paths point at the repository, in-page anchors at the `user-content-` ids GitHub generates.
export function normalizeReadmeHtml(html, { repo, path, branch = 'main' }) {
  if (typeof html !== 'string' || !html.trim()) return ''
  const article = html.match(/<article[^>]*>([\s\S]*)<\/article>/i)
  const body = article ? article[1] : html
  const directory = path.includes('/') ? path.slice(0, path.lastIndexOf('/') + 1) : ''
  const blobBase = `https://github.com/${repo}/blob/${branch}/${directory}`
  const rawBase = `https://raw.githubusercontent.com/${repo}/${branch}/${directory}`

  return body
    .replace(/\shref="#(?!user-content-)([^"]+)"/g, ' href="#user-content-$1"')
    .replace(/\s(href|src)="([^"]+)"/g, (match, attribute, value) => {
      if (ABSOLUTE.test(value)) return match
      const base = attribute === 'src' ? rawBase : blobBase
      return ` ${attribute}="${new URL(value, base).href}"`
    })
    .replace(/<a (?![^>]*\btarget=)([^>]*\bhref="https?:[^"]*"[^>]*)>/g, (match, attributes) => (
      `<a target="_blank" rel="nofollow noopener noreferrer" ${attributes.replace(/\s*\brel="[^"]*"/g, '').trim()}>`
    ))
    .trim()
}

// Fetches the rendered README once per browser session. Returns null on any failure (offline, rate limit).
export async function fetchLiveReadme(readme, storage = globalThis.sessionStorage, fetcher = globalThis.fetch) {
  const key = `${README_CACHE_PREFIX}${readme.repo}/${readme.path}`
  try {
    const cached = storage?.getItem(key)
    if (cached) return cached
  } catch { /* ignore unreadable cache */ }
  try {
    const response = await fetcher(readmeEndpoint(readme), { headers: { Accept: RENDERED_HTML } })
    if (!response.ok) return null
    const html = normalizeReadmeHtml(await response.text(), readme)
    if (!html) return null
    try { storage?.setItem(key, html) } catch { /* storage full or blocked */ }
    return html
  } catch {
    return null
  }
}
