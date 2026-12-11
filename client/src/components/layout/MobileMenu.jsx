import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { IconX } from '@tabler/icons-react'
import Logo from '../ui/Logo'
import { useLanguage } from '../../i18n/language'
import { twoDigits } from '../../utils/format'

function MobileMenu({ open, onClose, links, active }) {
  const { t } = useLanguage()
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    panel.current.querySelector('a').focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      previous?.focus()
    }
  }, [open, onClose])

  return createPortal(
    <div inert={!open} className="lg:hidden">
      <div onClick={onClose} className={`fixed inset-0 z-[60] bg-navy/45 backdrop-blur-sm transition-opacity duration-300 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`} />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        className={`fixed inset-y-0 end-0 z-[70] flex w-[min(20rem,86vw)] flex-col gap-8 overflow-y-auto border-s border-line bg-bg px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-deep transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo onClick={onClose} />
          <button type="button" onClick={onClose} aria-label={t.nav.close} className="grid size-11 cursor-pointer place-items-center rounded-full border border-line bg-tint transition hover:text-pink">
            <IconX size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1">
          {links.map((link, i) => (
            <Link
              key={link.id}
              to={`/#${link.id}`}
              onClick={onClose}
              style={{ transitionDelay: open ? `${120 + i * 45}ms` : '0ms' }}
              className={`flex items-center gap-4 rounded-2xl px-4 py-3.5 text-lg font-medium transition-[background-color,color,opacity,translate] duration-500 ${
                open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
              } ${active === link.id ? 'bg-ink text-bg' : 'hover:bg-tint hover:text-pink'}`}
            >
              <span dir="ltr" className={`font-mono text-xs ${active === link.id ? 'text-sun' : 'text-pink'}`}>
                {twoDigits(i + 1)}
              </span>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-5">
          <Link to="/#contact" onClick={onClose} className="rounded-2xl bg-pink px-4 py-3.5 text-center font-semibold text-white shadow-pink transition hover:opacity-90">
            {t.nav.cv}
          </Link>
          <p dir="ltr" aria-hidden="true" className="text-center font-hand text-3xl text-soft">
            alya loading<span className="text-pink">.</span>
            <span className="text-orange">.</span>
            <span className="text-leaf">.</span>
          </p>
        </div>
      </aside>
    </div>,
    document.body,
  )
}

export default MobileMenu
