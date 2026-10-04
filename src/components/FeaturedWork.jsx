import { Link } from 'react-router'
import { useTranslation } from 'react-i18next'
import { featuredProjects, getLocalizedProject, projectPath } from '../data/projects'

const previewCases = [
  { slug: 'kaiprompt', featureIndex: 0 },
  { slug: 'gymhub', featureIndex: 2 },
  { slug: 'aiss-miner', featureIndex: 1 },
]

export default function FeaturedWork() {
  const { t, i18n } = useTranslation()

  return (
    <section className="work-preview" aria-labelledby="work-preview-heading">
      <div className="container">
        <header className="work-preview__header">
          <p className="section-kicker">selected --work</p>
          <h2 id="work-preview-heading">{t('workPreview.title')}</h2>
          <p>{t('workPreview.intro')}</p>
        </header>

        <div className="work-preview__grid">
          {previewCases.map(({ slug, featureIndex }) => {
            const project = getLocalizedProject(featuredProjects.find((item) => item.slug === slug), i18n.resolvedLanguage)
            const media = project.media[0]

            return (
              <article key={slug} className="work-preview__item">
                <figure className="work-preview__visual">
                  <img src={media.src} width={media.width} height={media.height} loading="lazy" decoding="async" alt={media.alt[project.locale]} />
                  <figcaption>{media.caption[project.locale]}</figcaption>
                </figure>
                <div className="work-preview__body">
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3>{project.name}</h3>
                  <p>{project.features[featureIndex]}</p>
                  <Link to={projectPath(slug)} aria-label={`${t('projects.caseStudy')} · ${project.name}`}>
                    {t('projects.caseStudy')} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            )
          })}
        </div>

        <a className="work-preview__all" href="#projects">
          {t('workPreview.allProjects')} <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  )
}
