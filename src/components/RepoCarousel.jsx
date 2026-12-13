import { useRef } from 'react'
import { ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react'
import githubRepos from '../data/githubRepos.json'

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

const formatMonth = (iso, locale) => new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-GB', { month: 'short', year: 'numeric' }).format(new Date(iso))

export default function RepoCarousel({ locale = 'en', repos = githubRepos.repos }) {
  const trackRef = useRef(null)
  const spanish = locale === 'es'

  const scrollByCard = (direction) => {
    const track = trackRef.current
    if (!track) return
    const card = track.querySelector('.repo-card')
    const step = card ? card.getBoundingClientRect().width + 16 : track.clientWidth * 0.8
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

      <ul ref={trackRef} className="repo-carousel__track" aria-label={spanish ? 'Repositorios de GitHub' : 'GitHub repositories'} tabIndex={0}>
        {repos.map((repo) => (
          <li key={repo.name} className="repo-card">
            <a href={repo.url} target="_blank" rel="noopener noreferrer" aria-label={`${repo.name} · GitHub`}>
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
        ))}
      </ul>
    </div>
  )
}
