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

function Logo() {
  const { t } = useLanguage()

  return (
    <Link to="/" className="flex items-center gap-3.5">
      <LogoMark className="h-[50px] w-[50px] rounded-2xl bg-ink text-4xl text-bg" />
      <span className="flex flex-col leading-tight">
        <b className="whitespace-nowrap text-lg font-semibold">{t.name}</b>
        <span className="font-mono text-[11px] tracking-[2px] text-soft" dir="ltr">
          SOFTWARE ENGINEER
        </span>
      </span>
    </Link>
  )
}

export default Logo
