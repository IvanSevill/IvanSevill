export const EXPERIENCE_STATUS = Object.freeze({
  COMPLETED: 'COMPLETED',
  CURRENT: 'CURRENT',
  CONFIRMED: 'CONFIRMED',
  PLANNED: 'PLANNED',
  REVIEW: 'REVIEW',
})

export const experienceMilestones = [
  {
    id: 'master',
    statusPolicy: 'manual',
    status: EXPERIENCE_STATUS.PLANNED,
    start: '2027-09-01',
    end: null,
    relationship: 'future',
    logo: '/logos/us.webp',
    url: 'https://www.us.es/estudiar/que-estudiar/oferta-de-masteres/master-universitario-en-ingenieria-del-software-cloud',
    logoUrl: 'https://www.us.es',
    logoTone: 'light',
  },
  {
    id: 'seville',
    statusPolicy: 'manual',
    status: EXPERIENCE_STATUS.CURRENT,
    start: '2023-09-01',
    end: '2027-06-30',
    relationship: 'main',
    logo: '/logos/us.webp',
    url: 'https://www.us.es/estudiar/que-estudiar/oferta-de-grados/grado-en-ingenieria-informatica-ingenieria-del-software',
    logoUrl: 'https://www.us.es',
    logoTone: 'light',
  },
  {
    id: 'aws',
    statusPolicy: 'manual',
    status: EXPERIENCE_STATUS.CURRENT,
    start: '2026-11-01',
    end: null,
    relationship: 'degree-branch',
    url: 'https://private-portal-three.vercel.app/',
    logo: '/logos/aws-sbg.webp',
  },
  {
    id: 'metascope',
    statusPolicy: 'manual',
    status: EXPERIENCE_STATUS.COMPLETED,
    start: '2026-10-05',
    end: '2026-11-17',
    relationship: 'degree-branch',
    url: 'https://metascope.es/',
    logo: '/logos/metascope.webp',
    logoTone: 'light',
  },
  {
    id: 'dathora',
    statusPolicy: 'manual',
    status: EXPERIENCE_STATUS.CURRENT,
    start: '2026-10-01',
    end: null,
    relationship: 'parallel',
    sideProject: true,
    url: 'https://dathora.com',
    logo: '/logos/dathora.svg',
  },
  {
    id: 'erasmus',
    statusPolicy: 'manual',
    status: EXPERIENCE_STATUS.COMPLETED,
    start: '2024-09-01',
    end: '2025-06-30',
    relationship: 'degree-branch',
    logo: '/logos/pannonia.webp',
    url: 'https://international.uni-pannon.hu/',
  },
]

const madridDateFormatter = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Europe/Madrid',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export function toMadridDateKey(value = new Date()) {
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) throw new TypeError('Invalid date value')
  return madridDateFormatter.format(date)
}

export function resolveMilestoneStatus(milestone, now = new Date()) {
  if (milestone.statusPolicy === 'manual') return milestone.status
  if (milestone.statusPolicy !== 'scheduled-confirmed') {
    throw new TypeError(`Unknown status policy: ${milestone.statusPolicy}`)
  }

  const today = toMadridDateKey(now)
  if (today < milestone.start) return EXPERIENCE_STATUS.CONFIRMED
  if (today <= milestone.end) return EXPERIENCE_STATUS.CURRENT
  return EXPERIENCE_STATUS.REVIEW
}

export function resolveExperienceMilestones(now = new Date()) {
  return experienceMilestones.map((milestone) => ({
    ...milestone,
    resolvedStatus: resolveMilestoneStatus(milestone, now),
  }))
}
