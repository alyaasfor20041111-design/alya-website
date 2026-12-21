import { useEffect, useRef, useState } from 'react'
import { IconArrowUp } from '@tabler/icons-react'
import { WhatsAppIcon } from '../ui/Icons'
import ChatBot from './ChatBot'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/language'

const RADIUS = 25
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function useScrollProgress() {
  const ring = useRef(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const progress = max > 0 ? window.scrollY / max : 0
      ring.current?.setAttribute('stroke-dashoffset', CIRCUMFERENCE * (1 - progress))
      setShowTop(progress > 0.05)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return [ring, showTop]
}

function FloatingButtons() {
  const [ring, showTop] = useScrollProgress()
  const { t } = useLanguage()

  return (
    <div className="fixed end-5 bottom-5 z-40 flex flex-col items-center gap-3 md:end-7 md:bottom-7">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        aria-label={t.floating.top}
        title={t.floating.top}
        tabIndex={showTop ? 0 : -1}
        className={`relative grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-card text-ink shadow-float transition duration-300 hover:text-pink ${
          showTop ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <svg width="56" height="56" viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="28" cy="28" r={RADIUS} fill="none" strokeWidth="3" className="stroke-track" />
          <circle
            ref={ring}
            cx="28"
            cy="28"
            r={RADIUS}
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            className="stroke-pink"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE}
          />
        </svg>
        <IconArrowUp size={20} stroke={2} />
      </button>

      <ChatBot />

      {profile.whatsapp && (
        <a
          href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(t.floating.whatsappMessage)}`}
          target="_blank"
          rel="noreferrer"
          aria-label={t.floating.whatsapp}
          title="WhatsApp"
          className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_rgb(37_211_102/0.4)] transition hover:opacity-90"
        >
          <WhatsAppIcon />
        </a>
      )}
    </div>
  )
}

export default FloatingButtons
