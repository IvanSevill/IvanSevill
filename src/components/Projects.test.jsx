import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { featuredProjects, projectPath } from '../data/projects'
import en from '../i18n/locales/en.json'
import es from '../i18n/locales/es.json'
import Projects from './Projects'

const locale = vi.hoisted(() => ({ language: 'en' }))
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key.split('.').reduce((value, part) => value?.[part], locale.language === 'es' ? es : en) ?? key,
    i18n: { resolvedLanguage: locale.language },
  }),
}))

describe('featured project case-study links', () => {
  it.each([
    ['en', 'Read case study'],
    ['es', 'Ver caso de estudio'],
  ])('provides a visible, independently focusable action in %s for every project', (language, label) => {
    locale.language = language
    const markup = renderToStaticMarkup(<MemoryRouter><Projects /></MemoryRouter>)
    const cards = markup.match(/<article\b[^>]*class="project-card"[\s\S]*?<\/article>/g) ?? []

    expect(cards).toHaveLength(featuredProjects.length)
    for (const [index, project] of featuredProjects.entries()) {
      const card = cards[index]
      expect(card).toContain(`aria-label="${label} · ${project.name.replaceAll('&', '&amp;')}" href="${projectPath(project.slug)}"`)
      expect(card).toContain(`>${label} <span`)
      expect(card).not.toMatch(/<a\b[^>]*>(?:(?!<\/a>)[\s\S])*<a\b/)
    }
  })

  it('keeps whole-card pointer clicks supplementary to native links', () => {
    const source = readFileSync(new URL('./Projects.jsx', import.meta.url), 'utf8')
    expect(source).toContain("event.target.closest('a, button')")
    expect(source).toContain("querySelector('.project-title-link')")
    expect(source).toContain('className="project-case-study-link"')
  })
})
