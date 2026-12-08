import { useState } from 'react'
import { profile } from '../../data/profile'

const requestTypes = ['فرصة تدريب', 'مشروع موقع', 'تعاون بالمحتوى', 'غير ذلك']
const emptyForm = { name: '', email: '', type: requestTypes[0], message: '' }

const inputClass = 'rounded-[14px] border border-line bg-bg px-3.5 py-[13px] text-base text-ink outline-none transition placeholder:text-soft focus:border-pink'

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'اكتب اسمك'
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = 'الإيميل مش صحيح'
  if (form.message.trim().length < 10) errors.message = 'الرسالة قصيرة كتير'
  return errors
}

function ContactForm() {
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length) return

    const subject = `${form.type} — ${form.name}`
    const body = `${form.message}\n\n${form.name}\n${form.email}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
    setForm(emptyForm)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex min-w-0 flex-[1_1_480px] flex-col gap-4 rounded-panel border border-line bg-card p-7 shadow-deep md:p-[38px]">
      <b className="text-[22px] font-semibold">احكيلي عن فكرتك</b>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-[15px] font-medium text-mut">
          الاسم
          <input type="text" value={form.name} onChange={update('name')} placeholder="اسمك" className={inputClass} />
          {errors.name && <span className="text-sm text-pink">{errors.name}</span>}
        </label>
        <label className="flex flex-col gap-1.5 text-[15px] font-medium text-mut">
          الإيميل
          <input type="email" dir="ltr" value={form.email} onChange={update('email')} placeholder="you@email.com" className={`${inputClass} text-right`} />
          {errors.email && <span className="text-sm text-pink">{errors.email}</span>}
        </label>
      </div>

      <fieldset className="flex flex-col gap-2 text-[15px] font-medium text-mut">
        <legend className="mb-2">نوع الطلب</legend>
        <div className="flex flex-wrap gap-2">
          {requestTypes.map((type) => (
            <button
              key={type}
              type="button"
              aria-pressed={form.type === type}
              onClick={() => setForm({ ...form, type })}
              className={`cursor-pointer rounded-full px-4 py-1.5 transition ${
                form.type === type ? 'bg-ink text-bg' : 'border border-line hover:border-pink'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="flex flex-col gap-1.5 text-[15px] font-medium text-mut">
        الرسالة
        <textarea rows="4" value={form.message} onChange={update('message')} placeholder="احكيلي عن فكرتك…" className={`${inputClass} resize-y`} />
        {errors.message && <span className="text-sm text-pink">{errors.message}</span>}
      </label>

      <button type="submit" className="cursor-pointer rounded-2xl bg-pink p-[17px] text-lg font-bold text-white shadow-pink transition hover:-translate-y-0.5">
        أرسل الرسالة ←
      </button>

      {sent && (
        <p role="status" className="rounded-2xl bg-leaf/15 p-3.5 text-center text-[15px] text-ink">
          انفتح تطبيق الإيميل عندك والرسالة جاهزة — بس اضغط «إرسال».
        </p>
      )}
    </form>
  )
}

function Contact() {
  return (
    <section
      id="contact"
      className="bg-[radial-gradient(circle_at_80%_30%,rgb(226_85_123/0.12),transparent_40%),linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[size:auto,56px_56px,56px_56px]"
    >
      <div className="wrap flex flex-wrap items-start gap-14 pt-28 pb-14 md:pt-[140px] md:pb-[60px]">
        <div className="flex flex-[1_1_440px] flex-col gap-[22px]">
          <span dir="ltr" className="flex items-center justify-end gap-3 font-mono text-[13px] tracking-[4px] text-pink">
            <span>08</span>
            <i className="h-px w-10 bg-current" />
            <span>CONTACT</span>
          </span>
          <h2 className="font-ruqaa text-8xl leading-none font-bold md:text-[120px]">
            خلّينا
            <br />
            <span className="text-pink">نحكي.</span>
          </h2>
          <p className="text-xl font-light text-mut">مشروع، فرصة تدريب، أو حديث عن البرمجة — بردّ على كل رسالة.</p>
          <a href={`mailto:${profile.email}`} dir="ltr" className="self-start border-b-2 border-pink pb-1 font-mono text-[19px] break-all hover:text-pink">
            {profile.email}
          </a>
          <div className="flex flex-wrap gap-2.5 text-[15px] font-semibold">
            {profile.socials.map((s) => (
              <a key={s.label} href={s.href || '#'} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-tint px-5 py-[9px] transition hover:border-pink hover:text-pink">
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
