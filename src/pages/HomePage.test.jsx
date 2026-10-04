import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('home section navigation', () => {
  it('places the unnumbered preview immediately after hero without replacing any chapter', () => {
    const source = readFileSync(new URL('./HomePage.jsx', import.meta.url), 'utf8')

    expect(source).toMatch(/<Hero\s*\/>\s*<FeaturedWork\s*\/>\s*<About\s*\/>/)
    expect(source).toMatch(/<About\s*\/>\s*<Experience\s*\/>\s*<Education\s*\/>\s*<Projects\s*\/>\s*<Contact\s*\/>/)
  })

  it('leaves wheel and touch scrolling to the browser', () => {
    const source = readFileSync(new URL('./HomePage.jsx', import.meta.url), 'utf8')

    expect(source).not.toMatch(/addEventListener\(['"](?:wheel|touchstart|touchend)['"]\)/)
    expect(source).not.toContain('nextSectionAtBoundary')
    expect(source).not.toMatch(/\.scrollIntoView\(/)
  })
})
