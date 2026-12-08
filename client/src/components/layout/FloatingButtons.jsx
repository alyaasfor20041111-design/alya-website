import { useEffect, useState } from 'react'
import { IconArrowUp } from '@tabler/icons-react'
import { WhatsAppIcon } from '../ui/Icons'
import { profile } from '../../data/profile'

const whatsappMessage = encodeURIComponent('مرحبا عليا، شفت موقعك وحابب نحكي')
const RADIUS = 25
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

function useScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? window.scrollY / max : 0)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return progress
}

function FloatingButtons() {
  const progress = useScrollProgress()
  const showTop = progress > 0.05

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-center gap-3 md:bottom-7 md:left-7">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        aria-label="للأعلى"
        title="للأعلى"
        tabIndex={showTop ? 0 : -1}
        className={`relative grid h-14 w-14 cursor-pointer place-items-center rounded-full bg-card text-ink shadow-float transition duration-300 hover:text-pink ${
          showTop ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <svg width="56" height="56" viewBox="0 0 56 56" className="absolute inset-0 -rotate-90" aria-hidden="true">
          <circle cx="28" cy="28" r={RADIUS} fill="none" strokeWidth="3" className="stroke-track" />
          <circle
            cx="28"
            cy="28"
            r={RADIUS}
            fill="none"
            strokeWidth="3"
            strokeLinecap="round"
            className="stroke-pink transition-[stroke-dashoffset] duration-150"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={CIRCUMFERENCE * (1 - progress)}
          />
        </svg>
        <IconArrowUp size={20} stroke={2} />
      </button>

      {profile.whatsapp && (
        <a
          href={`https://wa.me/${profile.whatsapp.replace(/\D/g, '')}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          aria-label="راسليني على واتساب"
          title="واتساب"
          className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_rgb(37_211_102/0.4)] transition hover:-translate-y-0.5"
        >
          <WhatsAppIcon />
        </a>
      )}
    </div>
  )
}

export default FloatingButtons
