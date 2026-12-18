import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import githubRepos from '../data/githubRepos.json'
import { FEATURED_REPO_NAMES } from '../data/projects'
import { fetchLiveRepos, mergeLiveRepos, prefersReducedMotion } from '../data/liveRepos'

const FEATURED_NAMES = FEATURED_REPO_NAMES
const AUTO_SCROLL_PX_PER_SECOND = 36
const MANUAL_PAUSE_MS = 3000

const LANGUAGE_COLORS = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Java: '#b07219',
  Go: '#00ADD8',
  'C++': '#f34b7d',
  C: '#555555',
  Batchfile: '#C1F12E',
  CSS: '#663399',
  HTML: '#e34c26',
  Kotlin: '#A97BFF',
  Shell: '#89e051',
  Dockerfile: '#384d54',
}
const MAX_TOPICS = 4

const languageColor = (name) => LANGUAGE_COLORS[name] ?? 'var(--text-secondary)'

const NEUTRAL_INK = 'rgba(255, 255, 255, 0.16)'

// Splits the card perimeter (pathLength = 100) into one stroke per language, sized by its share.
// Languages outside the top ones fill the remainder in a neutral ink.
function languageSegments(languages) {
  let offset = 0
  const segments = languages
    .filter(({ share }) => share > 0)
    .map(({ name, share }) => {
      const segment = { name, color: languageColor(name), length: share, offset }
      offset += share
      return segment
    })
  if (segments.length && offset < 100) segments.push({ name: 'Other', color: NEUTRAL_INK, length: 100 - offset, offset })
  return segments
}

function LanguageBorder({ languages }) {
  const segments = languageSegments(languages)
  if (!segments.length) return null
  return (
    <svg className="repo-card__border" aria-hidden="true" focusable="false">
      {segments.map(({ name, color, length, offset }) => (
        <rect
          key={name}
          pathLength="100"
          stroke={color}
          strokeDasharray={`${length} ${100 - length}`}
          strokeDashoffset={-offset}
        />
      ))}
    </svg>
  )
}

const formatMonth =(iso, locale) => new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-GB', { month: 'short', year: 'numeric' }).format(new Date(iso))

function RepoCard({ repo, locale, hidden = false }) {
  const spanish = locale === 'es'
  return (
    <li className="repo-card" aria-hidden={hidden || undefined}>
      <a href={repo.url} target="_blank" rel="noopener noreferrer" aria-label={`${repo.name} · GitHub`} tabIndex={hidden ? -1 : undefined}>
        <LanguageBorder languages={repo.languages} />
        <span className="repo-card__head">
          <strong>{repo.name}</strong>
          <ExternalLink size={15} aria-hidden="true" />
        </span>
        {repo.description && <span className="repo-card__description">{repo.description}</span>}

        {repo.languages.length > 0 && (
          <span className="repo-card__language-list">
            {repo.languages.slice(0, 3).map(({ name, share }) => (
              <span key={name}><i style={{ background: languageColor(name) }} aria-hidden="true" />{name} <small>{share}%</small></span>
            ))}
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
