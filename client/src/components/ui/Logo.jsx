import { Link } from 'react-router-dom'
import { useLanguage } from '../../i18n/language'

export function LogoMark({ className = '' }) {
  return (
    <span className={`flex flex-col items-center justify-center gap-0.5 font-hand leading-[0.8] ${className}`}>
      A
      <span className="flex gap-1">
        <i className="h-1.5 w-1.5 rounded-full bg-pink" />
        <i className="h-1.5 w-1.5 rounded-full bg-orange" />
        <i className="h-1.5 w-1.5 rounded-full bg-leaf" />
      </span>
    </span>
  )
}

function Logo({ onClick }) {
  const { t } = useLanguage()

  return (
    <Link to="/" onClick={onClick} aria-label={t.name} className="shrink-0 justify-self-start rounded-2xl transition hover:scale-105">
      <LogoMark className="size-11 rounded-2xl bg-ink text-3xl text-bg sm:size-[50px] sm:text-4xl" />
    </Link>
  )
}

export default Logo
