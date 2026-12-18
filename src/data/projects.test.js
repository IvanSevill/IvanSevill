import { existsSync, readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import snapshots from './projectSnapshots.json'
import {
  FEATURED_PROJECT_SLUGS,
  FEATURED_REPO_NAMES,
  featuredProjects,
  getLocalizedProject,
  getProjectBySlug,
  hasProjectPage,
  projectPath,
} from './projects'

describe('featured project config', () => {
  it('uses unique slugs and an existing hand-picked image for every entry', () => {
    expect(new Set(FEATURED_PROJECT_SLUGS).size).toBe(featuredProjects.length)
    for (const project of featuredProjects) {
      expect(existsSync(new URL(`../../public${project.image.src}`, import.meta.url))).toBe(true)
      expect(project.image.alt.en).toBeTruthy()
      expect(project.image.alt.es).toBeTruthy()
    }
  })

  it.each(['en', 'es'])('gives every card a description and tags in %s', (language) => {
    for (const project of featuredProjects) {
      const localized = getLocalizedProject(project, language, snapshots)
      expect(localized.summary).toBeTruthy()
      expect(localized.tags.length).toBeGreaterThan(0)
      expect(localized.image.alt).toBe(project.image.alt[language])
    }
  })

  it('takes description and topics from the GitHub snapshot unless the entry overrides them', () => {
    const fake = { slug: 'demo', repo: 'IvanSevill/demo', image: { src: '/x.webp', alt: { en: 'x', es: 'x' } } }
    const snapshot = { demo: { description: 'From GitHub', topics: ['cli'], html: '<p>hi</p>' } }
    expect(getLocalizedProject(fake, 'es', snapshot)).toMatchObject({
      name: 'demo', summary: 'From GitHub', tags: ['cli'], readmeHtml: '<p>hi</p>',
      links: { github: undefined }, hasPage: true,
    })
    const published = { demo: { ...snapshot.demo, public: true, branch: 'master' } }
    expect(getLocalizedProject(fake, 'es', published)).toMatchObject({
      links: { github: 'https://github.com/IvanSevill/demo' }, readmeBranch: 'master',
    })
    const overridden = { ...fake, description: { en: 'Mine', es: 'Mío' }, tags: ['own'] }
    expect(getLocalizedProject(overridden, 'es', snapshot)).toMatchObject({ summary: 'Mío', tags: ['own'] })
  })

  it('points GymHub at the organization and renders its profile README', () => {
    const gymhub = getLocalizedProject(getProjectBySlug('gymhub'), 'en', snapshots)
    expect(gymhub.links.github).toBe('https://github.com/gymhub-org')
    expect(gymhub.readme).toBe('profile/README.md')
    expect(gymhub.readmeHtml).toContain('GymHub')
  })

  it('only gives a page and a source link to repositories the build could read', () => {
    for (const project of featuredProjects.filter((item) => item.repo && snapshots[item.slug]?.public)) {
      expect(hasProjectPage(project, snapshots)).toBe(true)
    }
    const homelab = getLocalizedProject(getProjectBySlug('personal-cloud-homelab'), 'en', snapshots)
    expect(homelab.repo).toBe('IvanSevill/infra')
    expect(homelab.hasPage).toBe(false)
    expect(homelab.links.github).toBeUndefined()
  })

  it('serves GymHub from its own domain', () => {
    expect(getProjectBySlug('gymhub').live).toBe('https://gymhub.ivansevill.com')
  })

  it('keeps featured repositories out of the carousel', () => {
    expect(FEATURED_REPO_NAMES).toEqual(new Set(['.github', 'infra', 'quota-watch', 'aiss-miner']))
  })

  it('returns undefined for unknown project slugs', () => {
    expect(getProjectBySlug('not-a-project')).toBeUndefined()
  })

  it('lists exactly the project pages in the sitemap', () => {
    const sitemap = readFileSync(new URL('../../public/sitemap.xml', import.meta.url), 'utf8')
    for (const project of featuredProjects) {
      expect(sitemap.includes(`https://ivansevill.com${projectPath(project.slug)}<`)).toBe(hasProjectPage(project, snapshots))
    }
  })
})
