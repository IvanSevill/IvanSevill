import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import githubRepos from '../data/githubRepos.json'
import { featuredProjects } from '../data/projects'
import { fetchLiveRepos, mergeLiveRepos, prefersReducedMotion } from '../data/liveRepos'

const FEATURED_NAMES = new Set(
  featuredProjects.map((project) => project.links?.github?.split('/').pop()?.toLowerCase()).filter(Boolean),
)
const AUTO_SCROLL_PX_PER_SECOND = 36
const MANUAL_PAUSE_MS = 3000

const LANGUAGE_COLORS = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  Go: '#00ADD8',
  'C++': '#f34b7d',
  CSS: '#663399',
  HTML: '#e34c26',
  Kotlin: '#A97BFF',
  Shell: '#89e051',
  Dockerfile: '#384d54',
}
const MAX_TOPICS = 4

const languageColor = (name) => LANGUAGE_COLORS[name] ?? 'var(--text-secondary)'

const ENTRY_FILES = {
  Python: 'main.py',
  JavaScript: 'index.js',
  TypeScript: 'index.ts',
  Java: 'Main.java',
  Go: 'main.go',
  'C++': 'main.cpp',
  C: 'main.c',
  CSS: 'styles.css',
  HTML: 'index.html',
  Kotlin: 'Main.kt',
  Shell: 'run.sh',
  Dockerfile: 'Dockerfile',
}
const COVER_LINES = 7
const NEUTRAL_INK = 'rgba(255, 255, 255, 0.16)'

// Deterministic PRNG so each repository always gets the same cover.
function seededRandom(text) {
  let seed = 0
  for (const char of text) seed = Math.imul(seed ^ char.charCodeAt(0), 2654435761) >>> 0
  return () => {
    seed = (seed + 0x6d2b79f5) >>> 0
    let t = Math.imul(seed ^ (seed >>> 15), seed | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Abstract "code" lines tinted by the repository's language shares.
function buildCoverLines(repo) {
  const random = seededRandom(repo.name)
  const pickInk = () => {
    let roll = random() * 100
    for (const { name, share } of repo.languages) {
      roll -= share
      if (roll <= 0) return languageColor(name)
    }
    return NEUTRAL_INK
  }
  let indent = 0
  return Array.from({ length: COVER_LINES }, () => {
    indent = Math.max(0, Math.min(3, indent + Math.floor(random() * 3) - 1))
    let x = 34 + indent * 14
    const segments = []
    const count = 1 + Math.floor(random() * 3)
    for (let i = 0; i < count && x < 280; i += 1) {
      const width = Math.min(18 + Math.floor(random() * 58), 292 - x)
      segments.push({ x, width, ink: random() < 0.55 ? pickInk() : NEUTRAL_INK })
      x += width + 7
    }
    return segments
  })
}

function RepoCover({ repo }) {
  const primary = repo.languages[0]?.name
  const accent = primary ? languageColor(primary) : 'var(--accent-primary)'
  const file = ENTRY_FILES[primary] ?? 'README.md'
  const lines = buildCoverLines(repo)
  return (
    <span className="repo-card__cover" style={{ '--cover-ink': accent }} aria-hidden="true">
      <svg viewBox="0 0 320 150" role="presentation" focusable="false">
        <circle cx="16" cy="15" r="3.5" fill="#ff5f57" opacity="0.7" />
        <circle cx="28" cy="15" r="3.5" fill="#febc2e" opacity="0.7" />
        <circle cx="40" cy="15" r="3.5" fill="#28c840" opacity="0.7" />
        <rect x="56" y="6" width={file.length * 6.4 + 18} height="18" rx="3" fill="rgba(255, 255, 255, 0.06)" />
        <rect x="56" y="22" width={file.length * 6.4 + 18} height="2" fill={accent} />
        <text x="65" y="19" className="repo-card__cover-file">{file}</text>
        {lines.map((segments, row) => (
          <g key={row}>
            <text x="12" y={50 + row * 14} className="repo-card__cover-gutter">{row + 1}</text>
            {segments.map(({ x, width, ink }) => (
              <rect key={x} x={x} y={44 + row * 14} width={width} height="6" rx="3" fill={ink} />
            ))}
          </g>
        ))}
      </svg>
    </span>
  )
}

const formatMonth = (iso, locale) => new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-GB', { month: 'short', year: 'numeric' }).format(new Date(iso))

function RepoCard({ repo, locale, hidden = false }) {
  const spanish = locale === 'es'
  return (
    <li className="repo-card" aria-hidden={hidden || undefined}>
      <a href={repo.url} target="_blank" rel="noopener noreferrer" aria-label={`${repo.name} · GitHub`} tabIndex={hidden ? -1 : undefined}>
        <RepoCover repo={repo} />
        <span className="repo-card__head">
          <strong>{repo.name}</strong>
          <ExternalLink size={15} aria-hidden="true" />
        </span>
        {repo.description && <span className="repo-card__description">{repo.description}</span>}

        {repo.languages.length > 0 && (
          <span className="repo-card__languages">
            <span className="repo-card__language-bar" aria-hidden="true">
              {repo.languages.map(({ name, share }) => (
                <span key={name} style={{ width: `${share}%`, background: languageColor(name) }} />
              ))}
            </span>
            <span className="repo-card__language-list">
              {repo.languages.slice(0, 3).map(({ name, share }) => (
                <span key={name}><i style={{ background: languageColor(name) }} aria-hidden="true" />{name} <small>{share}%</small></span>
              ))}
            </span>
          </span>
        )}

        {repo.topics.length > 0 && (
          <span className="repo-card__topics">
            {repo.topics.slice(0, MAX_TOPICS).map((topic) => <span key={topic}>#{topic}</span>)}
          </span>
        )}

        <span className="repo-card__updated">
          {spanish ? 'Actualizado' : 'Updated'} {formatMonth(repo.pushedAt, locale)}
        </span>
      </a>
    </li>
  )
}

// Continuous auto-scroll over a track whose content is rendered twice, wrapping by one set width.
function useAutoScroll(trackRef, enabled, pausedRef, resumeAtRef) {
  useEffect(() => {
    const track = trackRef.current
    if (!enabled || !track) return undefined
    let frame
    let last = performance.now()
    let position = track.scrollLeft
    let wasPaused = true

    const tick = (now) => {
      const dt = Math.min(now - last, 64) / 1000
      last = now
      const paused = pausedRef.current || now < resumeAtRef.current
      if (paused) {
        wasPaused = true
      } else {
        if (wasPaused) position = track.scrollLeft
        wasPaused = false
        const cards = track.querySelectorAll('.repo-card')
        const half = cards.length / 2
        const loop = half >= 1 ? cards[half].offsetLeft - cards[0].offsetLeft : 0
        if (loop > 0) {
          position += AUTO_SCROLL_PX_PER_SECOND * dt
          if (position >= loop) position -= loop
          track.scrollLeft = position
        }
      }
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [trackRef, enabled, pausedRef, resumeAtRef])
}

export default function RepoCarousel({ locale = 'en', repos: initialRepos = githubRepos.repos, live = true }) {
  const trackRef = useRef(null)
  const pausedRef = useRef(false)
  const resumeAtRef = useRef(0)
  const spanish = locale === 'es'
  const [repos, setRepos] = useState(initialRepos)
  const [autoplay, setAutoplay] = useState(false)

  useEffect(() => {
    if (!live) return undefined
    let cancelled = false
    fetchLiveRepos().then((data) => {
      const merged = data && mergeLiveRepos(initialRepos, data, FEATURED_NAMES)
      if (!cancelled && merged?.length) setRepos(merged)
    })
    return () => { cancelled = true }
  }, [live, initialRepos])

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const sync = () => setAutoplay(!prefersReducedMotion())
    sync()
    query.addEventListener('change', sync)
    return () => query.removeEventListener('change', sync)
  }, [])

  const running = autoplay && repos.length > 1
  useAutoScroll(trackRef, running, pausedRef, resumeAtRef)

  const pause = () => { pausedRef.current = true }
  const resume = () => { pausedRef.current = false }
  const resumeLater = () => { pausedRef.current = false; resumeAtRef.current = performance.now() + MANUAL_PAUSE_MS }

  const scrollByCard = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.repo-card')
    const step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth * 0.8
    resumeAtRef.current = performance.now() + MANUAL_PAUSE_MS
    track.scrollBy({ left: direction * step, behavior: 'smooth' })
  }

  if (!repos.length) return null

  return (
    <div className="repo-carousel">
      <div className="repo-carousel__header">
        <div>
          <p className="section-kicker">{spanish ? 'Otros repositorios' : 'More repositories'}</p>
          <h3>{spanish ? 'Exploraciones anteriores' : 'Earlier explorations'}</h3>
          <p className="repo-carousel__note">
            {spanish
              ? `${repos.length} repositorios públicos, leídos de GitHub con sus lenguajes y temas.`
              : `${repos.length} public repositories, read from GitHub with their languages and topics.`}
          </p>
        </div>
        <div className="repo-carousel__controls">
          <button type="button" onClick={() => scrollByCard(-1)} aria-label={spanish ? 'Repositorio anterior' : 'Previous repository'}>
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <button type="button" onClick={() => scrollByCard(1)} aria-label={spanish ? 'Siguiente repositorio' : 'Next repository'}>
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        className={`repo-carousel__track${running ? ' repo-carousel__track--auto' : ''}`}
        aria-label={spanish ? 'Repositorios de GitHub' : 'GitHub repositories'}
        tabIndex={0}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onFocus={pause}
        onBlur={resume}
        onTouchStart={pause}
        onTouchEnd={resumeLater}
        onTouchCancel={resumeLater}
      >
        {repos.map((repo) => <RepoCard key={repo.name} repo={repo} locale={locale} />)}
        {running && repos.map((repo) => <RepoCard key={`${repo.name}-loop`} repo={repo} locale={locale} hidden />)}
      </ul>
    </div>
  )
}
