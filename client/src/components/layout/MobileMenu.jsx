import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { IconX } from '@tabler/icons-react'
import Logo from '../ui/Logo'
import { useLanguage } from '../../i18n/language'
import { profile } from '../../data/profile'

function MobileMenu({ open, onClose, links, active }) {
  const { t } = useLanguage()
  const panel = useRef(null)

  useEffect(() => {
    if (!open) return
    const previous = document.activeElement
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.documentElement.style.overflow = 'hidden'
    panel.current.querySelector('nav a').focus()
    return () => {
      document.removeEventListener('keydown', onKey)
      document.documentElement.style.overflow = ''
      previous?.focus()
    }
  }, [open, onClose])

  return createPortal(
    <div inert={!open} className={`fixed inset-0 z-[60] lg:hidden ${open ? '' : 'pointer-events-none'}`}>
      <div onClick={onClose} className={`absolute inset-0 bg-navy/40 transition-opacity duration-500 ease-out ${open ? 'opacity-100' : 'opacity-0'}`} />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        className={`absolute inset-y-0 end-0 flex w-[min(19rem,85vw)] flex-col border-s border-line bg-bg shadow-deep transition-transform duration-500 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${
          open ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <Logo onClick={onClose} />
          <button type="button" onClick={onClose} aria-label={t.nav.close} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line transition-colors hover:border-pink hover:text-pink">
            <IconX size={20} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 overflow-y-auto overscroll-contain px-3 py-4">
          {links.map((link) => {
            const current = active === link.id
            return (
              <Link
                key={link.id}
                to={`/#${link.id}`}
                onClick={onClose}
                aria-current={current ? 'location' : undefined}
                className={`flex items-center gap-3 rounded-xl px-4 py-3 text-lg font-medium transition-colors ${current ? 'bg-tint text-pink' : 'hover:bg-tint hover:text-pink'}`}
              >
                <i className={`size-1.5 rounded-full ${current ? 'bg-pink' : 'bg-line'}`} />
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="mt-auto flex flex-wrap justify-center gap-2 border-t border-line px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-sm font-semibold">
          {profile.socials
            .filter((s) => s.href)
            .map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-line px-4 py-2 transition-colors hover:border-pink hover:text-pink">
                {s.label} {t.ui.external}
              </a>
            ))}
        </div>
      </aside>
    </div>,
    document.body,
  )
}

export default MobileMenu
