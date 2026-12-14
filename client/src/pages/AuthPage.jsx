import { useState } from 'react'
import { Link } from 'react-router-dom'
import Field from '../components/auth/Field'
import { LogoMark } from '../components/ui/Logo'
import { isEmail } from '../components/ui/form'
import { useLanguage } from '../i18n/language'

const FIELDS = {
  login: ['email', 'password'],
  register: ['name', 'email', 'password', 'confirm'],
  forgot: ['email'],
}

const TYPES = { name: 'text', email: 'email', password: 'password', confirm: 'password' }
const AUTOCOMPLETE = { name: 'name', email: 'email', password: 'current-password', confirm: 'new-password' }

function validate(mode, form) {
  const errors = {}
  if (!form.name.trim() && FIELDS[mode].includes('name')) errors.name = 'name'
  if (!isEmail(form.email)) errors.email = 'email'
  if (FIELDS[mode].includes('password') && form.password.length < 8) errors.password = 'password'
  if (FIELDS[mode].includes('confirm') && form.confirm !== form.password) errors.confirm = 'confirm'
  return errors
}

function AuthPage({ mode }) {
  const { t } = useLanguage()
  const a = t.auth
  const copy = a[mode]
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(mode, form)
    setErrors(found)
    setSent(!Object.keys(found).length)
  }

  return (
    <section className="hero-bg">
      <title>{`${copy.title} — ${t.meta.suffix}`}</title>
      <div className="wrap grid items-stretch gap-6 py-16 md:py-24 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)]">
        <aside data-stage className="navy-panel relative hidden flex-col justify-between gap-10 overflow-hidden rounded-panel p-10 shadow-deep lg:flex">
          <i aria-hidden="true" className="absolute -end-24 -top-24 size-72 rounded-full bg-pink/25 blur-3xl" />
          <i aria-hidden="true" className="absolute -bottom-28 -start-20 size-72 rounded-full bg-sun/20 blur-3xl" />
          <LogoMark className="relative size-16 rounded-[22px] bg-cream text-[44px] text-navy" />
          <div className="relative flex flex-col gap-3">
            <span data-cue="write" dir="ltr" className="font-hand text-4xl text-pink-light rtl:text-right">
              {copy.hello}
            </span>
            <p data-cue="rise" className="font-ruqaa text-5xl leading-[1.25] font-bold">
              {copy.side}
            </p>
            <p data-cue="rise" className="max-w-sm text-lg text-cream/75">
              {a.sideText}
            </p>
          </div>
          <div data-cue="rise" dir="ltr" className="relative flex flex-col gap-2 rounded-[18px] bg-cream/10 px-[18px] py-3.5">
            <span className="flex justify-between font-hand text-2xl leading-none">
              Alya loading...
              <span className="font-mono text-[13px] text-sun">{copy.progress}</span>
            </span>
            <span className="flex h-2 overflow-hidden rounded-md bg-cream/15">
              <i data-cue="grow" className="origin-left rounded-md bg-pink" style={{ width: copy.progress }} />
            </span>
          </div>
        </aside>

        <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5 rounded-panel border border-line bg-card p-7 shadow-deep md:p-11">
          <div className="flex flex-col gap-2">
            <LogoMark className="mb-3 size-12 rounded-2xl bg-ink text-[32px] text-bg lg:hidden" />
            <h1 className="text-[32px] leading-tight font-semibold md:text-4xl">{copy.title}</h1>
            <p className="text-mut">{copy.text}</p>
          </div>

          {FIELDS[mode].map((field) => (
            <Field key={field} type={TYPES[field]} label={a.fields[field]} value={form[field]} onChange={update(field)} autoComplete={mode === 'register' && field === 'password' ? 'new-password' : AUTOCOMPLETE[field]} placeholder={field === 'email' ? 'you@email.com' : a.placeholders[field]} error={errors[field] && a.errors[errors[field]]} />
          ))}

          {mode === 'login' && (
            <div className="flex flex-wrap items-center justify-between gap-3 text-[15px]">
              <label className="flex cursor-pointer items-center gap-2 text-mut">
                <input type="checkbox" className="size-4 accent-pink" />
                {a.remember}
              </label>
              <Link to="/forgot-password" className="font-semibold text-pink-ink hover:underline">
                {a.forgotLink}
              </Link>
            </div>
          )}

          <button type="submit" className="mt-1 cursor-pointer rounded-2xl bg-pink-deep p-[17px] text-lg font-bold text-white shadow-pink transition hover:opacity-90">
            {copy.submit}
          </button>

          <p role="status" className={sent ? 'rounded-2xl bg-sun-soft p-3.5 text-center text-[15px] text-ink' : 'sr-only'}>
            {sent && a.soon}
          </p>

          <p className="text-center text-[15px] text-mut">
            {copy.switchText}{' '}
            <Link to={copy.switchTo} className="font-semibold text-pink-ink hover:underline">
              {copy.switchLink}
            </Link>
          </p>
        </form>
      </div>
    </section>
  )
}

export default AuthPage
