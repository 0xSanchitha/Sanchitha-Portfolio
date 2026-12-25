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

    const render = (now) => {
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
      if (!reducedMotion) frame = requestAnimationFrame(render)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(render)
    }
    start()
    window.addEventListener('resize', start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', start)
    }
  }, [reducedMotion])

  return (
    <canvas ref={canvasRef} role="img" aria-label="Swimming whale made of binary digits"
      className="fixed inset-0 h-full w-full bg-white" />
  )
}

export default BinaryWhale