import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'

describe('home section navigation', () => {
  it('leaves wheel and touch scrolling to the browser', () => {
    const source = readFileSync(new URL('./HomePage.jsx', import.meta.url), 'utf8')

    expect(source).not.toMatch(/addEventListener\(['"](?:wheel|touchstart|touchend)['"]\)/)
    expect(source).not.toContain('nextSectionAtBoundary')
    expect(source).not.toMatch(/\.scrollIntoView\(/)
  })
})
