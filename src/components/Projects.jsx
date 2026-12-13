import { motion as Motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { featuredProjects, getLocalizedProject, projectPath } from '../data/projects'
import RepoCarousel from './RepoCarousel'

export default function Projects() {
  const { t, i18n } = useTranslation()
  const spanish = i18n.resolvedLanguage?.startsWith('es')
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <Motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading">
          <p className="section-kicker">projects --featured</p>
          <h2>{t('projects.title')}</h2>
          <p>{spanish ? 'Cuatro casos con alcance, decisiones y limitaciones verificadas.' : 'Four case studies with verified scope, decisions and limitations.'}</p>
        </Motion.div>

        <div className="featured-project-grid">
          {featuredProjects.map((rawProject, index) => {
            const project = getLocalizedProject(rawProject, i18n.resolvedLanguage)
            const media = project.media[project.coverIndex ?? 0]
            return (
              <Motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.04 }}
                className="project-card"
                data-archived={project.archived ? 'true' : undefined}
              >
                <div className="terminal-bar" aria-hidden="true"><span /><span /><span /><code>{project.slug}.case-study</code></div>
                <div className="project-card__media" aria-hidden="true">
                  {media
                    ? <img src={media.src} width={media.width} height={media.height} loading="lazy" decoding="async" alt="" className={Math.abs(media.width / media.height - 16 / 9) > 0.35 ? 'project-card__media--contain' : undefined} />
                    : <img src={project.architectureImage} loading="lazy" decoding="async" alt="" className="project-card__media--diagram" />}
                </div>
                <div className="project-card-body">
                  <div className="project-card-meta"><span>{project.type}</span><span className={project.archived ? 'project-card-status--archived' : undefined}>{project.status}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.summary}</p>
                  <ul className="tech-list" aria-label={`${project.name} stack`}>
                    {project.stack.slice(0, 5).map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  <div className="project-card-links">
                    <Link className="project-case-study-link" to={projectPath(project.slug)} aria-label={`${t('projects.caseStudy')} · ${project.name}`}>
                      {t('projects.caseStudy')} <span aria-hidden="true">→</span>
                    </Link>
                    {project.links.github && (
                      <a href={project.links.github} target="_blank" rel="noreferrer" aria-label={`${t('projects.source')} · ${project.name}`}>
                        <Github size={17} aria-hidden="true" /> {t('projects.source')}
                      </a>
                    )}
                    {project.links.live && (
                      <a href={project.links.live} target="_blank" rel="noreferrer" aria-label={`${t('projects.live')} · ${project.name}`}>
                        <ExternalLink size={17} aria-hidden="true" /> {t('projects.live')}
                      </a>
                    )}
                  </div>
                </div>
              </Motion.article>
            )
          })}
        </div>

        <RepoCarousel locale={spanish ? 'es' : 'en'} />
      </div>
    </section>
  )
}
