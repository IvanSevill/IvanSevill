import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import githubRepos from '../data/githubRepos.json'
import { toLanguageShares } from '../../scripts/fetch-github-repos.mjs'
import RepoCarousel from './RepoCarousel'

const sample = [{
  name: 'demo', description: 'Demo repo', url: 'https://github.com/IvanSevill/demo', homepage: null,
  topics: ['a', 'b', 'c', 'd', 'e'], languages: [{ name: 'Python', share: 80 }, { name: 'CSS', share: 20 }],
  stars: 0, archived: false, pushedAt: '2026-11-04T10:00:00Z',
}]

describe('RepoCarousel', () => {
  it('renders topics and languages read from the repository data', () => {
    const markup = renderToStaticMarkup(<RepoCarousel locale="es" repos={sample} />)
    expect(markup).toContain('href="https://github.com/IvanSevill/demo"')
    expect(markup).toContain('#a')
    expect(markup).toContain('#d')
    expect(markup).not.toContain('#e')
    expect(markup).toContain('Python <small>80%</small>')
    expect(markup).toContain('Repositorio anterior')
    expect(markup).not.toContain('main.py')
    expect(markup).not.toContain('repo-carousel__track--auto')
  })

  it('splits the card border by language share around the perimeter', () => {
    const markup = renderToStaticMarkup(<RepoCarousel repos={sample} live={false} />)
    expect(markup).toContain('class="repo-card__border"')
    expect(markup).toContain('stroke="#3572A5" stroke-dasharray="80 20" stroke-dashoffset="0"')
    expect(markup).toContain('stroke="#663399" stroke-dasharray="20 80" stroke-dashoffset="-80"')
  })

  it('fills the uncounted remainder in a neutral ink and skips the border without languages', () => {
    const partial = { ...sample[0], languages: [{ name: 'Java', share: 90 }] }
    expect(renderToStaticMarkup(<RepoCarousel repos={[partial]} live={false} />)).toContain('stroke-dasharray="10 90" stroke-dashoffset="-90"')
    const bare = { ...sample[0], languages: [] }
    expect(renderToStaticMarkup(<RepoCarousel repos={[bare]} live={false} />)).not.toContain('repo-card__border')
  })

  it('renders nothing without repositories', () => {
    expect(renderToStaticMarkup(<RepoCarousel repos={[]} />)).toBe('')
  })

  it('ships a snapshot without the portfolio or featured repositories', () => {
    const names = githubRepos.repos.map(({ name }) => name.toLowerCase())
    expect(names.length).toBeGreaterThan(0)
    for (const excluded of ['ivansevill', 'gymhub', 'quota-watch', 'aiss-miner']) {
      expect(names).not.toContain(excluded)
    }
  })
})

describe('toLanguageShares', () => {
  it('keeps the top languages as rounded percentages', () => {
    expect(toLanguageShares({ Python: 750, CSS: 200, HTML: 50 })).toEqual([
      { name: 'Python', share: 75 }, { name: 'CSS', share: 20 }, { name: 'HTML', share: 5 },
    ])
    expect(toLanguageShares({})).toEqual([])
  })
})
