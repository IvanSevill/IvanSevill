import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { featuredProjects, projectPath } from '../data/projects'
import en from '../i18n/locales/en.json'
import es from '../i18n/locales/es.json'
import FeaturedWork from './FeaturedWork'

const locale = vi.hoisted(() => ({ language: 'en' }))
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key.split('.').reduce((value, part) => value?.[part], locale.language === 'es' ? es : en) ?? key,
    i18n: { resolvedLanguage: locale.language },
  }),
}))

const cases = [
  { slug: 'kaiprompt', featureIndex: 0 },
  { slug: 'gymhub', featureIndex: 2 },
  { slug: 'aiss-miner', featureIndex: 1 },
]

describe('early featured work preview', () => {
  it.each(['en', 'es'])('shows only three verified cases with authentic labeled media in %s', (language) => {
    locale.language = language
    const markup = renderToStaticMarkup(<MemoryRouter><FeaturedWork /></MemoryRouter>)
    const entries = markup.match(/<article\b[\s\S]*?<\/article>/g) ?? []

    expect(entries).toHaveLength(3)
    expect(markup).not.toMatch(/<section\b[^>]*\bid=/)
    cases.forEach(({ slug, featureIndex }, index) => {
      const project = featuredProjects.find((item) => item.slug === slug)
      const media = project.media[0]
      expect(entries[index]).toContain(`href="${projectPath(slug)}"`)
      expect(entries[index]).toContain(`src="${media.src}"`)
      expect(entries[index]).toContain(`width="${media.width}" height="${media.height}"`)
      expect(entries[index]).toContain(`alt="${media.alt[language]}"`)
      expect(entries[index]).toContain(media.caption[language])
      expect(entries[index]).toContain(project.content[language].eyebrow)
      expect(entries[index]).toContain(project.content[language].features[featureIndex])
      expect(entries[index]).not.toMatch(/href="[^"]*demo|>\s*demo\s*</i)
    })
    expect(markup).toContain('href="#projects"')
    expect(markup).toContain(language === 'es' ? 'Ver todos los proyectos' : 'See all projects')
  })
})
