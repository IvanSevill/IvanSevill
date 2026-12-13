import { motion as Motion } from 'framer-motion'
import { BriefcaseBusiness, Cloud, GraduationCap, Plane, Rocket, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { EXPERIENCE_STATUS, resolveExperienceMilestones } from '../data/experience'
import { GitTimeline } from './GitTimeline'

const LANE_COLORS = ['var(--accent-primary)', 'var(--accent-complement)']

const translations = {
  en: {
    intro: 'Where I study, what I build and what comes next.',
    visit: 'Visit website',
    planned: 'Planned',
    master: {
      title: 'Master’s Degree in Software Engineering: Cloud, Data and IT Management', subtitle: 'University of Seville',
      meta: '2027–2028 · Seville, Spain',
      description: 'I want to go deeper into cloud, data and IT management, and into how the systems behind an application are designed, deployed and run. Subject to application and admission.',
    },
    seville: {
      title: 'Software Engineering', subtitle: 'University of Seville', meta: '2023–2027 · Seville, Spain',
      description: 'Programming, architecture, databases, requirements, testing and project management: the full software lifecycle.',
    },
    aws: {
      title: 'Tech Lead Member', subtitle: 'AWS Student Builder Group', meta: 'Nov 2026 – present · University of Seville',
      description: 'I help organise cloud and AWS events for students, and I built the Core Team’s internal web app for events, tasks, availability and check-in.',
    },
    metascope: {
      title: 'Curricular AI Internship', subtitle: 'MetaScope Consulting SL', meta: 'Oct – Nov 2026 · Seville, Spain',
      description: 'Researched and validated new AI approaches, mainly CAG (Cache-Augmented Generation), working with a professional team on real business cases.',
    },
    dathora: {
      title: 'Co-founder (side project)', subtitle: 'Dathora', meta: 'Oct 2026 – present · Seville, Spain',
      description: 'An AI and data startup for SMEs that I run with two partners next to my studies. I own the architecture and turn business needs into technical decisions.',
    },
    erasmus: {
      title: 'Erasmus Exchange', subtitle: 'University of Pannonia', meta: '2024–2025 · Veszprém, Hungary',
      description: 'Parallel Programming and Cloud Programming, studying and working in English every day in an international group.',
    },
  },
  es: {
    intro: 'Dónde estudio, qué construyo y qué viene después.',
    visit: 'Visitar web',
    planned: 'Previsto',
    master: {
      title: 'Máster Universitario en Ingeniería del Software: Cloud, Datos y Gestión de las Tecnologías de la Información', subtitle: 'Universidad de Sevilla',
      meta: '2027–2028 · Sevilla, España',
      description: 'Quiero profundizar en cloud, datos y gestión tecnológica, y en cómo se diseñan, despliegan y mantienen los sistemas que hay detrás de una aplicación. Sujeto a solicitud y admisión.',
    },
    seville: {
      title: 'Ingeniería del Software', subtitle: 'Universidad de Sevilla', meta: '2023–2027 · Sevilla, España',
      description: 'Programación, arquitectura, bases de datos, requisitos, pruebas y gestión de proyectos: el ciclo completo del software.',
    },
    aws: {
      title: 'Tech Lead Member', subtitle: 'AWS Student Builder Group', meta: 'nov 2026 – actualidad · Universidad de Sevilla',
      description: 'Ayudo a organizar eventos de cloud y AWS para estudiantes y construí la web interna del Core Team para eventos, tareas, disponibilidad y check-in.',
    },
    metascope: {
      title: 'Prácticas curriculares de IA', subtitle: 'MetaScope Consulting SL', meta: 'oct – nov 2026 · Sevilla, España',
      description: 'Investigué y validé nuevos enfoques de IA, sobre todo CAG (Cache-Augmented Generation), junto a un equipo profesional y con casos de negocio reales.',
    },
    dathora: {
      title: 'Cofundador (proyecto paralelo)', subtitle: 'Dathora', meta: 'oct 2026 – actualidad · Sevilla, España',
      description: 'Una startup de IA y datos para pymes que llevo con dos socios junto a mis estudios. Me encargo de la arquitectura y traduzco necesidades de negocio en decisiones técnicas.',
    },
    erasmus: {
      title: 'Intercambio Erasmus', subtitle: 'Universidad de Panonia', meta: '2024–2025 · Veszprém, Hungría',
      description: 'Programación Paralela y Programación Cloud, estudiando y trabajando a diario en inglés en un grupo internacional.',
    },
  },
}

const icons = {
  master: <Cloud size={21} aria-hidden="true" />,
  seville: <GraduationCap size={22} aria-hidden="true" />,
  aws: <Users size={21} aria-hidden="true" />,
  metascope: <BriefcaseBusiness size={21} aria-hidden="true" />,
  dathora: <Rocket size={21} aria-hidden="true" />,
  erasmus: <Plane size={20} aria-hidden="true" />,
}

export default function Experience() {
  const { t, i18n } = useTranslation()
  const locale = i18n.resolvedLanguage?.startsWith('es') ? 'es' : 'en'
  const text = translations[locale]
  const items = resolveExperienceMilestones().map((milestone) => {
    const content = text[milestone.id]
    const status = milestone.resolvedStatus
    return {
      ...milestone,
      ...content,
      linkLabel: milestone.url ? `${text.visit}: ${content.title}` : undefined,
      logoLabel: `${text.visit}: ${content.subtitle}`,
      logoTone: milestone.logoTone,
      icon: milestone.logo
        ? <img className="timeline-card__logo" src={milestone.logo} alt="" width="40" height="40" loading="lazy" decoding="async" />
        : icons[milestone.id],
      color: milestone.relationship === 'degree-branch' || milestone.relationship === 'parallel' ? 'var(--accent-complement)' : 'var(--accent-primary)',
      status,
      statusLabel: status === EXPERIENCE_STATUS.PLANNED ? text.planned : undefined,
      current: status === EXPERIENCE_STATUS.CURRENT && !milestone.sideProject,
      planned: status === EXPERIENCE_STATUS.PLANNED || status === EXPERIENCE_STATUS.CONFIRMED,
      mergedLabel: locale === 'es' ? 'integrado en la trayectoria' : 'merged into path',
    }
  })

  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <Motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="section-heading">
          <p className="section-kicker">git log --graph --status</p>
          <h2>{t('experience.title')}</h2>
          <p>{text.intro}</p>
        </Motion.div>
        <GitTimeline items={items} laneColors={LANE_COLORS} surfaceColor="var(--bg-color)" order="desc" mergedFallback={locale === 'es' ? 'integrado' : 'merged'} />
      </div>
    </section>
  )
}
