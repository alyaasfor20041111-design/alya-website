import { useEffect } from 'react'

const SELECTOR = '[data-reveal]:not(.is-visible), [data-stage]:not(.is-visible), [data-reveal-group] > :not(.is-visible)'
const STAGGER = 90

export function useReveal() {
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { rootMargin: '0px 0px -8% 0px' },
    )

    const scan = () => {
      document.querySelectorAll(SELECTOR).forEach((el) => {
        if (el.dataset.revealing) return
        el.dataset.revealing = ''
        if (el.parentElement.hasAttribute('data-reveal-group')) {
          el.style.setProperty('--reveal-delay', `${[...el.parentElement.children].indexOf(el) * STAGGER}ms`)
        }
        observer.observe(el)
      })
    }

    let frame = 0
    const queueScan = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(scan)
    }

    scan()
    const mutations = new MutationObserver(queueScan)
    mutations.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      mutations.disconnect()
      observer.disconnect()
    }
  }, [])
}
