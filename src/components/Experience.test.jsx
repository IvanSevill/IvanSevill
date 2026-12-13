import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import Experience from './Experience'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key, i18n: { resolvedLanguage: 'es' } }),
}))

describe('Experience', () => {
  const markup = renderToStaticMarkup(<Experience />)

  it('shows the CV roles', () => {
    expect(markup).toContain('Cofundador (proyecto paralelo)')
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
    expect(markup).toMatch(/<h3><a[^>]*href="https:\/\/dathora.com"[^>]*>Cofundador \(proyecto paralelo\)<\/a><\/h3>/)
    expect(markup).not.toContain('↗')
    expect(markup).toMatch(/<a[^>]*href="https:\/\/metascope.es\/"[^>]*>Prácticas curriculares de IA<\/a>/)
  })

  it('drops the context row and legend', () => {
    for (const label of ['AHORA', 'PASADO', 'FUTURO', 'trayectoria principal', 'rama paralela', 'experience-legend', 'timeline-context']) {
      expect(markup).not.toContain(label)
    }
  })

  it('shows one compact dates and place line per card', () => {
    expect(markup).toContain('oct 2026 – actualidad · Sevilla, España')
    expect(markup).toContain('2024–2025 · Veszprém, Hungría')
  })

  it('flags only the planned master with a status chip', () => {
    expect(markup.match(/class="timeline-status"/g)).toHaveLength(1)
    expect(markup).toContain('>Previsto<')
    expect(markup).not.toContain('ACTUAL')
  })

  it('presents Dathora as a side project without HEAD emphasis', () => {
    const dathora = markup.match(/<li[^>]*data-timeline-id="dathora"[^>]*>[\s\S]*?<\/li>/)[0]
    expect(dathora).not.toContain('HEAD')
    expect(dathora).not.toContain('timeline-card--current')
    expect(dathora).toContain('junto a mis estudios')
    expect(markup.match(/HEAD/g)).toHaveLength(2)
  })
})
