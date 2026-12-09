import { useEffect, useRef } from 'react'

const DURATION = 1600

function CountUp({ value }) {
  const ref = useRef(null)
  const [, prefix = '', digits = '', suffix = ''] = String(value).match(/^(\D*)(\d+)(\D*)$/) ?? []
  const target = Number(digits)
  const counts = digits && target < 1000

  useEffect(() => {
    const el = ref.current
    if (!counts || matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      const start = performance.now()
      const tick = (now) => {
        const p = Math.min(1, (now - start) / DURATION)
        el.textContent = `${prefix}${Math.round(target * (1 - (1 - p) ** 4))}${suffix}`
        if (p < 1) frame = requestAnimationFrame(tick)
      }
      el.textContent = `${prefix}0${suffix}`
      frame = requestAnimationFrame(tick)
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [counts, prefix, target, suffix])

  return <span ref={ref}>{value}</span>
}

export default CountUp
