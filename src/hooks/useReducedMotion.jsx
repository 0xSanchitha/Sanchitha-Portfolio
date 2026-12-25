import { useEffect, useState } from 'react'

export const useReducedMotion = () => {
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(prefersReducedMotion.matches)

    const onChange = (e) => setReducedMotion(e.matches)
    prefersReducedMotion.addEventListener('change', onChange)

    return () => {
      prefersReducedMotion.removeEventListener('change', onChange)
    }
  }, [])

  return { reducedMotion }
}