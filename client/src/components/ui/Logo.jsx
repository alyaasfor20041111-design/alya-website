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
    <Link to="/" onClick={onClick} className="flex min-w-0 items-center gap-2.5 justify-self-start sm:gap-3.5">
      <LogoMark className="size-11 shrink-0 rounded-2xl bg-ink text-3xl text-bg sm:size-[50px] sm:text-4xl" />
      <span className="flex flex-col leading-tight">
        <b className="whitespace-nowrap text-base font-semibold sm:text-lg">{t.name}</b>
        <span className="font-mono text-[10px] tracking-[1.5px] text-soft max-[379px]:hidden sm:text-[11px] sm:tracking-[2px]" dir="ltr">
          SOFTWARE ENGINEER
        </span>
      </span>
    </Link>
  )
}

export default Logo
