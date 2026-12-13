import { describe, expect, it } from 'vitest'
import {
  EXPERIENCE_STATUS,
  experienceMilestones,
  resolveMilestoneStatus,
  toMadridDateKey,
} from './experience'

const byId = (id) => experienceMilestones.find((milestone) => milestone.id === id)
const scheduled = { statusPolicy: 'scheduled-confirmed', start: '2026-10-05', end: '2026-11-17' }

describe('Experience milestones', () => {
  it('mirrors the CV roles and drops entries the CV does not list', () => {
    expect(experienceMilestones.map(({ id }) => id)).toEqual(['master', 'seville', 'aws', 'metascope', 'dathora', 'erasmus'])
    expect(byId('freelance')).toBeUndefined()
  })

  it('links the organisations that have a public website', () => {
    expect(byId('dathora').url).toBe('https://dathora.com')
    expect(byId('aws').url).toBe('https://private-portal-three.vercel.app/')
    expect(byId('seville').url).toBe('https://www.us.es/estudiar/que-estudiar/oferta-de-grados/grado-en-ingenieria-informatica-ingenieria-del-software')
    expect(byId('master').url).toContain('master-universitario-en-ingenieria-del-software-cloud')
    expect(byId('seville').logoUrl).toBe('https://www.us.es')
    expect(byId('master').logoUrl).toBe('https://www.us.es')
    expect(byId('erasmus').url).toBe('https://international.uni-pannon.hu/')
    expect(byId('metascope').url).toBe('https://metascope.es/')
    expect(experienceMilestones.every(({ url, logo }) => url && logo)).toBe(true)
  })

  it('marks the finished internship as completed and the ongoing roles as current', () => {
    expect(resolveMilestoneStatus(byId('metascope'), '2030-01-01')).toBe(EXPERIENCE_STATUS.COMPLETED)
    expect(resolveMilestoneStatus(byId('dathora'), '2030-01-01')).toBe(EXPERIENCE_STATUS.CURRENT)
    expect(resolveMilestoneStatus(byId('aws'), '2030-01-01')).toBe(EXPERIENCE_STATUS.CURRENT)
  })

  it('never promotes the manual planned master by date', () => {
    expect(resolveMilestoneStatus(byId('master'), '2035-01-01')).toBe(EXPERIENCE_STATUS.PLANNED)
  })
})

describe('Dathora', () => {
  it('is flagged as a side project', () => {
    expect(byId('dathora').sideProject).toBe(true)
    expect(experienceMilestones.filter(({ sideProject }) => sideProject)).toHaveLength(1)
  })
})

describe('Scheduled status policy', () => {
  it('uses Europe/Madrid date-only semantics at the start boundary', () => {
    expect(toMadridDateKey(new Date('2026-10-04T21:59:59Z'))).toBe('2026-10-04')
    expect(toMadridDateKey(new Date('2026-10-04T22:00:00Z'))).toBe('2026-10-05')
    expect(resolveMilestoneStatus(scheduled, new Date('2026-10-04T21:59:59Z'))).toBe(EXPERIENCE_STATUS.CONFIRMED)
    expect(resolveMilestoneStatus(scheduled, new Date('2026-10-04T22:00:00Z'))).toBe(EXPERIENCE_STATUS.CURRENT)
  })

  it('stays current through the inclusive end date and then asks for review', () => {
    expect(resolveMilestoneStatus(scheduled, '2026-11-17')).toBe(EXPERIENCE_STATUS.CURRENT)
    expect(resolveMilestoneStatus(scheduled, '2026-11-18')).toBe(EXPERIENCE_STATUS.REVIEW)
  })
})
