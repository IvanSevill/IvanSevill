// Single source of truth for which GitHub repositories the carousel may show.
// Shared by the build script (scripts/fetch-github-repos.mjs) and the live merge in the component.
export const GITHUB_OWNER = 'IvanSevill'

// Profile repository and retired projects (lowercase).
export const EXCLUDED_REPOS = new Set(['ivansevill', 'kaiprompt'])

export function isVisibleRepo(repo, featuredNames = new Set()) {
  const name = repo.name.toLowerCase()
  return !repo.fork && !repo.private && !EXCLUDED_REPOS.has(name) && !featuredNames.has(name)
}
