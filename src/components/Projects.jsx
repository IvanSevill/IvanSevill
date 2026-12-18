import { motion as Motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { featuredProjects, getLocalizedProject, projectPath } from '../data/projects'
import projectSnapshots from '../data/projectSnapshots.json'
import RepoCarousel from './RepoCarousel'

const MAX_TAGS = 6

export default function Projects() {
  const { t, i18n } = useTranslation()
  const spanish = i18n.resolvedLanguage?.startsWith('es')
  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <Motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading">
          <p className="section-kicker">projects --featured</p>
          <h2>{t('projects.title')}</h2>
          <p>{spanish ? 'Una selección de proyectos; cada uno abre su README de GitHub.' : 'A hand-picked selection; each one opens its GitHub README.'}</p>
        </Motion.div>

        <div className="featured-project-grid">
          {featuredProjects.map((rawProject, index) => {
            const project = getLocalizedProject(rawProject, i18n.resolvedLanguage, projectSnapshots)
            const { image } = project
            return (
              <Motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: index * 0.04 }}
                className="project-card"
              >
                <div className="terminal-bar" aria-hidden="true"><span /><span /><span /><code>{project.slug}</code></div>
                <div className="project-card__media" aria-hidden="true">
                  <img src={image.src} width={image.width} height={image.height} loading="lazy" decoding="async" alt="" className={Math.abs(image.width / image.height - 16 / 9) > 0.35 ? 'project-card__media--contain' : undefined} />
                </div>
                <div className="project-card-body">
                  <h3>{project.name}</h3>
                  {project.summary && <p>{project.summary}</p>}
                  {project.tags.length > 0 && (
                    <ul className="tech-list" aria-label={`${project.name} tags`}>
                      {project.tags.slice(0, MAX_TAGS).map((tag) => <li key={tag}>#{tag}</li>)}
                    </ul>
                  )}
                  <div className="project-card-links">
                    {project.hasPage && (
                      <Link className="project-case-study-link" to={projectPath(project.slug)} aria-label={`${t('projects.caseStudy')} · ${project.name}`}>
                        {t('projects.caseStudy')} <span aria-hidden="true">→</span>
                      </Link>
                    )}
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
