import { readFileSync } from 'node:fs'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it, vi } from 'vitest'
import en from '../i18n/locales/en.json'
import es from '../i18n/locales/es.json'
import Contact from './Contact'

const locale = vi.hoisted(() => ({ language: 'en' }))

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: (key) => key.split('.').reduce((value, part) => value?.[part], locale.language === 'es' ? es : en) ?? key,
  }),
}))

describe('contact email on narrow screens', () => {
  it('allows the full address to wrap without truncation', () => {
    const css = readFileSync(new URL('../index.css', import.meta.url), 'utf8')

    expect(css).toMatch(/\.contact-email\s*\{\s*overflow-wrap:\s*anywhere;\s*\}/)
  })

  it.each(['en', 'es'])('preserves a readable, actionable address in %s', (language) => {
    locale.language = language
    const markup = renderToStaticMarkup(<Contact />)

    expect(markup).toMatch(/class="grid grid-cols-1 md:grid-cols-2[^"]*"/)
    expect(markup).toMatch(/class="contact-email-row__details min-w-0"><h4[^>]*>[^<]+<\/h4><a href="mailto:ivansevillano2005@gmail\.com" class="contact-email[^"]*">ivansevillano2005<wbr\/>@gmail\.com<\/a>/)
    expect(markup.replace(/<wbr\s*\/>/g, '')).toContain('ivansevillano2005@gmail.com</a>')
    expect(markup).toContain('href="mailto:ivansevillano2005@gmail.com"')
  })
})
