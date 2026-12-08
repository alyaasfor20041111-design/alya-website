import { useEffect, useState } from 'react'
import { RocketIcon, WhatsAppIcon } from '../ui/Icons'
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
    <div className="fixed bottom-5 left-5 z-40 flex flex-col items-start gap-3.5 md:bottom-7 md:left-7">
      <a
        href="#top"
        aria-label="للأعلى"
        title="للأعلى"
        tabIndex={showTop ? 0 : -1}
        className={`group grid h-14 w-14 place-items-center rounded-full border-2 border-pink/30 bg-card shadow-float transition duration-300 hover:border-pink ${
          showTop ? 'opacity-100' : 'pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <span className="transition duration-300 group-hover:-translate-y-1">
          <RocketIcon />
        </span>
      </a>

      {profile.whatsapp && (
        <a
          href={`https://wa.me/${profile.whatsapp}?text=${whatsappMessage}`}
          target="_blank"
          rel="noreferrer"
          aria-label="راسليني على واتساب"
          className="group flex items-center gap-3"
        >
          <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_rgb(37_211_102/0.4)] transition group-hover:-translate-y-0.5">
            <span aria-hidden="true" className="animate-soft-ping absolute inset-0 rounded-full bg-[#25D366]" />
            <span className="relative">
              <WhatsAppIcon />
            </span>
            <i className="absolute top-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-pink" />
          </span>
          <span className="hidden rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold shadow-float md:block">
            احكيني واتساب <span dir="ltr" className="font-hand text-lg text-pink">hi!</span>
          </span>
        </a>
      )}
    </div>
  )
}

export default FloatingButtons
