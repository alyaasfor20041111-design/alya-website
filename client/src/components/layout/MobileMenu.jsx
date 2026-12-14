import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { IconX } from '@tabler/icons-react'
import Logo from '../ui/Logo'
import { useLanguage } from '../../i18n/language'
import { twoDigits } from '../../utils/format'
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

  const reveal = (i) => ({
    style: { transitionDelay: open ? `${140 + i * 50}ms` : '0ms' },
    className: `transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? 'translate-x-0 opacity-100' : 'opacity-0 ltr:translate-x-6 rtl:-translate-x-6'}`,
  })

  const footer = reveal(links.length)

  return createPortal(
    <div inert={!open} className={`fixed inset-0 z-[60] overflow-hidden lg:hidden ${open ? '' : 'pointer-events-none'}`}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-navy/50 backdrop-blur-[6px] transition-opacity duration-500 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={t.nav.menu}
        className={`absolute inset-y-3 end-3 flex w-[min(21rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[30px] border border-line bg-bg shadow-deep transition-[translate,opacity,scale] duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          open ? 'translate-x-0 scale-100 opacity-100' : 'scale-95 opacity-0 ltr:translate-x-[110%] rtl:-translate-x-[110%]'
        }`}
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(var(--grid)_1px,transparent_1px),linear-gradient(90deg,var(--grid)_1px,transparent_1px)] bg-[size:28px_28px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-24 -end-24 size-64 rounded-full bg-pink/15 blur-3xl" />

        <div className="relative flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <Logo onClick={onClose} />
          <button type="button" onClick={onClose} aria-label={t.nav.close} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full border border-line bg-card transition hover:rotate-90 hover:border-pink hover:text-pink">
            <IconX size={20} />
          </button>
        </div>

        <nav className="relative flex flex-col gap-1 overflow-x-hidden overflow-y-auto overscroll-contain px-4 py-5 [scrollbar-width:thin] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:border-0 [&::-webkit-scrollbar-track]:bg-transparent">
          {links.map((link, i) => {
            const current = active === link.id
            const { style, className } = reveal(i)
            return (
              <Link
                key={link.id}
                to={`/#${link.id}`}
                onClick={onClose}
                aria-current={current ? 'location' : undefined}
                style={style}
                className={`group flex items-center gap-4 rounded-2xl px-4 py-3.5 text-lg font-medium ${className} ${current ? 'bg-ink text-bg' : 'hover:bg-card hover:text-pink'}`}
              >
                <span dir="ltr" className={`font-mono text-xs ${current ? 'text-sun' : 'text-pink'}`}>
                  {twoDigits(i + 1)}
                </span>
                <span className="grow">{link.label}</span>
                <span aria-hidden="true" className={`transition ${current ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                  {t.ui.next}
                </span>
              </Link>
            )
          })}
        </nav>

        <div style={footer.style} className={`relative mt-auto flex flex-col gap-4 border-t border-line px-5 pt-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] ${footer.className}`}>
          <a href={profile.cv} download onClick={onClose} className="rounded-2xl bg-pink-deep px-4 py-3.5 text-center font-semibold text-white shadow-pink transition hover:opacity-90">
            {t.nav.cv}
          </a>
          <div className="flex flex-wrap justify-center gap-2 text-sm font-semibold">
            {profile.socials
              .filter((s) => s.href)
              .map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="rounded-full border border-line bg-card px-4 py-2 transition hover:border-pink hover:text-pink">
                  {s.label} {t.ui.external}
                </a>
              ))}
          </div>
          <p dir="ltr" aria-hidden="true" className="text-center font-hand text-3xl leading-none text-soft">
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
