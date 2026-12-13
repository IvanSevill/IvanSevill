import { describe, expect, it, vi } from 'vitest'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router'
import Navbar from './Navbar'

vi.mock('react-i18next', () => ({
  useTranslation: () => ({ t: (key) => key, i18n: { resolvedLanguage: 'en' } }),
}))
vi.mock('./TimeIndicator', () => ({ default: () => null }))

describe('section anchors', () => {
  it('keeps each section reachable by its home-page hash', () => {
    const markup = renderToStaticMarkup(<MemoryRouter><Navbar /></MemoryRouter>)

    for (const id of ['hero', 'about', 'experience', 'education', 'projects', 'contact']) {
      expect(markup).toContain(`href="/#${id}"`)
    }
  })
})
