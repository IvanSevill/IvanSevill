#!/usr/bin/env node
// Refreshes src/data/projectSnapshots.json at build time: for every featured project with a `repo`,
// its GitHub description, topics and rendered README; plus a thesis PDF link once a declared thesis
// repository is public. Fail-soft per field: anything unreachable keeps its committed snapshot.
import { readFile, writeFile } from 'node:fs/promises'
import { featuredProjects, readmeSource } from '../src/data/projects.js'
import { normalizeReadmeHtml, readmeEndpoint, RENDERED_HTML } from '../src/data/projectReadme.js'

const OUTPUT = new URL('../src/data/projectSnapshots.json', import.meta.url)
const JSON_API = 'application/vnd.github+json'

async function request(url, accept) {
  const response = await fetch(url, {
    headers: {
      Accept: accept,
      'User-Agent': 'portfolio-build',
      ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
    },
    signal: AbortSignal.timeout(10_000),
  })
  if (!response.ok) throw new Error(`${url} -> ${response.status}`)
  return response
}

// Only a public repository counts: a token with private access must not publish the thesis early.
export async function findPublicThesisPdf(repo, get = request) {
  const meta = await (await get(`https://api.github.com/repos/${repo}`, JSON_API)).json()
  if (meta.private !== false) return null
  const release = await (await get(`https://api.github.com/repos/${repo}/releases/latest`, JSON_API)).json()
  const asset = (release.assets ?? []).find(({ name }) => name.toLowerCase().endsWith('.pdf'))
  return asset ? { url: asset.browser_download_url, release: release.tag_name } : null
}

async function attempt(label, task) {
  try {
    return await task()
  } catch (error) {
    console.warn(`${label} kept as committed snapshot (${error.message})`)
    return undefined
  }
}

async function main() {
  const previous = JSON.parse(await readFile(OUTPUT, 'utf8').catch(() => '{}'))
  const next = {}

  for (const project of featuredProjects.filter((item) => item.repo)) {
    const entry = { ...previous[project.slug] }
    const repo = await attempt(`${project.slug} metadata`, async () => (await request(`https://api.github.com/repos/${project.repo}`, JSON_API)).json())
    if (repo) Object.assign(entry, { description: repo.description ?? '', topics: repo.topics ?? [], branch: repo.default_branch, public: repo.private === false })
    if (!entry.public) {
      // Private or unreachable: publish nothing from it.
      next[project.slug] = {}
      continue
    }

    const source = readmeSource(project, entry.branch)
    const html = await attempt(`${project.slug} README`, async () => normalizeReadmeHtml(await (await request(readmeEndpoint(source), RENDERED_HTML)).text(), source))
    if (html) Object.assign(entry, { html, fetchedAt: new Date().toISOString() })

    if (project.thesis?.repo) {
      entry.thesis = await findPublicThesisPdf(project.thesis.repo).catch(() => null)
    }
    next[project.slug] = entry
  }

  await writeFile(OUTPUT, `${JSON.stringify(next, null, 2)}\n`)
  console.log(`projectSnapshots.json: ${Object.keys(next).length} project(s)`)
}

if (import.meta.url === `file://${process.argv[1]}`) {
  main().catch((error) => console.warn(`projectSnapshots.json kept as committed snapshot (${error.message})`))
}
