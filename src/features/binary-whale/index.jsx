import { useEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import './whale.js'

const WHALE_DEPTH = 1180 // where whale.js draws the whale vertically
const WHALE_SIZE = 0.4 // smaller number = smaller whale

const BinaryWhale = () => {
  const canvasRef = useRef(null)
  const { reducedMotion } = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let frame
    let lastDraw = -Infinity
    let onScreen = false

    const render = (now) => {
      // draw 30 times a second (the whale moves at the same speed)
      if (!reducedMotion && now - lastDraw < 1000 / 31) {
        frame = requestAnimationFrame(render)
        return
      }
      lastDraw = now
      const { clientWidth: width, clientHeight: height } = canvas
      const dpr = window.devicePixelRatio || 1
      if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
        canvas.width = Math.round(width * dpr)
        canvas.height = Math.round(height * dpr)
      }
      const scale = Math.min(width / 900, height / 500) * WHALE_SIZE

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)
      ctx.translate(width / 2, height / 2)
      ctx.scale(scale, scale)
      // the small offsets put the middle of the whale's body and tail in the middle of the screen
      ctx.translate(37, -WHALE_DEPTH - 30)
      window.BinaryVoyageWhale.draw(ctx, reducedMotion ? 0 : now / 1000, { width: 900, left: -450 })
      if (!reducedMotion && onScreen) frame = requestAnimationFrame(render)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      lastDraw = -Infinity
      frame = requestAnimationFrame(render)
    }
    // only animate while the whale can be seen
    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting
      start()
    })
    observer.observe(canvas)
    window.addEventListener('resize', start)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('resize', start)
    }
  }, [reducedMotion])

  return (
    <canvas ref={canvasRef} role="img" aria-label="Swimming whale made of binary digits"
      className="absolute inset-0 h-full w-full bg-white" />
  )
}

export default BinaryWhale