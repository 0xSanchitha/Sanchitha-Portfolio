import { useEffect, useRef } from 'react'

// The animated scene lives in public/ocean/ and runs in its own frame
const BinaryOcean = () => {
  const frameRef = useRef(null)
  const visible = useRef(true)

  // tell the ocean to rest when you can't see it (saves a lot of power)
  const sendState = () =>
    frameRef.current?.contentWindow?.postMessage(visible.current ? 'play' : 'pause', window.location.origin)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = entry.intersectionRatio > 0.05
      sendState()
    }, { threshold: [0, 0.05] })
    observer.observe(frameRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <iframe
      ref={frameRef}
      onLoad={sendState}
      src="/ocean/index.html"
      title="Binary ocean animation"
      tabIndex={-1}
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[40%] w-full border-0 bg-white md:h-full"
    />
  )
}

export default BinaryOcean
