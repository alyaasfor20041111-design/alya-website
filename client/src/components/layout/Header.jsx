import { useCallback, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconMenu2 } from '@tabler/icons-react'
import Logo from '../ui/Logo'
import LanguageSwitcher from '../ui/LanguageSwitcher'
import ThemeToggle from '../ui/ThemeToggle'
import MobileMenu from './MobileMenu'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/language'
import { useActiveSection } from '../../hooks/useActiveSection'

const ids = ['about', 'awards', 'work', 'articles', 'content', 'contact']

function Header() {
  const { pathname } = useLocation()
  const section = useActiveSection(ids, pathname)
  const active = pathname === '/' ? section : pathname.split('/')[1]
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = useCallback(() => setMenuOpen(false), [])
  const { t } = useLanguage()
  const links = ids.map((id) => ({ id, label: t.nav[id] }))

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-header backdrop-blur-md">
      <div className="wrap flex items-center justify-between gap-3 py-3 sm:gap-4 sm:py-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <Logo />

        <nav className="hidden gap-0.5 rounded-full border border-line bg-tint p-1.5 text-sm font-medium lg:flex xl:text-[15px]">
          {links.map((link) => (
            <Link key={link.id} to={`/#${link.id}`} className={`rounded-full px-3 py-2 transition xl:px-4 ${active === link.id ? 'bg-ink text-bg' : 'hover:text-pink'}`}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5 lg:justify-self-end">
          <LanguageSwitcher />
          <ThemeToggle />
          <a href={profile.cv} download className="hidden h-11 items-center rounded-full bg-pink-deep px-4 text-sm font-semibold xl:px-5 xl:text-[15px] text-white shadow-pink transition hover:opacity-90 sm:flex">
            {t.nav.cv}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label={t.nav.menu}
            aria-expanded={menuOpen}
            className="grid size-10 cursor-pointer place-items-center rounded-full border border-line bg-tint sm:size-11 lg:hidden"
          >
            <IconMenu2 size={20} />
          </button>
        </div>
      </div>

      <MobileMenu open={menuOpen} onClose={closeMenu} links={links} active={active} />
    </header>
  )
}

export default Header
