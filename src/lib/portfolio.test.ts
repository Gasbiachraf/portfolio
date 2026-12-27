import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { fr } from '../i18n/fr'
import { en } from '../i18n/en'
import { CONTACT, EARLIER_PROJECTS, SHOWCASES, TALKS, TIMELINE } from '../data/profile'
import { CERAMIC_E, METAL_E, ceramicFraction, meanModulus, profile, youngModulus } from './fgm'
import { body, mailtoLink, subject, validate, whatsappFromForm } from './contact'

describe('FGM power law', () => {
  it('is pure metal at the bottom and pure ceramic at the top', () => {
    for (const p of [0.5, 1, 2, 10]) {
      expect(youngModulus(-0.5, p)).toBeCloseTo(METAL_E)
      expect(youngModulus(0.5, p)).toBeCloseTo(CERAMIC_E)
    }
  })

  it('p = 0 gives a fully ceramic plate, p = 1 a linear profile', () => {
    expect(youngModulus(-0.3, 0)).toBe(CERAMIC_E)
    expect(youngModulus(0, 1)).toBeCloseTo((METAL_E + CERAMIC_E) / 2)
    expect(ceramicFraction(2, 3)).toBe(1)
  })

  it('closed-form mean matches numerical integration', () => {
    for (const p of [0.2, 1, 5]) {
      const pts = profile(p, 2001)
      const dz = 1 / (pts.length - 1)
      const trapezoid = pts.slice(1).reduce((sum, [, e], i) => sum + ((e + pts[i][1]) / 2) * dz, 0)
      expect(trapezoid).toBeCloseTo(meanModulus(p), 1)
    }
  })

  it('a more metallic plate (higher p) is less stiff on average', () => {
    expect(meanModulus(10)).toBeLessThan(meanModulus(2))
    expect(meanModulus(2)).toBeLessThan(meanModulus(0.5))
  })
})

describe('contact form', () => {
  const form = { name: 'Sara L.', topic: 'research' as const, message: 'Bonjour, une collaboration sur les FGM ?' }

  it('validates name and message length', () => {
    expect(validate(form)).toEqual({})
    expect(validate({ ...form, name: 'S' })).toEqual({ name: true })
    expect(validate({ ...form, message: 'court' })).toEqual({ message: true })
  })

  it('builds localized subject, mailto and WhatsApp links', () => {
    expect(subject(form, fr)).toBe('Recherche / collaboration — Sara L.')
    expect(subject(form, en)).toBe('Research / collaboration — Sara L.')
    expect(body(form, fr).startsWith('Bonjour Achraf,')).toBe(true)
    expect(mailtoLink(form, fr)).toMatch(/^mailto:gasbi\.achraf@gmail\.com\?subject=Recherche/)
    expect(whatsappFromForm(form, en)).toMatch(/^https:\/\/wa\.me\/212689226137\?text=Research/)
  })
})

describe('content', () => {
  const pub = (p: string) => resolve(__dirname, '../../public', p.replace(/^\//, ''))

  it('every referenced image and CV exists', () => {
    for (const s of SHOWCASES) for (const w of [640, 1280]) expect(existsSync(pub(`img/${s.image}-${w}.webp`)), s.image).toBe(true)
    for (const p of EARLIER_PROJECTS) expect(existsSync(pub(`img/${p.image}.webp`)), p.image).toBe(true)
    for (const f of ['img/achraf-480.webp', 'img/achraf-960.webp', 'img/poster-iocm-2025.webp', 'img/og.webp', CONTACT.cvDev, CONTACT.cvMeca]) expect(existsSync(pub(f)), f).toBe(true)
  })

  it('links are absolute https URLs', () => {
    for (const url of [CONTACT.linkedin, CONTACT.github, CONTACT.orcid, ...SHOWCASES.map((s) => s.url), ...EARLIER_PROJECTS.map((p) => p.url)]) {
      expect(url).toMatch(/^https:\/\//)
    }
  })

  it('talks are listed newest first and every timeline step has both languages', () => {
    const dates = TALKS.map((t) => t.date)
    expect([...dates].sort().reverse()).toEqual(dates)
    for (const s of TIMELINE) {
      expect(s.title.fr && s.title.en).toBeTruthy()
      expect(s.place.fr && s.place.en).toBeTruthy()
    }
  })

  it('French and English dictionaries have the same shape', () => {
    const keys = (o: object): string[] =>
      Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' && !Array.isArray(v) ? keys(v).map((s) => `${k}.${s}`) : [k]))
    expect(keys(en).sort()).toEqual(keys(fr).sort())
  })
})
