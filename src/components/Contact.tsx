import { useState, type FormEvent } from 'react'
import { AtSign, Download, GraduationCap, MapPin, Phone } from 'lucide-react'
import { CONTACT, LANGUAGES } from '../data/profile'
import { useI18n } from '../i18n'
import { MESSAGE_MAX, TOPICS, mailtoLink, validate, whatsappFromForm, type ContactForm } from '../lib/contact'
import { SocialLinks } from './Layout'
import { WhatsAppIcon } from './ui'

export function Contact({ defaultTopic = 'web' }: { defaultTopic?: ContactForm['topic'] }) {
  const { t, l } = useI18n()
  const c = t.contact
  const [form, setForm] = useState<ContactForm>({ name: '', topic: defaultTopic, message: '' })
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})

  const set = <K extends keyof ContactForm>(key: K, value: ContactForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }))
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }))
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (found.name) return document.getElementById('c-name')?.focus()
    if (found.message) return document.getElementById('c-message')?.focus()
    const via = ((e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null)?.value
    if (via === 'wa') window.open(whatsappFromForm(form, t), '_blank', 'noopener')
    else window.location.href = mailtoLink(form, t)
  }

  const rows = [
    { icon: <AtSign className="size-4" />, label: c.email, value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    { icon: <GraduationCap className="size-4" />, label: c.academic, value: CONTACT.academicEmail, href: `mailto:${CONTACT.academicEmail}` },
    { icon: <Phone className="size-4" />, label: c.phone, value: CONTACT.phone, href: `tel:${CONTACT.phone.replace(/\s/g, '')}` },
    { icon: <MapPin className="size-4" />, label: c.city, value: l(CONTACT.city) },
  ]

  return (
    <section id="contact" className="dotgrid border-t border-ink-line bg-ink py-20 text-snow sm:py-28" aria-labelledby="contact-title">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p className="label text-mint">{c.eyebrow}</p>
          <h2 id="contact-title" className="display mt-3 text-5xl text-balance sm:text-6xl">
            {c.title}
          </h2>
          <p className="mt-4 max-w-md text-mist">{c.text}</p>

          <dl className="mt-8 space-y-4">
            {rows.map((r) => (
              <div key={r.label} className="flex items-start gap-3">
                <dt className="mt-0.5 grid size-8 shrink-0 place-items-center rounded-lg border border-ink-line text-mist">
                  {r.icon}
                  <span className="sr-only">{r.label}</span>
                </dt>
                <dd>
                  <span className="block text-xs text-mist" aria-hidden="true">
                    {r.label}
                  </span>
                  {r.href ? (
                    <a href={r.href} className="font-medium break-all hover:text-mint">
                      {r.value}
                    </a>
                  ) : (
                    <span className="font-medium">{r.value}</span>
                  )}
                </dd>
              </div>
            ))}
          </dl>

          <SocialLinks className="mt-8" />

          <div className="mt-8 flex flex-wrap gap-2">
            <a href={CONTACT.cvDev} download className="btn-dark">
              <Download className="size-4 text-mint" aria-hidden="true" />
              {c.cvDev}
            </a>
            <a href={CONTACT.cvMeca} download className="btn-dark">
              <Download className="size-4 text-copper-2" aria-hidden="true" />
              {c.cvMeca}
            </a>
          </div>

          <p className="mt-8 text-sm text-mist">
            <span className="text-snow">{c.languages} · </span>
            {LANGUAGES.map((lg) => `${l(lg.name)} (${l(lg.level)})`).join(' · ')}
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate className="card-ink h-fit p-6 sm:p-8">
          <h3 className="text-lg font-semibold">{c.form.title}</h3>
          <div className="mt-6 space-y-5">
            <div>
              <label htmlFor="c-name" className="mb-2 block text-sm font-medium">
                {c.form.name}
              </label>
              <input id="c-name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} className="field" aria-invalid={errors.name || undefined} aria-describedby={errors.name ? 'c-name-err' : undefined} />
              {errors.name && (
                <p id="c-name-err" className="mt-1.5 text-sm text-[#ff9a9a]">
                  {c.form.errorName}
                </p>
              )}
            </div>
            <fieldset>
              <legend className="mb-2 text-sm font-medium">{c.form.topic}</legend>
              <div className="flex flex-wrap gap-2">
                {TOPICS.map((topic) => (
                  <label key={topic} className="chip">
                    <input type="radio" name="topic" value={topic} checked={form.topic === topic} onChange={() => set('topic', topic)} className="sr-only" />
                    {c.topics[topic]}
                  </label>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="c-message" className="mb-2 block text-sm font-medium">
                {c.form.message}
              </label>
              <textarea
                id="c-message"
                rows={5}
                maxLength={MESSAGE_MAX}
                placeholder={c.form.placeholder}
                value={form.message}
                onChange={(e) => set('message', e.target.value)}
                className="field resize-y"
                aria-invalid={errors.message || undefined}
                aria-describedby={errors.message ? 'c-message-err' : undefined}
              />
              {errors.message && (
                <p id="c-message-err" className="mt-1.5 text-sm text-[#ff9a9a]">
                  {c.form.errorMessage}
                </p>
              )}
            </div>
          </div>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <button type="submit" name="via" value="mail" className="btn-mint flex-1">
              <AtSign className="size-4" aria-hidden="true" />
              {c.form.sendMail}
            </button>
            <button type="submit" name="via" value="wa" className="btn flex-1 bg-[#178a46] text-white hover:bg-[#127238]">
              <WhatsAppIcon className="size-4" />
              {c.form.sendWa}
            </button>
          </div>
          <p className="mt-4 text-xs text-mist">{c.form.note}</p>
        </form>
      </div>
    </section>
  )
}
