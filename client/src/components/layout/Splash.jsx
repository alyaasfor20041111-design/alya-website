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
    const timer = setTimeout(leave, 2600)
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
      className={`splash fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center gap-6 bg-navy text-cream dark:bg-night ${stage === 'out' ? 'splash-out' : ''}`}
    >
      <span className="splash-tile flex size-36 flex-col items-center justify-center gap-2 rounded-[42px] bg-cream text-navy shadow-float">
        <svg viewBox="0 0 100 100" className="h-20 w-20 overflow-visible">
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
      <span className="splash-text flex flex-col items-center gap-1">
        <b className="text-3xl font-semibold">{t.name}</b>
        <span dir="ltr" className="font-mono text-xs tracking-[3px] text-cream-mut">
          SOFTWARE ENGINEER
        </span>
      </span>
    </div>
  )
}

export default Splash
