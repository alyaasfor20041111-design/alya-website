import { useRef, useState } from 'react'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import SlideCard from './SlideCard'
import { useLanguage } from '../../i18n/language'

const SWIPE = 50
const arrow = 'grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-card transition hover:border-pink hover:bg-pink hover:text-white disabled:cursor-default disabled:opacity-40 disabled:hover:border-line disabled:hover:bg-card disabled:hover:text-current'

function ProjectSlider({ projects, label, heading }) {
  const { t, dir } = useLanguage()
  const s = t.work.slider
  const [active, setActive] = useState(0)
  const start = useRef(null)
  const swiped = useRef(false)
  const last = projects.length - 1
  const side = dir === 'rtl' ? 1 : -1

  const go = (i) => setActive(Math.max(0, Math.min(last, i)))

  const onPointerDown = (e) => {
    start.current = e.clientX
    swiped.current = false
  }

  const onPointerUp = (e) => {
    if (start.current === null) return
    const moved = (e.clientX - start.current) * side
    start.current = null
    if (Math.abs(moved) < SWIPE) return
    swiped.current = true
    go(active + (moved > 0 ? 1 : -1))
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(active + side)
    if (e.key === 'ArrowRight') go(active - side)
  }

  const Prev = dir === 'rtl' ? IconArrowRight : IconArrowLeft
  const Next = dir === 'rtl' ? IconArrowLeft : IconArrowRight

  return (
    <div data-reveal role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown} className="flex flex-col gap-8">
      <div className="-mx-5 overflow-hidden px-5 pt-4 pb-10 [--gap:1rem] [--slide:86%] sm:[--slide:60%] md:-mx-8 md:px-8 md:[--gap:1.5rem] lg:[--slide:40%]">
        <div
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (start.current = null)}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            if (swiped.current) {
              e.preventDefault()
              e.stopPropagation()
              return
            }
            const slides = [...e.currentTarget.children]
            const hit = slides.findIndex((slide) => {
              const r = slide.getBoundingClientRect()
              return e.clientX >= r.left && e.clientX <= r.right
            })
            if (hit !== -1 && hit !== active) go(hit)
          }}
          className="flex touch-pan-y gap-(--gap) transition-transform duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] select-none"
          style={{ transform: `translateX(calc(${side} * (${active} * (var(--slide) + var(--gap)) - (100% - var(--slide)) / 2)))` }}
        >
          {projects.map((p, i) => (
            <div
              key={p.slug}
              role="group"
              aria-roledescription="slide"
              aria-label={s.of(i + 1, projects.length)}
              aria-hidden={i !== active}
              inert={i !== active}
              className={`w-(--slide) shrink-0 transition duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] ${i === active ? 'scale-100 opacity-100' : 'scale-90 cursor-pointer opacity-50'}`}
            >
              <SlideCard project={p} active={i === active} heading={heading} />
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <span dir="ltr" className="slider-count font-mono text-sm text-soft">
          <b className="text-ink">{String(active + 1).padStart(2, '0')}</b> / {String(projects.length).padStart(2, '0')}
        </span>

        <div className="flex items-center gap-2">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              onClick={() => go(i)}
              aria-label={s.goTo(p.title)}
              aria-current={i === active}
              className={`h-2.5 cursor-pointer rounded-full transition-all duration-500 ${i === active ? 'w-8 bg-pink' : 'w-2.5 bg-line hover:bg-soft'}`}
            />
          ))}
        </div>

        <div className="flex gap-2.5">
          <button type="button" onClick={() => go(active - 1)} disabled={active === 0} aria-label={s.prev} className={arrow}>
            <Prev size={20} />
          </button>
          <button type="button" onClick={() => go(active + 1)} disabled={active === last} aria-label={s.next} className={arrow}>
            <Next size={20} />
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProjectSlider
