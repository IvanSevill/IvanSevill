import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import Experience from './Experience'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key, i18n: { resolvedLanguage: 'es' } }),
}))

describe('Experience', () => {
  const markup = renderToStaticMarkup(<Experience />)

  it('shows the CV roles', () => {
    expect(markup).toContain('Cofundador y Software Architect')
    expect(markup).toContain('AWS Student Builder Group')
    expect(markup).toContain('MetaScope Consulting SL')
    expect(markup).not.toContain('Profesor particular voluntario')
  })

  it('links Dathora and AWS to their websites in a new tab', () => {
    expect(markup).toContain('href="https://dathora.com"')
    expect(markup).toContain('href="https://private-portal-three.vercel.app/"')
    expect(markup).toContain('rel="noopener noreferrer"')
  })

  it('shows the organisation logos that are available', () => {
    expect(markup).toContain('src="/logos/dathora.svg"')
    expect(markup).toContain('src="/logos/aws-sbg.webp"')
  })

  it('makes the title the link instead of a separate subtitle link', () => {
    expect(markup).toMatch(/<h3><a[^>]*href="https:\/\/dathora.com"[^>]*>Cofundador y Software Architect<\/a><\/h3>/)
    expect(markup).not.toContain('↗')
    expect(markup).toMatch(/<a[^>]*href="https:\/\/metascope.es\/"[^>]*>Prácticas curriculares de IA<\/a>/)
  })
})
