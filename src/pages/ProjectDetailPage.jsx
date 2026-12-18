import { useEffect } from 'react'
import { ArrowLeft, ExternalLink, FileText, Github } from 'lucide-react'
import { Link, useParams } from 'react-router'
import { useTranslation } from 'react-i18next'
import ProjectReadme from '../components/ProjectReadme'
import Seo from '../components/Seo'
import NotFoundPage from './NotFoundPage'
import projectSnapshots from '../data/projectSnapshots.json'
import { getLocalizedProject, getProjectBySlug, hasProjectPage } from '../data/projects'

const copy = {
  en: { back: 'Back to projects', source: 'Source code', live: 'Live app', thesis: 'Thesis (PDF)', readme: 'Project README',
    notice: 'Embedded live from the project’s GitHub repository, so it is shown in its original language.' },
  es: { back: 'Volver a proyectos', source: 'Código fuente', live: 'Ver aplicación', thesis: 'Memoria (PDF)', readme: 'README del proyecto',
    notice: 'Contenido embebido en directo desde el repositorio de GitHub del proyecto: se muestra en su idioma original (inglés) y no cambia con el idioma del sitio.' },
}

export default function ProjectDetailPage({ projectData, live = true }) {
  const { slug } = useParams()
  const { i18n } = useTranslation()
  const rawProject = projectData ?? getProjectBySlug(slug)

  useEffect(() => {
    document.getElementById('main-content')?.focus({ preventScroll: true })
  }, [slug])

  if (!hasProjectPage(rawProject, projectSnapshots)) return <NotFoundPage projectSlug={slug} />

  const project = getLocalizedProject(rawProject, i18n.resolvedLanguage, projectSnapshots)
  const text = copy[project.locale]
  const actions = [
    project.links.github && { href: project.links.github, label: text.source, icon: <Github size={17} aria-hidden="true" /> },
    project.links.live && { href: project.links.live, label: text.live, icon: <ExternalLink size={17} aria-hidden="true" /> },
    project.links.thesis && { href: project.links.thesis, label: text.thesis, icon: <FileText size={17} aria-hidden="true" /> },
  ].filter(Boolean)

  return (
    <main id="main-content" tabIndex="-1" className="project-detail project-readme-page">
      <Seo project={project} />
      <div className="container">
        <nav className="project-readme-nav" aria-label={project.name}>
          <Link to="/#projects" className="back-link"><ArrowLeft size={17} /> {text.back}</Link>
          <div className="project-hero-actions">
            {actions.map(({ href, label, icon }) => (
              <a key={href} className="btn-primary" href={href} target="_blank" rel="noreferrer" aria-label={`${label}: ${project.name}`}>
                {icon} {label}
              </a>
            ))}
          </div>
        </nav>
        <ProjectReadme project={project} label={text.readme} notice={text.notice} live={live} />
      </div>
    </main>
  )
}
