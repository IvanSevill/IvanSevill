// Hand-picked featured projects. An entry needs only `repo` and `image`; at build time
// scripts/fetch-project-readmes.mjs reads from GitHub the description, topics (shown as tags) and the
// rendered README that fills the project's full-screen page (src/data/projectSnapshots.json).
//
//   slug         route segment: /projects/<slug>
//   repo         'owner/name' on GitHub; source link and README page appear only while it is publicly readable
//   readme       README path inside `repo` (default: the repository README)
//   url          source link (default: https://github.com/<repo>)
//   image        hand-picked cover { src, width, height, alt: { en, es } }
//   name         display name (default: repository name)
//   description  optional { en, es } that replaces the GitHub description
//   tags         optional list that replaces the GitHub topics
//   live         optional deployed URL
//   thesis       optional { repo }: a PDF link appears once that repository is public with a PDF release asset
export const featuredProjects = [
  {
    slug: 'gymhub',
    name: 'GymHub',
    repo: 'gymhub-org/.github',
    readme: 'profile/README.md',
    url: 'https://github.com/gymhub-org',
    live: 'https://gymhub.ivansevill.com',
    thesis: { repo: 'gymhub-org/gymhub-tfg' },
    image: {
      src: '/images/projects/gymhub/gymhub-dashboard.webp',
      width: 1107,
      height: 631,
      alt: {
        en: 'GymHub analytics dashboard with workout volume, frequency and personal records',
        es: 'Panel de analítica de GymHub con volumen, frecuencia y récords personales',
      },
    },
    // The organization profile repository has neither a product description nor topics.
    description: {
      en: 'Personal fitness platform: workout tracking, analytics, health data sync, Google Calendar integration and an AI coach backed by MCP tools.',
      es: 'Plataforma personal de fitness: registro de entrenamientos, analítica, sincronización de salud, integración con Google Calendar y un coach con IA basado en herramientas MCP.',
    },
    tags: ['react', 'typescript', 'fastapi', 'postgresql', 'gemini', 'mcp'],
  },
  {
    slug: 'personal-cloud-homelab',
    name: 'Personal Cloud & Homelab',
    // Private for now: source link and README page appear on the next build once the repository is public.
    repo: 'IvanSevill/infra',
    image: {
      src: '/images/projects/personal-cloud-homelab/architecture.svg',
      width: 1400,
      height: 820,
      alt: {
        en: 'Architecture diagram for Personal Cloud & Homelab',
        es: 'Diagrama de arquitectura de Personal Cloud & Homelab',
      },
    },
    // Kept here so the card does not depend on the repository being readable.
    description: {
      en: 'A private Ubuntu ARM64 cloud and homelab platform whose services are deployed through Dokploy, with private access, layered monitoring and tested encrypted Vaultwarden recovery.',
      es: 'Plataforma privada de nube y homelab sobre Ubuntu ARM64 cuyos servicios se despliegan con Dokploy, con acceso privado, monitorización por capas y recuperación cifrada de Vaultwarden probada.',
    },
    tags: ['dokploy', 'docker-compose', 'tailscale', 'restic', 'uptime-kuma'],
  },
  {
    slug: 'quota-watch',
    repo: 'IvanSevill/quota-watch',
    image: {
      src: '/images/projects/quota-watch/quota-terminal.svg',
      width: 1400,
      height: 760,
      alt: {
        en: 'Synthetic quota-watch terminal sample showing Claude and Codex freshness-aware quota data',
        es: 'Muestra sintética de quota-watch con cuotas de Claude y Codex y estado de frescura',
      },
    },
  },
  {
    slug: 'aiss-miner',
    repo: 'IvanSevill/AISS-Miner',
    image: {
      src: '/images/projects/aiss-miner/aiss-miner-swagger.webp',
      width: 1293,
      height: 551,
      alt: {
        en: 'AISS-Miner local Swagger UI showing REST API endpoints',
        es: 'Swagger UI local de AISS-Miner con endpoints REST',
      },
    },
  },
]

export const FEATURED_PROJECT_SLUGS = featuredProjects.map((project) => project.slug)

// Lowercase repository names the "more repositories" carousel must skip.
export const FEATURED_REPO_NAMES = new Set(
  featuredProjects.filter((project) => project.repo).map((project) => project.repo.split('/')[1].toLowerCase()),
)

export const projectPath = (slug) => `/projects/${slug}`

// A README page exists only when the build could read the repository's README (public repositories).
export const hasProjectPage = (project, snapshots = {}) => Boolean(project?.repo && snapshots[project.slug]?.html)

export function getProjectBySlug(slug) {
  return featuredProjects.find((item) => item.slug === slug)
}

export const readmeSource = (project, branch = 'main') => ({ repo: project.repo, path: project.readme ?? 'README.md', branch })

// Merges the hand-picked entry with its GitHub snapshot for one language.
export function getLocalizedProject(project, language = 'en', snapshots = {}) {
  if (!project) return undefined
  const locale = language.toLowerCase().startsWith('es') ? 'es' : 'en'
  const snapshot = snapshots[project.slug] ?? {}
  return {
    ...project,
    locale,
    name: project.name ?? project.repo?.split('/')[1] ?? project.slug,
    summary: project.description?.[locale] ?? snapshot.description ?? '',
    tags: project.tags ?? snapshot.topics ?? [],
    image: { ...project.image, alt: project.image.alt[locale] },
    links: {
      github: project.url ?? (snapshot.public ? `https://github.com/${project.repo}` : undefined),
      live: project.live,
      thesis: snapshot.thesis?.url,
    },
    readmeHtml: snapshot.html ?? '',
    readmeBranch: snapshot.branch ?? 'main',
    hasPage: hasProjectPage(project, snapshots),
  }
}
