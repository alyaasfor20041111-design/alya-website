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
    const timer = setTimeout(leave, 4200)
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
      className={`splash fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-navy text-cream dark:bg-night ${stage === 'out' ? 'splash-out' : ''}`}
    >
      <span className="splash-tile relative flex size-32 flex-col items-center justify-center gap-2 rounded-[38px] bg-cream text-navy shadow-[0_24px_60px_rgb(0_0_0/0.3)] sm:size-36">
        <svg viewBox="0 0 100 100" className="h-[4.5rem] w-[4.5rem] overflow-visible sm:h-20 sm:w-20">
          <text x="50" y="84" textAnchor="middle" className="splash-letter font-hand text-[110px]">
            A
          </text>
        </svg>
        <span className="flex gap-2">
          {dots.map((color, i) => (
            <i key={color} className={`splash-dot size-2.5 rounded-full sm:size-3 ${color}`} style={{ '--i': i }} />
          ))}
        </span>
      </span>

      <b className="splash-name relative mt-8 text-2xl font-semibold sm:text-3xl">{t.name}</b>
      <span dir="ltr" className="splash-role relative mt-1.5 font-mono text-[11px] tracking-[4px] text-cream/60">
        SOFTWARE ENGINEER
      </span>
    </div>
  )
}

export default Splash
