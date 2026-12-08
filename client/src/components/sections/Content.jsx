import { useEffect, useRef, useState } from 'react'
import { IconBrandPython, IconMoon, IconPlayerPlayFilled, IconPuzzle, IconX } from '@tabler/icons-react'
import reelChallenge from '../../assets/images/reel-challenge.jpg'
import reelLists from '../../assets/images/reel-lists.jpg'
import reelSlicing from '../../assets/images/reel-slicing.jpg'
import { LogoMark } from '../ui/Logo'
import { profile } from '../../data/profile'

const instagram = profile.socials.find((s) => s.label === 'Instagram').href

const reels = [
  { image: reelSlicing, video: '', alt: 'ريل الفهرسة والتقطيع', title: 'تعلّم بايثون', text: 'درس كل يوم', Icon: IconBrandPython, color: 'var(--color-orange)' },
  { image: reelLists, video: '', alt: 'ريل القوائم ودوالها بالوضع الليلي', title: 'نسخة دارك', text: 'هوية ليلية للدروس', Icon: IconMoon, color: 'var(--color-leaf)' },
  { image: reelChallenge, video: '', alt: 'ريل تحدي بايثون', title: 'تحدي بايثون', text: 'أسئلة تفاعلية', Icon: IconPuzzle, color: 'var(--color-pink-light)', badge: 'أعلى تفاعل' },
]

function Reel({ reel, onPlay }) {
  const { image, video, alt, title, text, Icon, color, badge } = reel
  const action = video
    ? { as: 'button', props: { type: 'button', onClick: () => onPlay(reel) } }
    : { as: 'a', props: { href: instagram, target: '_blank', rel: 'noreferrer' } }
  const Tag = action.as

  return (
    <li className="flex flex-col gap-3 sm:even:-translate-y-6">
      <Tag {...action.props} aria-label={video ? `شغّل ${alt}` : `${alt} على إنستغرام`} className="group relative block overflow-hidden rounded-2xl border-[3px] border-cream sm:rounded-[22px] sm:border-4 shadow-[0_30px_60px_rgb(0_0_0/0.45)]">
        <img src={image} alt={alt} className="aspect-[9/16] w-full object-cover transition duration-500 group-hover:scale-105" />
        {badge && <span className="absolute top-2 right-2 sm:top-3 sm:right-3 rounded-full bg-pink px-2 py-0.5 text-[10px] font-semibold whitespace-nowrap sm:px-3 sm:py-1 sm:text-xs text-white">{badge}</span>}
        <span className="absolute bottom-2 left-2 grid h-8 w-8 sm:bottom-3 sm:left-3 sm:h-10 sm:w-10 place-items-center rounded-full bg-navy/75 text-white backdrop-blur transition group-hover:scale-110 group-hover:bg-pink">
          <IconPlayerPlayFilled size={16} />
        </span>
      </Tag>
      <div className="flex items-center gap-2.5">
        <span className="hidden h-9 w-9 flex-none place-items-center rounded-xl sm:grid" style={{ color, background: `color-mix(in srgb, ${color} 18%, transparent)` }}>
          <Icon size={19} stroke={1.75} />
        </span>
        <span className="flex min-w-0 flex-col leading-tight">
          <b className="text-sm font-semibold">{title}</b>
          <span className="text-xs text-[#8E99AD]">{text}</span>
        </span>
      </div>
    </li>
  )
}

function ReelPlayer({ reel, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    if (reel) dialog.current.showModal()
  }, [reel])

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
      className="m-auto overflow-visible bg-transparent p-0 backdrop:bg-navy/80 backdrop:backdrop-blur-sm"
    >
      {reel && (
        <div className="relative">
          <video src={reel.video} poster={reel.image} controls autoPlay playsInline className="max-h-[85vh] w-[min(90vw,380px)] rounded-[22px] border-4 border-cream bg-navy" />
          <button type="button" onClick={() => dialog.current.close()} aria-label="سكّر" className="absolute -top-4 -left-4 grid h-10 w-10 place-items-center rounded-full bg-cream text-navy shadow-float">
            <IconX size={20} />
          </button>
        </div>
      )}
    </dialog>
  )
}

function Content() {
  const [active, setActive] = useState(null)

  return (
    <section id="content" className="wrap py-28 md:py-[140px]">
      <div className="grid items-center gap-14 rounded-[48px] bg-[#16223A] bg-[radial-gradient(circle_at_15%_50%,rgb(226_85_123/0.22),transparent_40%),radial-gradient(circle_at_90%_10%,rgb(255_227_110/0.12),transparent_35%)] px-6 py-14 text-cream shadow-deep md:px-16 md:py-[72px] lg:grid-cols-[1fr_1.4fr] dark:ring-1 dark:ring-line">
        <div className="flex min-w-0 flex-col gap-5">
          <span dir="ltr" className="flex items-center justify-end gap-3 font-mono text-[13px] tracking-[4px] text-pink">
            <span>05</span>
            <i className="h-px w-10 bg-current" />
            <span>CONTENT</span>
          </span>
          <h2 dir="ltr" className="text-right font-hand text-6xl leading-[0.9] sm:text-7xl whitespace-nowrap md:text-[96px]">
            Alya loading<span className="text-pink">.</span>
            <span className="text-orange">.</span>
            <span className="text-leaf">.</span>
          </h2>
          <p className="text-xl font-light text-[#C9CFDA]">
            صفحتي التعليمية بالعربي: سلسلة بايثون يومية من الصفر وتحديات تفاعلية، وكل ريل مصمم بهوية بصرية خاصة.
          </p>
          <a
            href={instagram}
            target="_blank"
            rel="noreferrer"
            className="group mt-2 flex items-center gap-3.5 rounded-3xl border border-cream/15 bg-cream/5 p-3.5 transition hover:border-pink/60"
          >
            <span className="h-14 w-14 flex-none rounded-full bg-[conic-gradient(var(--color-pink),var(--color-orange),var(--color-sun),var(--color-pink))] p-[3px]">
              <LogoMark className="h-full w-full rounded-full border-2 border-[#16223A] bg-navy text-[28px] text-cream" />
            </span>
            <span className="flex flex-col leading-tight">
              <b dir="ltr" className="font-semibold">
                @alya.loading
              </b>
              <span className="text-sm text-[#8E99AD]">Instagram</span>
            </span>
            <span className="ms-auto rounded-2xl bg-sun px-4 whitespace-nowrap sm:px-5 py-2.5 text-sm font-bold text-[#16223A] transition group-hover:-translate-y-0.5">تابعني ↗</span>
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
