import { useEffect, useRef, useState } from 'react'
import { IconArrowLeft, IconArrowRight } from '@tabler/icons-react'
import SlideCard from './SlideCard'
import { useLanguage } from '../../i18n/language'

const SWIPE = 50
const arrow = 'grid size-12 cursor-pointer place-items-center rounded-full border border-line bg-card transition hover:border-pink hover:bg-pink hover:text-white disabled:cursor-default disabled:opacity-40 disabled:hover:border-line disabled:hover:bg-card disabled:hover:text-current'

function ProjectSlider({ projects, label, heading }) {
  const { t, dir } = useLanguage()
  const s = t.work.slider
  const track = useRef(null)
  const start = useRef(null)
  const swiped = useRef(false)
  const [active, setActive] = useState(0)
  const [perView, setPerView] = useState(1)
  const last = Math.max(0, projects.length - perView)
  const current = Math.min(active, last)
  const side = dir === 'rtl' ? 1 : -1

  useEffect(() => {
    const el = track.current
    const observer = new ResizeObserver(() => {
      const gap = parseFloat(getComputedStyle(el).columnGap) || 0
      const slide = el.firstElementChild.offsetWidth + gap
      setPerView(Math.max(1, Math.floor((el.clientWidth + gap + 1) / slide)))
    })
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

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
    go(current + (moved > 0 ? 1 : -1))
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') go(current + side)
    if (e.key === 'ArrowRight') go(current - side)
  }

  const Prev = dir === 'rtl' ? IconArrowRight : IconArrowLeft
  const Next = dir === 'rtl' ? IconArrowLeft : IconArrowRight

  return (
    <div data-reveal role="region" aria-roledescription="carousel" aria-label={label} onKeyDown={onKeyDown} className="flex flex-col gap-8">
      <div className="-mx-5 overflow-hidden px-5 py-2 [--gap:1rem] [--slide:86%] sm:[--slide:60%] md:-mx-8 md:px-8 md:[--gap:1.5rem] md:[--slide:calc((100%-var(--gap))/2)] lg:[--slide:calc((100%-2*var(--gap))/3)]">
        <div
          ref={track}
          onPointerDown={onPointerDown}
          onPointerUp={onPointerUp}
          onPointerCancel={() => (start.current = null)}
          onDragStart={(e) => e.preventDefault()}
          onClickCapture={(e) => {
            if (!swiped.current) return
            e.preventDefault()
            e.stopPropagation()
          }}
          className="flex touch-pan-y gap-(--gap) transition-transform duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)] select-none"
          style={{ transform: `translateX(calc(${side} * max(0px, min(${current} * (var(--slide) + var(--gap)), ${projects.length} * (var(--slide) + var(--gap)) - var(--gap) - 100%))))` }}
        >
          {projects.map((p, i) => (
            <div key={p.slug} role="group" aria-roledescription="slide" aria-label={s.of(i + 1, projects.length)} className="w-(--slide) shrink-0">
              <SlideCard project={p} heading={heading} />
            </div>
          ))}
        </div>
      </div>

      {last > 0 && (
        <div className="flex items-center justify-between gap-4">
          <span dir="ltr" className="slider-count font-mono text-sm text-soft">
            <b className="text-ink">{String(current + 1).padStart(2, '0')}</b> / {String(last + 1).padStart(2, '0')}
          </span>

          <div className="flex items-center gap-2">
            {projects.slice(0, last + 1).map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={s.goTo(p.title)}
                aria-current={i === current}
                className={`h-2.5 cursor-pointer rounded-full transition-all duration-500 ${i === current ? 'w-8 bg-pink' : 'w-2.5 bg-line hover:bg-soft'}`}
              />
            ))}
          </div>

          <div className="flex gap-2.5">
            <button type="button" onClick={() => go(current - 1)} disabled={current === 0} aria-label={s.prev} className={arrow}>
              <Prev size={20} />
            </button>
            <button type="button" onClick={() => go(current + 1)} disabled={current === last} aria-label={s.next} className={arrow}>
              <Next size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectSlider
