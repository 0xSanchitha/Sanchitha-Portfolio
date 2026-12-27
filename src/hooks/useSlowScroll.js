import { useRef } from 'react'

const DURATION = 1600 // milliseconds: bigger number = slower scroll

// Scrolls the window gently (the browser's own smooth scroll is too quick)
export const useSlowScroll = () => {
  const frame = useRef(0)

  const stop = () => {
    cancelAnimationFrame(frame.current)
    frame.current = 0
    window.removeEventListener('wheel', stop)
    window.removeEventListener('touchstart', stop)
  }

  const scrollSlowly = (target, duration = DURATION) => {
    stop()
    const start = window.scrollY
    const distance = target - start
    if (distance === 0) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo(0, target)
      return
    }

    let startTime
    const step = (now) => {
      startTime ??= now
      const t = Math.min(1, (now - startTime) / duration)
      const eased = t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2 // slow, faster, slow
      window.scrollTo(0, start + distance * eased)
      if (t < 1) frame.current = requestAnimationFrame(step)
      else stop()
    }
    // if the visitor scrolls themselves, let them take over
    window.addEventListener('wheel', stop, { passive: true })
    window.addEventListener('touchstart', stop, { passive: true })
    frame.current = requestAnimationFrame(step)
  }

  const isScrolling = () => frame.current !== 0

  return { scrollSlowly, isScrolling }
}
