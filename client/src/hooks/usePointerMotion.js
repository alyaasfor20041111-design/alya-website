import { useEffect } from 'react'

const TILT = 9

const resetTilt = (el) => {
  el.classList.remove('is-tilting')
  el.style.setProperty('--rx', '0deg')
  el.style.setProperty('--ry', '0deg')
}

export function usePointerMotion() {
  useEffect(() => {
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduceMotion) return

    let frame = 0
    let pointer = null
    let tilted = null

    const update = () => {
      frame = 0
      const { x, y, target } = pointer

      const card = target.closest?.('[data-tilt]') ?? null
      if (card !== tilted) {
        if (tilted) resetTilt(tilted)
        tilted = card
        tilted?.classList.add('is-tilting')
      }
      if (tilted) {
        const r = tilted.getBoundingClientRect()
        const px = (x - r.left) / r.width
        const py = (y - r.top) / r.height
        tilted.style.setProperty('--rx', `${(0.5 - py) * TILT}deg`)
        tilted.style.setProperty('--ry', `${(px - 0.5) * TILT}deg`)
        tilted.style.setProperty('--mx', `${px * 100}%`)
        tilted.style.setProperty('--my', `${py * 100}%`)
      }

      const dx = x / innerWidth - 0.5
      const dy = y / innerHeight - 0.5
      document.querySelectorAll('[data-depth]').forEach((el) => {
        const depth = Number(el.dataset.depth)
        el.style.transform = `translate3d(${dx * depth}px, ${dy * depth}px, 0)`
      })
    }

    const onMove = (e) => {
      pointer = { x: e.clientX, y: e.clientY, target: e.target }
      if (!frame) frame = requestAnimationFrame(update)
    }

    const onLeave = () => {
      if (tilted) resetTilt(tilted)
      tilted = null
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])
}
