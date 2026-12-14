import { useEffect, useRef, useState } from 'react'
import { IconCheck, IconWorld } from '@tabler/icons-react'
import { useLanguage } from '../../i18n/language'
import { languages } from '../../i18n/languages'

function LanguageSwitcher() {
  const { lang, setLang, t } = useLanguage()
  const [open, setOpen] = useState(false)
  const root = useRef(null)
  const current = languages.find((l) => l.code === lang)

  useEffect(() => {
    if (!open) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !root.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [open])

  const choose = (code) => {
    setLang(code)
    setOpen(false)
  }

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-label={`${t.nav.language}: ${current.short}`}
        aria-haspopup="true"
        aria-expanded={open}
        className="flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-line bg-tint px-2.5 text-sm sm:h-11 sm:px-3 font-semibold text-ink transition-colors hover:text-pink"
      >
        <IconWorld size={19} />
        {current.short}
      </button>
      {open && (
        <ul className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-line bg-card p-1.5 shadow-float">
          {languages.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                lang={l.code}
                onClick={() => choose(l.code)}
                aria-current={l.code === lang}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-start text-[15px] transition ${l.code === lang ? 'bg-ink text-bg' : 'hover:text-pink'}`}
              >
                {l.label}
                {l.code === lang && <IconCheck size={17} />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default LanguageSwitcher
