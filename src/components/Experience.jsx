import { motion as Motion } from 'framer-motion'
import { BriefcaseBusiness, Cloud, GraduationCap, Plane, Rocket, Users } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { EXPERIENCE_STATUS, resolveExperienceMilestones } from '../data/experience'
import { GitTimeline } from './GitTimeline'

const LANE_COLORS = ['var(--accent-primary)', 'var(--accent-complement)']

const translations = {
  en: {
    intro: 'A status-driven path: solid work is completed or active; outlined work is confirmed or intended.',
    now: 'NOW', future: 'FUTURE', past: 'PAST', main: 'main path', branch: 'branch from degree', parallel: 'parallel branch', independent: 'independent', visit: 'Visit website',
    statuses: { COMPLETED: 'COMPLETED', CURRENT: 'CURRENT', CONFIRMED: 'CONFIRMED', PLANNED: 'PLANNED', REVIEW: 'PAST · REVIEW PENDING' },
    master: {
      title: 'Master’s Degree in Software Engineering: Cloud, Data and IT Management', subtitle: 'University of Seville',
      meta: 'Intended academic year 2027–2028', location: 'Seville, Spain',
      description: 'I want to take this master’s degree to deepen my knowledge of software engineering, cloud, data and technology management. I’m especially interested in how it connects with my passion for infrastructure: understanding how the systems behind an application are designed, deployed and maintained. It is still a plan, subject to application and admission.',
    },
    seville: {
      title: 'Software Engineering', subtitle: 'University of Seville', meta: '2023–2027 · active', location: 'Seville, Spain',
      description: ['The degree has given me a solid foundation in designing, building and maintaining software, from programming, architecture and databases to requirements, testing and project management.', 'It has also helped me understand the full software lifecycle, solve complex problems and adapt to different technologies and working environments.'],
    },
    aws: {
      title: 'Tech Lead Member', subtitle: 'AWS Student Builder Group', meta: 'Nov 2026 – present', location: 'University of Seville',
      description: ['I help organise the group’s cloud and AWS activities and events for students.', 'I built and maintain the Core Team’s internal web for events, tasks, availability and check-in.'],
    },
    metascope: {
      title: 'Curricular AI Internship', subtitle: 'MetaScope Consulting SL', meta: 'Oct – Nov 2026', location: 'Seville, Spain',
      description: ['Gained practical experience with CAG (Cache-Augmented Generation), exploring its concepts and application in AI-based solutions.', 'Took part in research and validation of emerging Artificial Intelligence approaches.', 'Worked within a professional technology team, adapting technical research to real business contexts.'],
    },
    dathora: {
      title: 'Co-founder & Software Architect', subtitle: 'Dathora', meta: 'Oct 2026 – present', location: 'Seville, Spain · AI and data startup for SMEs',
      description: ['I lead the technical direction of a three-partner team and own the architecture.', 'I turn business needs into technical decisions.'],
    },
    erasmus: {
      title: 'Erasmus Exchange', subtitle: 'University of Pannonia', meta: '2024–2025 · completed', location: 'Veszprém, Hungary',
      description: ['Relevant coursework: Parallel Programming and Cloud Programming.', 'Adapted to a new academic and cultural environment while studying and communicating daily in English within an international setting.'],
    },
  },
  es: {
    intro: 'Un recorrido guiado por estados: lo sólido está completado o activo; lo delineado está confirmado o previsto.',
    now: 'AHORA', future: 'FUTURO', past: 'PASADO', main: 'trayectoria principal', branch: 'rama desde el grado', parallel: 'rama paralela', independent: 'independiente', visit: 'Visitar web',
    statuses: { COMPLETED: 'COMPLETADO', CURRENT: 'ACTUAL', CONFIRMED: 'CONFIRMADO', PLANNED: 'PLANIFICADO', REVIEW: 'PASADO · REVISIÓN PENDIENTE' },
    master: {
      title: 'Máster Universitario en Ingeniería del Software: Cloud, Datos y Gestión de las Tecnologías de la Información', subtitle: 'Universidad de Sevilla',
      meta: 'Curso académico previsto 2027–2028', location: 'Sevilla, España',
      description: 'Quiero cursar este máster para profundizar en ingeniería del software, cloud, datos y gestión tecnológica. Me interesa especialmente lo que puede aportar a mi pasión por la infraestructura: entender mejor cómo se diseñan, despliegan y mantienen los sistemas que hay detrás de una aplicación. Todavía es un plan, sujeto a solicitud y admisión.',
    },
    seville: {
      title: 'Ingeniería del Software', subtitle: 'Universidad de Sevilla', meta: '2023–2027 · activo', location: 'Sevilla, España',
      description: ['La carrera me ha dado una base sólida en diseño, desarrollo y mantenimiento de software, desde programación, arquitectura y bases de datos hasta requisitos, pruebas y gestión de proyectos.', 'También me ha ayudado a entender el ciclo de vida completo del software, resolver problemas complejos y adaptarme a distintas tecnologías y entornos de trabajo.'],
    },
    aws: {
      title: 'Tech Lead Member', subtitle: 'AWS Student Builder Group', meta: 'nov 2026 – actualidad', location: 'Universidad de Sevilla',
      description: ['Ayudo a organizar las actividades y eventos de cloud y AWS del grupo para estudiantes.', 'Construí y mantengo la web interna del Core Team para eventos, tareas, disponibilidad y check-in.'],
    },
    metascope: {
      title: 'Prácticas curriculares de IA', subtitle: 'MetaScope Consulting SL', meta: 'oct – nov 2026', location: 'Sevilla, España',
      description: ['Experiencia práctica con CAG (Cache-Augmented Generation): sus conceptos y su aplicación en soluciones basadas en IA.', 'Participé en tareas de investigación y validación de nuevos enfoques de Inteligencia Artificial.', 'Trabajé dentro de un equipo tecnológico profesional, llevando la investigación técnica a contextos de negocio reales.'],
    },
    dathora: {
      title: 'Cofundador y Software Architect', subtitle: 'Dathora', meta: 'oct 2026 – actualidad', location: 'Sevilla, España · Startup de IA y datos para pymes',
      description: ['Lidero la dirección técnica de un equipo de tres socios y soy responsable de la arquitectura.', 'Traduzco necesidades de negocio en decisiones técnicas.'],
    },
    erasmus: {
      title: 'Intercambio Erasmus', subtitle: 'Universidad de Panonia', meta: '2024–2025 · completado', location: 'Veszprém, Hungría',
      description: ['Asignaturas relevantes: Programación Paralela y Programación Cloud.', 'Me adapté a un nuevo entorno académico y cultural, estudiando y comunicándome a diario en inglés en un contexto internacional.'],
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
  const statusPhase = (status) => status === EXPERIENCE_STATUS.PLANNED || status === EXPERIENCE_STATUS.CONFIRMED
    ? text.future
    : status === EXPERIENCE_STATUS.CURRENT ? text.now : text.past
  const relationship = { main: text.main, 'degree-branch': text.branch, parallel: text.parallel, independent: text.independent, future: text.main }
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
      statusLabel: text.statuses[status],
      phaseLabel: statusPhase(status),
      relationshipLabel: relationship[milestone.relationship],
      current: status === EXPERIENCE_STATUS.CURRENT,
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
        <div className="experience-legend" aria-label={locale === 'es' ? 'Leyenda de estados' : 'Status legend'}>
          <span><i className="legend-solid" />{text.now}: {text.statuses.CURRENT}</span>
          <span><i className="legend-dashed" />{text.future}: {text.statuses.CONFIRMED} / {text.statuses.PLANNED}</span>
        </div>
        <GitTimeline items={items} laneColors={LANE_COLORS} surfaceColor="var(--bg-color)" order="desc" mergedFallback={locale === 'es' ? 'integrado' : 'merged'} />
      </div>
    </section>
  )
}
