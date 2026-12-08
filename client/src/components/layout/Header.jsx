import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { IconMenu2, IconX } from '@tabler/icons-react'
import Logo from '../ui/Logo'
import ThemeToggle from '../ui/ThemeToggle'
import { useActiveSection } from '../../hooks/useActiveSection'

const links = [
  { id: 'about', label: 'عنّي' },
  { id: 'awards', label: 'الإنجازات' },
  { id: 'work', label: 'الأعمال' },
  { id: 'articles', label: 'المقالات' },
  { id: 'content', label: 'المحتوى' },
  { id: 'contact', label: 'تواصل' },
]
const ids = links.map((l) => l.id)
const cvUrl = `${import.meta.env.BASE_URL}Alya-Asfour-CV.pdf`

function Header() {
  const { pathname } = useLocation()
  const section = useActiveSection(ids, pathname)
  const active = pathname === '/' ? section : pathname.slice(1)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-header backdrop-blur-md">
      <div className="wrap flex items-center justify-between gap-4 py-4">
        <Logo />

        <nav className="hidden gap-0.5 rounded-full border border-line bg-tint p-1.5 text-[15px] font-medium lg:flex">
          {links.map((link) => (
            <Link
              key={link.id}
              to={`/#${link.id}`}
              className={`rounded-full px-4 py-2 transition ${
                active === link.id ? 'bg-ink text-bg' : 'hover:text-pink'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <ThemeToggle />
          <a
            href={cvUrl}
            download
            className="hidden h-11 items-center rounded-full bg-pink px-5 text-[15px] font-semibold text-white shadow-pink transition hover:opacity-90 sm:flex"
          >
            السيرة الذاتية ↓
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="القائمة"
            aria-expanded={menuOpen}
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-line bg-tint lg:hidden"
          >
            {menuOpen ? <IconX size={20} /> : <IconMenu2 size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="flex flex-col gap-1 border-t border-line px-5 py-4 lg:hidden">
          {links.map((link) => (
            <Link
              key={link.id}
              to={`/#${link.id}`}
              onClick={() => setMenuOpen(false)}
              className={`rounded-2xl px-4 py-3 font-medium ${active === link.id ? 'bg-ink text-bg' : ''}`}
            >
              {link.label}
            </Link>
          ))}
          <a href={cvUrl} download onClick={() => setMenuOpen(false)} className="mt-2 rounded-2xl bg-pink px-4 py-3 text-center font-semibold text-white">
            السيرة الذاتية ↓
          </a>
        </nav>
      )}
    </header>
  )
}

export default Header
