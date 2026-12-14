import { useState } from 'react'
import { SectionLabel } from '../ui/SectionTitle'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/language'

const emptyForm = { name: '', email: '', type: 0, message: '', website: '' }

const inputClass = 'rounded-[14px] border border-line bg-bg px-3.5 py-[13px] text-base text-ink outline-none transition placeholder:text-soft focus:border-pink'

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = true
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = true
  if (form.message.trim().length < 10) errors.message = true
  return errors
}

function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const { t } = useLanguage()
  const c = t.contact

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length || status === 'sending') return

    setStatus('sending')
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${profile.email}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `${c.types[form.type]} — ${form.name}`,
          _replyto: form.email,
          _template: 'table',
          _honey: form.website,
          name: form.name,
          email: form.email,
          type: c.types[form.type],
          message: form.message,
        }),
      })
      const data = await res.json()
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message)
      setStatus('sent')
      setForm(emptyForm)
    } catch {
      setStatus('failed')
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex min-w-0 flex-[1_1_480px] flex-col gap-4 rounded-panel border border-line bg-card p-7 shadow-deep md:p-[38px]">
      <b className="text-[22px] font-semibold">{c.formTitle}</b>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[15px] font-medium text-mut">
          {c.name}
          <input type="text" value={form.name} onChange={update('name')} placeholder={c.namePlaceholder} className={inputClass} />
          {errors.name && <span className="text-sm text-pink-ink">{c.errors.name}</span>}
        </label>
        <label className="flex flex-col gap-1.5 text-[15px] font-medium text-mut">
          {c.email}
          <input type="email" dir="ltr" value={form.email} onChange={update('email')} placeholder="you@email.com" className={`${inputClass} rtl:text-right`} />
          {errors.email && <span className="text-sm text-pink-ink">{c.errors.email}</span>}
        </label>
      </div>

      <fieldset className="flex flex-col gap-2 text-[15px] font-medium text-mut">
        <legend className="mb-2">{c.type}</legend>
        <div className="flex flex-wrap gap-2">
          {c.types.map((label, type) => (
            <button
              key={label}
              type="button"
              aria-pressed={form.type === type}
              onClick={() => setForm({ ...form, type })}
              className={`cursor-pointer rounded-full px-4 py-1.5 transition ${form.type === type ? 'bg-ink text-bg' : 'border border-line hover:border-pink'}`}
            >
              {label}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-1.5 text-[15px] font-medium text-mut">
        {c.message}
        <textarea rows="4" value={form.message} onChange={update('message')} placeholder={c.messagePlaceholder} className={`${inputClass} resize-y`} />
        {errors.message && <span className="text-sm text-pink-ink">{c.errors.message}</span>}
      </label>

      <input type="text" name="website" value={form.website} onChange={update('website')} tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <button type="submit" disabled={status === 'sending'} className="cursor-pointer rounded-2xl bg-pink-deep p-[17px] text-lg font-bold text-white shadow-pink transition hover:opacity-90 disabled:cursor-wait disabled:opacity-70">
        {status === 'sending' ? c.sending : c.send}
      </button>

      <p role="status" className={status === 'sent' || status === 'failed' ? `rounded-2xl p-3.5 text-center text-[15px] text-ink ${status === 'sent' ? 'bg-leaf/15' : 'bg-pink/15'}` : 'sr-only'}>
        {status === 'sent' && c.sent}
        {status === 'failed' && c.failed}
      </p>
    </form>
  )
}

function Contact() {
  const { t } = useLanguage()

  return (
    <section id="contact" className="contact-bg">
      <div data-reveal-group className="wrap flex flex-wrap items-start gap-14 pt-28 pb-14 md:pt-[140px] md:pb-[60px]">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-[22px]">
          <SectionLabel number="08" label="CONTACT" />
          <h2 className="font-ruqaa text-8xl leading-none font-bold md:text-[120px] ltr:text-5xl ltr:sm:text-6xl ltr:md:text-[96px]">
            {t.contact.title}
            <br />
            <span className="text-pink">{t.contact.titleMark}</span>
          </h2>
          <p className="text-xl font-light text-mut">{t.contact.text}</p>
          <a href={`mailto:${profile.email}`} dir="ltr" className="self-start border-b-2 border-pink pb-1 font-mono text-[19px] break-all hover:text-pink">
            {profile.email}
          </a>
          <div className="flex flex-wrap gap-2.5 text-[15px] font-semibold">
            {profile.socials
              .filter((s) => s.href)
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-tint px-5 py-[9px] transition hover:border-pink hover:text-pink">
                  {s.label} ↗
                </a>
              ))}
          </div>
        </div>

        <ContactForm />
      </div>
    </section>
  )
}

export default Contact
