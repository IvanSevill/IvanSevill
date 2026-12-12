import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { getBuildIdentity } from './version'

const appSource = readFileSync(new URL('./App.jsx', import.meta.url), 'utf8')
const packageJson = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

describe('build identity', () => {
  it('formats the explicit version and abbreviated commit with a commit link', () => {
    expect(getBuildIdentity({
      VITE_APP_VERSION: 'v1.2.3',
      VITE_APP_COMMIT: '0123456789abcdef0123456789abcdef01234567',
    })).toEqual({
      version: 'v1.2.3',
      commit: '01234567',
      commitUrl: 'https://github.com/IvanSevill/IvanSevill/commit/0123456789abcdef0123456789abcdef01234567',
    })
  })

  it('derives the version from package.json when no override is provided', () => {
    expect(getBuildIdentity()).toEqual({
      version: `v${packageJson.version}`,
      commit: undefined,
      commitUrl: undefined,
    })
    expect(getBuildIdentity({ VITE_APP_VERSION: '  ' }).version).toBe(`v${packageJson.version}`)
  })

  it('lets VITE_APP_VERSION win over package.json', () => {
    expect(getBuildIdentity({ VITE_APP_VERSION: 'v9.9.9' }).version).toBe('v9.9.9')
  })

  it('omits the commit when it is unknown or the legacy local marker', () => {
    expect(getBuildIdentity({ VITE_APP_COMMIT: '' }).commit).toBeUndefined()
    expect(getBuildIdentity({ VITE_APP_COMMIT: 'local' })).toMatchObject({ commit: undefined, commitUrl: undefined })
  })

  it('renders the footer marker with an optional commit link', () => {
    expect(appSource).toContain('build.commitUrl')
    expect(appSource).toContain('build.commit')
    expect(appSource).not.toContain('{build.version} · {build.commit}</>')
  })
})
