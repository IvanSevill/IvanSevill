import { describe, expect, it } from 'vitest'
import { EXCLUDED_REPOS, isVisibleRepo } from './repoFilters'
import { CACHE_KEY, fetchLiveRepos, mergeLiveRepos, prefersReducedMotion, socialPreviewUrl } from './liveRepos'

const live = (name, extra = {}) => ({
  name, description: `${name} desc`, html_url: `https://github.com/IvanSevill/${name}`, homepage: '',
  topics: ['x'], language: 'Go', stargazers_count: 2, archived: false, fork: false, private: false,
  pushed_at: '2026-12-01T00:00:00Z', ...extra,
})
const snapshot = [{
  name: 'old', description: 'stale', url: 'u', homepage: null, topics: [],
  languages: [{ name: 'Python', share: 90 }], stars: 0, archived: false, pushedAt: '2026-01-01T00:00:00Z',
}]

describe('exclusions', () => {
  it('hides profile, retired, forks, private and featured repositories', () => {
    expect([...EXCLUDED_REPOS]).toEqual(expect.arrayContaining(['ivansevill', 'kaiprompt']))
    expect(isVisibleRepo(live('IvanSevill'))).toBe(false)
    expect(isVisibleRepo(live('Kaiprompt'))).toBe(false)
    expect(isVisibleRepo(live('a', { fork: true }))).toBe(false)
    expect(isVisibleRepo(live('a', { private: true }))).toBe(false)
    expect(isVisibleRepo(live('GymHub'), new Set(['gymhub']))).toBe(false)
    expect(isVisibleRepo(live('fine'))).toBe(true)
  })
})

describe('mergeLiveRepos', () => {
  it('uses live count, order and text, keeps snapshot languages, falls back to primary language', () => {
    const merged = mergeLiveRepos(snapshot, [
      live('fresh', { pushed_at: '2026-12-10T00:00:00Z' }),
      live('old', { description: 'updated', pushed_at: '2026-06-01T00:00:00Z' }),
      live('ivansevill'),
      live('GymHub'),
    ], new Set(['gymhub']))
    expect(merged.map((r) => r.name)).toEqual(['fresh', 'old'])
    expect(merged[0].languages).toEqual([{ name: 'Go', share: 100 }])
    expect(merged[1].languages).toEqual([{ name: 'Python', share: 90 }])
    expect(merged[1].description).toBe('updated')
  })

  it('returns the snapshot when live data is invalid', () => {
    expect(mergeLiveRepos(snapshot, null)).toBe(snapshot)
  })
})

describe('fetchLiveRepos', () => {
  const store = () => { const m = new Map(); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) } }

  it('caches the response in session storage', async () => {
    const storage = store()
    let calls = 0
    const fetcher = async () => { calls += 1; return { ok: true, json: async () => [live('a')] } }
    expect(await fetchLiveRepos(storage, fetcher)).toHaveLength(1)
    expect(storage.getItem(CACHE_KEY)).toBeTruthy()
    await fetchLiveRepos(storage, fetcher)
    expect(calls).toBe(1)
  })

  it('returns null when rate limited or offline', async () => {
    expect(await fetchLiveRepos(store(), async () => ({ ok: false }))).toBeNull()
    expect(await fetchLiveRepos(store(), async () => { throw new Error('offline') })).toBeNull()
  })
})

describe('motion and images', () => {
  it('disables auto-scroll when reduced motion is requested', () => {
    expect(prefersReducedMotion(() => ({ matches: true }))).toBe(true)
    expect(prefersReducedMotion(() => ({ matches: false }))).toBe(false)
    expect(prefersReducedMotion(undefined)).toBe(false)
  })

  it('builds the GitHub social preview url', () => {
    expect(socialPreviewUrl('demo')).toBe('https://opengraph.githubassets.com/portfolio/IvanSevill/demo')
  })
})
