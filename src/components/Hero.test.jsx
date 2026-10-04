import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import en from '../i18n/locales/en.json'
import es from '../i18n/locales/es.json'
import Hero from './Hero'

const locale = vi.hoisted(() => ({ language: 'en' }))
vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key.split('.').reduce((value, part) => value?.[part], locale.language === 'es' ? es : en) ?? key,
  }),
}))
vi.mock('../context/timeMode', () => ({ useTimeMode: () => ({ resolvedPeriod: 'night' }) }))

describe('hero case-study CTA', () => {
  it.each([
    ['en', 'Explore case studies', 'Contact Me'],
    ['es', 'Explorar casos de estudio', 'Contáctame'],
  ])('points explicitly to the full projects anchor in %s', (language, label, contact) => {
    locale.language = language
    const markup = renderToStaticMarkup(<Hero />)

    expect(markup).toContain(`href="#projects"`)
    expect(markup).toContain(label)
    expect(markup).toContain(`href="#contact"`)
    expect(markup).toContain(contact)
    expect(markup).toContain('01 / 06')
    expect(markup).toContain('href="#about"')
  })
})
