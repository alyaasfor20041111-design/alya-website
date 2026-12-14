import { useEffect, useRef, useState } from 'react'
import { IconBrandPython, IconMoon, IconPlayerPlayFilled, IconPuzzle, IconX } from '@tabler/icons-react'
import reelChallenge from '../../assets/images/reel-challenge.jpg'
import reelLists from '../../assets/images/reel-lists.jpg'
import reelSlicing from '../../assets/images/reel-slicing.jpg'
import { LogoMark } from '../ui/Logo'
import { SectionLabel } from '../ui/SectionTitle'
import { profile } from '../../data/profile'
import { useLanguage } from '../../i18n/language'

const instagram = profile.socials.find((s) => s.label === 'Instagram').href

const reelMedia = [
  { image: reelSlicing, video: '', Icon: IconBrandPython, color: 'var(--color-orange)' },
  { image: reelLists, video: '', Icon: IconMoon, color: 'var(--color-leaf)' },
  { image: reelChallenge, video: '', Icon: IconPuzzle, color: 'var(--color-pink-light)' },
]

function Reel({ reel, onPlay }) {
  const { t } = useLanguage()
  const { image, video, alt, title, text, Icon, color, badge } = reel
  const action = video ? { as: 'button', props: { type: 'button', onClick: () => onPlay(reel) } } : { as: 'a', props: { href: instagram, target: '_blank', rel: 'noreferrer' } }
  const Tag = action.as

  return (
    <li className="flex flex-col gap-3 sm:even:-translate-y-6">
      <Tag
        {...action.props}
        aria-label={video ? t.content.play(alt) : t.content.onInstagram(alt)}
        className="group relative block overflow-hidden rounded-2xl border-[3px] border-navy sm:rounded-[22px] sm:border-4 shadow-[0_24px_50px_rgb(27_39_64/0.3)]"
      >
        <img src={image} alt={alt} loading="lazy" decoding="async" className="aspect-[9/16] w-full object-cover transition duration-500 group-hover:scale-105" />
        {badge && <span className="absolute start-2 top-2 sm:start-3 sm:top-3 rounded-full bg-pink-deep px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap sm:px-3 sm:py-1 sm:text-xs text-white">{badge}</span>}
        <span className="absolute end-2 bottom-2 grid h-8 w-8 sm:end-3 sm:bottom-3 sm:h-10 sm:w-10 place-items-center rounded-full bg-navy/75 text-white backdrop-blur transition group-hover:scale-110 group-hover:bg-pink">
          <IconPlayerPlayFilled size={16} />
        </span>
      </Tag>
      <div className="flex items-center gap-2.5">
        <span className="hidden h-9 w-9 flex-none place-items-center rounded-xl sm:grid" style={{ color, background: 'rgb(255 255 255 / 0.55)' }}>
          <Icon size={19} stroke={1.75} />
        </span>
        <span className="flex min-w-0 flex-col leading-tight">
          <b className="text-sm font-semibold">{title}</b>
          <span className="text-xs text-navy/80">{text}</span>
        </span>
      </div>
    </li>
  )
}

function ReelPlayer({ reel, onClose }) {
  const { t } = useLanguage()
  const dialog = useRef(null)

  useEffect(() => {
    if (reel) dialog.current.showModal()
  }, [reel])

  return (
    <dialog ref={dialog} onClose={onClose} onClick={(e) => e.target === dialog.current && dialog.current.close()} className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-navy/80 backdrop:backdrop-blur-sm">
      {reel && (
        <div className="relative">
          <video src={reel.video} poster={reel.image} controls autoPlay playsInline className="max-h-[85vh] w-[min(90vw,380px)] rounded-[22px] border-4 border-cream bg-navy" />
          <button type="button" onClick={() => dialog.current.close()} aria-label={t.content.close} className="absolute -end-4 -top-4 grid h-10 w-10 place-items-center rounded-full bg-cream text-navy shadow-float">
            <IconX size={20} />
          </button>
        </div>
      )}
    </dialog>
  )
}

function Content() {
  const [active, setActive] = useState(null)
  const { t } = useLanguage()
  const reels = reelMedia.map((media, i) => ({ ...media, ...t.content.reels[i] }))

  return (
    <section id="content" className="wrap py-28 md:py-[140px]">
      <div data-reveal className="grid items-center gap-14 rounded-[48px] bg-sun px-6 py-14 text-navy shadow-deep md:px-16 md:py-[72px] lg:grid-cols-[1fr_1.4fr]">
        <div className="flex min-w-0 flex-col gap-5">
          <SectionLabel number="05" label="CONTENT" tone="text-[#B8325A]" />
          <h2 dir="ltr" className="self-start font-hand text-6xl leading-[0.9] sm:text-7xl whitespace-nowrap md:text-[96px]">
            Alya loading<span className="text-pink">.</span>
            <span className="text-orange">.</span>
            <span className="text-leaf">.</span>
          </h2>
          <p className="text-xl text-navy/75">{t.content.text}</p>
          <a href={instagram} target="_blank" rel="noreferrer" className="group mt-2 flex flex-wrap items-center gap-3.5 rounded-3xl border border-navy/15 bg-white/45 p-3.5 transition hover:border-pink">
            <span className="h-14 w-14 flex-none rounded-full bg-[conic-gradient(var(--color-pink),var(--color-orange),var(--color-sun),var(--color-pink))] p-[3px]">
              <LogoMark className="h-full w-full rounded-full border-2 border-sun bg-navy text-[28px] text-cream" />
            </span>
            <span className="flex flex-col leading-tight">
              <b dir="ltr" className="font-semibold">
                @alya.loading
              </b>
              <span className="text-sm text-navy/80">Instagram</span>
            </span>
            <span className="ms-auto rounded-2xl bg-navy px-4 whitespace-nowrap sm:px-5 py-2.5 text-sm font-bold text-cream transition group-hover:bg-pink">{t.content.follow}</span>
          </a>
        </div>

        <ul className="grid grid-cols-3 gap-3 sm:gap-5 sm:pt-6">
          {reels.map((reel) => (
            <Reel key={reel.title} reel={reel} onPlay={setActive} />
          ))}
        </ul>
      </div>

      <ReelPlayer reel={active} onClose={() => setActive(null)} />
    </section>
  )
}

export default Content
