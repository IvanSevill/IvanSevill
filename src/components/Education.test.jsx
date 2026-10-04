import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import en from '../i18n/locales/en.json'
import es from '../i18n/locales/es.json'
import Education from './Education'

const locale = vi.hoisted(() => ({ language: 'en' }))

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key.split('.').reduce((value, part) => value?.[part], locale.language === 'es' ? es : en) ?? key,
  }),
}))

describe('education in both languages', () => {
  it.each([
    ['en', 'University of Seville', 'Field of study: Information and Communication Technologies', 'Introduction to Data Science'],
    ['es', 'Universidad de Sevilla', 'Área de estudio: Tecnologías de la Información y la Comunicación', 'Introducción a la ciencia de datos'],
  ])('renders the source-backed facts in %s', (language, university, field, certification) => {
    locale.language = language
    const markup = renderToStaticMarkup(<Education />)

    expect(markup).toContain(university)
    expect(markup).toContain(field)
    expect(markup).toContain(certification)
    expect(markup).toContain('I.E.S. López de Arenas')
    expect(markup).toContain('Cisco Networking Academy')
    expect(markup).toContain('2021 – 2023')
    expect(markup).toContain('27/12/2025')
    expect(markup).not.toContain('Current')
    expect(markup).toContain(language === 'es' ? 'en curso' : 'in progress')
  })

  it('labels the navigation destination as education rather than certifications alone', () => {
    expect(es.navbar.education).toBe('Formación')
    expect(en.navbar.education).toBe('Education')
  })

  it.each(['en', 'es'])('allows education and certification dates to wrap at narrow widths in %s', (language) => {
    locale.language = language
    const markup = renderToStaticMarkup(<Education />)

    expect(markup).toMatch(/class="grid grid-cols-1 md:grid-cols-2 gap-8"/)
    expect(markup).toMatch(/class="flex flex-wrap justify-between items-start gap-2 mb-2"/)
    expect(markup).toMatch(/class="card py-4 px-6 flex flex-wrap items-center justify-between gap-2 /)
    expect(markup).toContain('Cisco Networking Academy')
    expect(markup).toContain('27/12/2025')
  })
})
