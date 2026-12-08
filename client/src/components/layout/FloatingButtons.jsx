import { useEffect, useState } from 'react'
import { ArrowUpIcon, WhatsAppIcon } from '../ui/Icons'
import { profile } from '../../data/profile'

const whatsappMessage = encodeURIComponent('مرحبا عليا، شفت موقعك وحابب نحكي')

function FloatingButtons() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 600)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-center gap-3 md:bottom-7 md:left-7">
      <a
        href="#top"
        aria-label="للأعلى"
        tabIndex={showTop ? 0 : -1}
        className={`grid h-12 w-12 place-items-center rounded-full border border-line bg-card text-ink shadow-float transition duration-300 hover:text-pink ${
          showTop ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <ArrowUpIcon />
      </a>

      {profile.whatsapp && (
        <a
          href={`https://wa.me/${profile.whatsapp}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          aria-label="راسليني على واتساب"
          className="grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_rgb(37_211_102/0.4)] transition hover:-translate-y-0.5"
        >
          <WhatsAppIcon />
        </a>
      )}
    </div>
  )
}

export default FloatingButtons
