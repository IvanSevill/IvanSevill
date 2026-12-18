import { describe, expect, it, vi } from 'vitest'
import { fetchLiveReadme, normalizeReadmeHtml, README_CACHE_PREFIX, readmeEndpoint } from './projectReadme'

const source = { repo: 'gymhub-org/.github', path: 'profile/README.md' }

describe('normalizeReadmeHtml', () => {
  it('unwraps the GitHub article and fixes links for a foreign host', () => {
    const html = `<div id="file"><article class="markdown-body">
      <a id="user-content-intro" class="anchor" href="#intro">#</a>
      <a href="docs/a.md">doc</a> <img src="img/b.png">
      <a href="https://example.com" rel="nofollow">ext</a>
    </article></div>`
    const out = normalizeReadmeHtml(html, source)
    expect(out).not.toContain('<article')
    expect(out).toContain('href="#user-content-intro"')
    expect(out).toContain('href="https://github.com/gymhub-org/.github/blob/main/profile/docs/a.md"')
    expect(out).toContain('src="https://raw.githubusercontent.com/gymhub-org/.github/main/profile/img/b.png"')
    expect(out).toContain('<a target="_blank" rel="nofollow noopener noreferrer" href="https://example.com">')
    expect(out.match(/\brel=/g)).toHaveLength(2)
  })

  it('returns an empty string for missing input', () => {
    expect(normalizeReadmeHtml(undefined, source)).toBe('')
    expect(normalizeReadmeHtml('  ', source)).toBe('')
  })
})

describe('fetchLiveReadme', () => {
  const storage = () => {
    const data = new Map()
    return { getItem: (key) => data.get(key) ?? null, setItem: (key, value) => data.set(key, value) }
  }

  it('asks GitHub for rendered HTML and caches it for the session', async () => {
    const store = storage()
    const fetcher = vi.fn().mockResolvedValue({ ok: true, text: async () => '<article><p>Hi</p></article>' })
    expect(await fetchLiveReadme(source, store, fetcher)).toBe('<p>Hi</p>')
    expect(fetcher).toHaveBeenCalledWith(readmeEndpoint(source), { headers: { Accept: 'application/vnd.github.html' } })
    expect(store.getItem(`${README_CACHE_PREFIX}gymhub-org/.github/profile/README.md`)).toBe('<p>Hi</p>')
    expect(await fetchLiveReadme(source, store, fetcher)).toBe('<p>Hi</p>')
    expect(fetcher).toHaveBeenCalledTimes(1)
  })

  it('returns null when GitHub fails or is unreachable', async () => {
    expect(await fetchLiveReadme(source, storage(), vi.fn().mockResolvedValue({ ok: false }))).toBeNull()
    expect(await fetchLiveReadme(source, storage(), vi.fn().mockRejectedValue(new Error('offline')))).toBeNull()
  })
})
