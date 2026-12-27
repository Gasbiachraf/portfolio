import { CONTACT } from '../data/profile'
import type { Dict } from '../i18n/fr'

export const TOPICS = ['web', 'research', 'other'] as const
export type Topic = (typeof TOPICS)[number]

export interface ContactForm {
  name: string
  topic: Topic
  message: string
}

export const MESSAGE_MAX = 1000

export function validate(f: ContactForm) {
  const errors: Partial<Record<keyof ContactForm, true>> = {}
  if (f.name.trim().length < 2) errors.name = true
  if (f.message.trim().length < 10 || f.message.length > MESSAGE_MAX) errors.message = true
  return errors
}

export function subject(f: ContactForm, t: Dict) {
  return `${t.contact.topics[f.topic]} — ${f.name.trim()}`
}

export function body(f: ContactForm, t: Dict) {
  return [`${t.contact.greeting}`, '', f.message.trim(), '', `— ${f.name.trim()}`].join('\n')
}

export function mailtoLink(f: ContactForm, t: Dict, to = CONTACT.email) {
  return `mailto:${to}?subject=${encodeURIComponent(subject(f, t))}&body=${encodeURIComponent(body(f, t))}`
}

export function whatsappLink(text: string, number = CONTACT.whatsapp) {
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`
}

export function whatsappFromForm(f: ContactForm, t: Dict) {
  return whatsappLink(`${subject(f, t)}\n\n${body(f, t)}`)
}
