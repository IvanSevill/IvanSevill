import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'
import snapshots from '../data/projectSnapshots.json'
import { featuredProjects, getLocalizedProject, getProjectBySlug, hasProjectPage, projectPath } from '../data/projects'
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

const escape = (text) => text.replaceAll('&', '&amp;')
const renderCards = () => {
  const markup = renderToStaticMarkup(<MemoryRouter><Projects /></MemoryRouter>)
  return markup.match(/<article\b[^>]*class="project-card"[\s\S]*?<\/article>/g) ?? []
}
const renderPage = (slug) => renderToStaticMarkup(
  <MemoryRouter initialEntries={[projectPath(slug)]}>
    <Routes><Route path="/projects/:slug" element={<ProjectDetailPage live={false} />} /></Routes>
  </MemoryRouter>,
)

describe('featured project cards', () => {
  it.each(['en', 'es'])('show the image, description, tags and links of each entry in %s', (language) => {
    locale.language = language
    const strings = (language === 'es' ? es : en).projects
    const cards = renderCards()
    expect(cards).toHaveLength(featuredProjects.length)

    for (const [index, raw] of featuredProjects.entries()) {
      const project = getLocalizedProject(raw, language, snapshots)
      const card = cards[index]
      expect(card).toContain(`src="${project.image.src}"`)
      expect(card).toContain(escape(project.summary))
      expect(card).toContain(`#${project.tags[0]}`)
      expect(card.match(/href="\/projects\//g) ?? []).toHaveLength(project.hasPage ? 1 : 0)
      if (project.hasPage) expect(card).toContain(`aria-label="${strings.caseStudy} · ${escape(project.name)}" href="${projectPath(raw.slug)}"`)
      const sourceLinks = card.match(/href="https:\/\/github\.com\/[^"]+"/g) ?? []
      expect(sourceLinks).toEqual(project.links.github ? [`href="${project.links.github}"`] : [])
      const externalLinks = card.match(/href="https:\/\/(?!github\.com)[^"]+"/g) ?? []
      expect(externalLinks).toEqual(project.links.live ? [`href="${project.links.live}"`] : [])
    }
  })

  it('does not intercept native card links or open a dialog', () => {
    const source = readFileSync(new URL('./Projects.jsx', import.meta.url), 'utf8')
    expect(source).not.toContain('onClick=')
    expect(source).not.toContain('<dialog')
    expect(source).not.toContain('preventDefault')
  })
})

describe('project README page', () => {
  it.each(['en', 'es'])('renders the GitHub README with a return route and source link in %s', (language) => {
    locale.language = language
    for (const raw of featuredProjects.filter((project) => hasProjectPage(project, snapshots))) {
      const project = getLocalizedProject(raw, language, snapshots)
      const markup = renderPage(raw.slug)
      expect(markup).toContain('href="/#projects"')
      expect(markup).toContain('class="markdown-body"')
      expect(markup).toContain(project.readmeHtml.slice(0, 40))
      expect(markup).toContain(`href="${project.links.github}"`)
      expect(markup).toContain(language === 'es' ? 'idioma original (inglés)' : 'original language')
    }
  })

  it('shows the live app on GymHub and no thesis link while the thesis repository is private', () => {
    locale.language = 'en'
    const gymhub = getProjectBySlug('gymhub')
    const markup = renderPage('gymhub')
    expect(markup).toContain(`href="${gymhub.live}"`)
    expect(markup).not.toContain('Thesis (PDF)')

    const published = { ...snapshots, gymhub: { ...snapshots.gymhub, thesis: { url: 'https://github.com/gymhub-org/gymhub-tfg/releases/download/v1/tfg.pdf' } } }
    expect(getLocalizedProject(gymhub, 'en', published).links.thesis).toContain('tfg.pdf')
  })

  it('answers projects without a repository with the not-found page', () => {
    locale.language = 'en'
    expect(renderPage('personal-cloud-homelab')).not.toContain('markdown-body')
  })
})
