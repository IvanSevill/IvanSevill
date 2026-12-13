import { GITHUB_OWNER, isVisibleRepo } from './repoFilters.js'

export const LIVE_ENDPOINT = `https://api.github.com/users/${GITHUB_OWNER}/repos?per_page=100&sort=pushed`
export const CACHE_KEY = 'portfolio:github-repos:v1'

// Merges the live GitHub listing over the build-time snapshot.
// Live data wins for count, order, description, topics and new repositories;
// languages come from the snapshot when known, otherwise from the primary language.
export function mergeLiveRepos(snapshotRepos, liveRepos, featuredNames = new Set()) {
  if (!Array.isArray(liveRepos)) return snapshotRepos
  const known = new Map(snapshotRepos.map((repo) => [repo.name.toLowerCase(), repo]))
  return liveRepos
    .filter((repo) => repo && typeof repo.name === 'string' && isVisibleRepo(repo, featuredNames))
    .map((repo) => {
      const snap = known.get(repo.name.toLowerCase())
      const fallbackLanguages = repo.language ? [{ name: repo.language, share: 100 }] : []
      return {
        name: repo.name,
        description: repo.description ?? '',
        url: repo.html_url,
        homepage: repo.homepage || null,
        topics: repo.topics ?? [],
        languages: snap?.languages?.length ? snap.languages : fallbackLanguages,
        stars: repo.stargazers_count ?? 0,
        archived: Boolean(repo.archived),
        pushedAt: repo.pushed_at,
      }
    })
    .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
}

// Fetches the listing once per browser session. Returns null on any failure (offline, rate limit).
export async function fetchLiveRepos(storage = globalThis.sessionStorage, fetcher = globalThis.fetch) {
  try {
    const cached = storage?.getItem(CACHE_KEY)
    if (cached) return JSON.parse(cached)
  } catch { /* ignore unreadable cache */ }
  try {
    const response = await fetcher(LIVE_ENDPOINT, { headers: { Accept: 'application/vnd.github+json' } })
    if (!response.ok) return null
    const data = await response.json()
    if (!Array.isArray(data)) return null
    try { storage?.setItem(CACHE_KEY, JSON.stringify(data)) } catch { /* storage full or blocked */ }
    return data
  } catch {
    return null
  }
}

export function prefersReducedMotion(matchMedia = globalThis.matchMedia) {
  return typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches
}

export const socialPreviewUrl = (name) => `https://opengraph.githubassets.com/portfolio/${GITHUB_OWNER}/${name}`
