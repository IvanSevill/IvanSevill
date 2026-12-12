import { version as packageVersion } from '../package.json'

const REPOSITORY_URL = 'https://github.com/IvanSevill/IvanSevill'

// The version comes from package.json (bumped by `npm version`); VITE_APP_VERSION
// is an optional override. The commit is optional: without it, no commit is shown.
export function getBuildIdentity(environment = {}) {
  const version = environment.VITE_APP_VERSION?.trim() || `v${packageVersion}`
  const revision = environment.VITE_APP_COMMIT?.trim()
  const hasCommit = Boolean(revision) && revision !== 'local'

  return {
    version,
    commit: hasCommit ? revision.slice(0, 8) : undefined,
    commitUrl: hasCommit ? `${REPOSITORY_URL}/commit/${revision}` : undefined,
  }
}
