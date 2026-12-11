import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconMenu2, IconX } from '@tabler/icons-react'
import Logo from '../ui/Logo'
import LanguageSwitcher from '../ui/LanguageSwitcher'
import ThemeToggle from '../ui/ThemeToggle'
import { useLanguage } from '../../i18n/language'
import { useActiveSection } from '../../hooks/useActiveSection'

const ids = ['about', 'awards', 'work', 'articles', 'content', 'contact']

function Header() {
  const { pathname } = useLocation()
  const section = useActiveSection(ids, pathname)
  const active = pathname === '/' ? section : pathname.split('/')[1]
  const [menuOpen, setMenuOpen] = useState(false)
  const { t } = useLanguage()
  const links = ids.map((id) => ({ id, label: t.nav[id] }))

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-header backdrop-blur-md">
      <div className="wrap flex items-center justify-between gap-3 py-3 sm:gap-4 sm:py-4">
        <Logo />

        <nav className="hidden gap-0.5 rounded-full border border-line bg-tint p-1.5 text-sm font-medium lg:flex xl:text-[15px]">
          {links.map((link) => (
            <Link key={link.id} to={`/#${link.id}`} className={`rounded-full px-3 py-2 transition xl:px-4 ${active === link.id ? 'bg-ink text-bg' : 'hover:text-pink'}`}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link to="/#contact" className="hidden h-11 items-center rounded-full bg-pink px-5 text-[15px] font-semibold text-white shadow-pink transition hover:opacity-90 sm:flex">
            {t.nav.cv}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={t.nav.menu}
            aria-expanded={menuOpen}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-tint sm:size-11 lg:hidden"
          >
            {menuOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-line px-5 py-4 lg:hidden">
          {links.map((link) => (
            <Link key={link.id} to={`/#${link.id}`} onClick={() => setMenuOpen(false)} className={`rounded-2xl px-4 py-3 font-medium ${active === link.id ? 'bg-ink text-bg' : ''}`}>
              {link.label}
            </Link>
          ))}
          <Link to="/#contact" onClick={() => setMenuOpen(false)} className="mt-2 rounded-2xl bg-pink px-4 py-3 text-center font-semibold text-white">
            {t.nav.cv}
          </Link>
        </nav>
      )}
    </header>
  )
}

export default Header
