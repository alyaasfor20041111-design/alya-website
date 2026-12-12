import { useEffect, useState } from 'react'
import { useLanguage } from '../../i18n/language'

const KEY = 'alya-splash'
const root = document.documentElement
const dots = ['bg-pink', 'bg-orange', 'bg-leaf']

function Splash() {
  const { t } = useLanguage()
  const [stage, setStage] = useState(() => (root.classList.contains('splash') ? 'in' : 'done'))

  useEffect(() => {
    if (stage !== 'in') return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      // private mode: the splash may show again next visit
    }
    const leave = () => setStage('out')
    const timer = setTimeout(leave, 4400)
    window.addEventListener('keydown', leave)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', leave)
    }
  }, [stage])

  useEffect(() => {
    if (stage === 'out') root.classList.remove('splash')
  }, [stage])

  if (stage === 'done') return null

  return (
    <div
      aria-hidden="true"
      onClick={() => setStage('out')}
      onAnimationEnd={(e) => e.target === e.currentTarget && stage === 'out' && setStage('done')}
      className={`splash hero-bg fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-8 overflow-hidden bg-bg text-ink ${stage === 'out' ? 'splash-out' : ''}`}
    >
      <span className="halo absolute size-[520px] rounded-full opacity-70" />

      <span className="splash-logo relative grid size-52 place-items-center sm:size-64">
        <span className="splash-ring absolute inset-0 rounded-full bg-[conic-gradient(from_200deg,var(--color-pink),var(--color-orange),var(--color-sun),var(--color-leaf),var(--color-pink))] p-1.5">
          <span className="block size-full rounded-full bg-bg" />
        </span>
        <span className="splash-tile relative flex size-36 flex-col sm:size-44 items-center justify-center gap-2.5 rounded-[44px] bg-ink text-bg shadow-deep">
          <svg viewBox="0 0 100 100" className="h-20 w-20 overflow-visible sm:h-24 sm:w-24">
            <text x="50" y="84" textAnchor="middle" className="splash-letter font-hand text-[110px]">
              A
            </text>
          </svg>
          <span className="flex gap-2">
            {dots.map((color, i) => (
              <i key={color} className={`splash-dot size-3 rounded-full ${color}`} style={{ '--i': i }} />
            ))}
          </span>
        </span>
      </span>

      <span className="relative flex flex-col items-center gap-2 text-center">
        <span dir="ltr" className="splash-hello font-hand text-4xl leading-none text-pink">
          {t.hero.hello}
        </span>
        <b className="splash-name font-ruqaa text-6xl leading-[1.2] font-bold sm:text-7xl ltr:text-5xl ltr:sm:text-6xl">
          {t.hero.first} <span className="text-pink">{t.hero.last}</span>
        </b>
        <span dir="ltr" className="splash-role mt-1 font-mono text-xs tracking-[4px] text-soft">
          SOFTWARE ENGINEER
        </span>
      </span>
    </div>
  )
}

export default Splash
