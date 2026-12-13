import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import { featuredProjects, projectPath } from '../data/projects'
import en from '../i18n/locales/en.json'
import es from '../i18n/locales/es.json'
import ProjectDetailPage from '../pages/ProjectDetailPage'
import Projects from './Projects'

const locale = vi.hoisted(() => ({ language: 'en' }))
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key.split('.').reduce((value, part) => value?.[part], locale.language === 'es' ? es : en) ?? key,
    i18n: { resolvedLanguage: locale.language },
  }),
}))

describe('featured project case-study routes', () => {
  it.each([
    ['en', 'Read case study'],
    ['es', 'Ver caso de estudio'],
  ])('provides one native case-study link per card in %s', (language, label) => {
    locale.language = language
    const markup = renderToStaticMarkup(<MemoryRouter><Projects /></MemoryRouter>)
    const cards = markup.match(/<article\b[^>]*class="project-card"[\s\S]*?<\/article>/g) ?? []

    expect(cards).toHaveLength(featuredProjects.length)
    for (const [index, project] of featuredProjects.entries()) {
      const card = cards[index]
      expect(card).toContain(`aria-label="${label} · ${project.name.replaceAll('&', '&amp;')}" href="${projectPath(project.slug)}"`)
      expect(card).toContain(`>${label} <span`)
      expect(card.match(/href="\/projects\//g)).toHaveLength(1)
      expect(card).not.toContain('<dialog')
      expect(card).not.toMatch(/<a\b[^>]*>(?:(?!<\/a>)[\s\S])*<a\b/)
    }
    expect(markup).not.toContain('<dialog')
  })

  it.each(['en', 'es'])('exposes only declared repository links, not invented demos, in %s', (language) => {
    locale.language = language
    const markup = renderToStaticMarkup(<MemoryRouter><Projects /></MemoryRouter>)
    const cards = markup.match(/<article\b[^>]*class="project-card"[\s\S]*?<\/article>/g) ?? []

    for (const [index, project] of featuredProjects.entries()) {
      const sourceLinks = cards[index].match(/href="https:\/\/github\.com\/[^"]+"/g) ?? []
      expect(sourceLinks).toEqual(project.links.github ? [`href="${project.links.github}"`] : [])
      if (project.links.github) {
        expect(cards[index]).toContain(`aria-label="${(language === 'es' ? es : en).projects.source} · ${project.name.replaceAll('&', '&amp;')}"`)
      }
      expect(cards[index]).not.toMatch(/demo|live site/i)
    }
  })

  it.each(['en', 'es'])('keeps complete case content and a projects return route in %s', (language) => {
    locale.language = language
    for (const project of featuredProjects) {
      const markup = renderToStaticMarkup(
        <MemoryRouter initialEntries={[projectPath(project.slug)]}>
          <Routes><Route path="/projects/:slug" element={<ProjectDetailPage />} /></Routes>
        </MemoryRouter>,
      )
      expect(markup).toContain('href="/#projects"')
      expect(markup).toContain(project.content[language].problem.replaceAll('&', '&amp;'))
      expect(markup).toContain(project.content[language].limitations[0].replaceAll('&', '&amp;'))
    }
  })

  it('does not intercept native card links or open a card-wide dialog', () => {
    const source = readFileSync(new URL('./Projects.jsx', import.meta.url), 'utf8')
    expect(source).toContain('className="project-case-study-link"')
    expect(source).not.toContain('onClick=')
    expect(source).not.toContain('<dialog')
    expect(source).not.toContain('preventDefault')
  })
})
