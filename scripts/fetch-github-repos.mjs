#!/usr/bin/env node
// Refreshes src/data/githubRepos.json from the public GitHub API at build time.
// Fail-soft: when the API is unreachable or rate-limited, the committed snapshot is kept.
import { readFile, writeFile } from 'node:fs/promises'

const OWNER = 'IvanSevill'
const OUTPUT = new URL('../src/data/githubRepos.json', import.meta.url)
const FEATURED = new URL('../src/data/projects.js', import.meta.url)
const EXCLUDED = new Set(['ivansevill', 'kaiprompt']) // profile repository and retired projects
const MAX_LANGUAGES = 4

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'portfolio-build',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
}

async function github(path) {
  const response = await fetch(`https://api.github.com${path}`, { headers, signal: AbortSignal.timeout(10_000) })
  if (!response.ok) throw new Error(`GitHub ${path} -> ${response.status}`)
  return response.json()
}

async function featuredRepoNames() {
  const source = await readFile(FEATURED, 'utf8')
  return new Set(
    [...source.matchAll(/github\.com\/IvanSevill\/([\w.-]+)/g)].map(([, name]) => name.toLowerCase()),
  )
}

export function toLanguageShares(bytesByLanguage) {
  const total = Object.values(bytesByLanguage).reduce((sum, bytes) => sum + bytes, 0)
  if (!total) return []
  return Object.entries(bytesByLanguage)
    .sort(([, a], [, b]) => b - a)
    .slice(0, MAX_LANGUAGES)
    .map(([name, bytes]) => ({ name, share: Math.round((bytes / total) * 1000) / 10 }))
}

async function main() {
  const featured = await featuredRepoNames()
  const repos = await github(`/users/${OWNER}/repos?per_page=100&type=owner&sort=pushed`)
  const visible = repos.filter((repo) => !repo.fork && !repo.private && !EXCLUDED.has(repo.name.toLowerCase()) && !featured.has(repo.name.toLowerCase()))

  const items = await Promise.all(visible.map(async (repo) => ({
    name: repo.name,
    description: repo.description ?? '',
    url: repo.html_url,
    homepage: repo.homepage || null,
    topics: repo.topics ?? [],
    languages: toLanguageShares(await github(`/repos/${OWNER}/${repo.name}/languages`)),
    stars: repo.stargazers_count,
    archived: repo.archived,
    pushedAt: repo.pushed_at,
  })))

  items.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
  await writeFile(OUTPUT, `${JSON.stringify({ owner: OWNER, generatedAt: new Date().toISOString(), repos: items }, null, 2)}\n`)
  console.log(`githubRepos.json: ${items.length} repositories`)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => {
    console.warn(`githubRepos.json kept as committed snapshot (${error.message})`)
  })
}
