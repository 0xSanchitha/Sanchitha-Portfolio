import { useLayoutEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

// Add or remove pages here. Each one also needs a <Route> in App.jsx
const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About Me' },
  { to: '/journey', label: 'Journey' },
  { to: '/contact', label: 'Contact' },
]

const linkStyle = ({ isActive }) =>
  `relative z-10 whitespace-nowrap flex min-h-9 items-center justify-center rounded-full px-4 text-[14px] font-medium transition-colors duration-200 ${
    isActive ? 'text-white' : 'text-(--fjord-deep-navy) hover:text-(--fjord-deep-teal)'
  }`

const Navbar = () => {
  const location = useLocation()
  const [open, setOpen] = useState(false)
  const [visualActivePath, setVisualActivePath] = useState(location.pathname)
  const trackRef = useRef(null)
  const indicatorRef = useRef(null)
  const animationRef = useRef(null)
  const hasPositionedIndicator = useRef(false)
  const close = () => setOpen(false)

  useLayoutEffect(() => {
    const track = trackRef.current
    const indicator = indicatorRef.current
    if (!track || !indicator) return undefined

    const activeLink = track.querySelector('[aria-current="page"]')
    if (!activeLink) return undefined

    const measureTarget = () => {
      const trackRect = track.getBoundingClientRect()
      const linkRect = activeLink.getBoundingClientRect()
      return { x: linkRect.left - trackRect.left, width: linkRect.width }
    }

    const target = measureTarget()

    // Set the initial position without animating on first paint.
    if (!hasPositionedIndicator.current) {
      indicator.style.width = `${target.width}px`
      indicator.style.transform = `translateX(${target.x}px)`
      indicator.style.opacity = '1'
      hasPositionedIndicator.current = true
      setVisualActivePath(location.pathname)
      return undefined
    }

    // Continue from the pill's current visual position, even if a previous
    // navigation animation is still running.
    const trackRect = track.getBoundingClientRect()
    const currentRect = indicator.getBoundingClientRect()
    const startX = currentRect.left - trackRect.left
    const startWidth = currentRect.width
    animationRef.current?.cancel()
    animationRef.current = null

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion || !startWidth) {
      indicator.style.width = `${target.width}px`
      indicator.style.transform = `translateX(${target.x}px)`
      indicator.style.opacity = '1'
      setVisualActivePath(location.pathname)
      return undefined
    }

    // A small, brief stretch first; then the pill travels to its destination.
    // Keep the edge nearest the destination anchored during the stretch.
    const movingRight = target.x >= startX
    const stretchAmount = Math.min(18, Math.max(10, Math.abs(target.x - startX) * 0.12))
    const stretchedX = movingRight ? startX : startX - stretchAmount
    const stretchedWidth = startWidth + stretchAmount

    indicator.style.opacity = '1'
    const animation = indicator.animate(
      [
        {
          transform: `translateX(${startX}px)`,
          width: `${startWidth}px`,
          offset: 0,
        },
        {
          transform: `translateX(${stretchedX}px)`,
          width: `${stretchedWidth}px`,
          offset: 0.24,
          easing: 'cubic-bezier(0.25, 0.8, 0.35, 1)',
        },
        {
          transform: `translateX(${target.x}px)`,
          width: `${target.width}px`,
          offset: 1,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        },
      ],
      { duration: 480, fill: 'forwards' },
    )

    animationRef.current = animation
    animation.onfinish = () => {
      indicator.style.width = `${target.width}px`
      indicator.style.transform = `translateX(${target.x}px)`
      animation.cancel()
      if (animationRef.current === animation) animationRef.current = null
      // Only now does the destination label turn white.
      setVisualActivePath(location.pathname)
    }

    const syncAfterResize = () => {
      if (animationRef.current?.playState === 'running') return
      const nextTarget = measureTarget()
      indicator.style.width = `${nextTarget.width}px`
      indicator.style.transform = `translateX(${nextTarget.x}px)`
    }

    const resizeObserver = new ResizeObserver(syncAfterResize)
    resizeObserver.observe(track)
    track.querySelectorAll('a').forEach((link) => resizeObserver.observe(link))
    window.addEventListener('resize', syncAfterResize)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', syncAfterResize)
    }
  }, [location.pathname])

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 font-apple md:px-12"
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <nav aria-label="Main" className="glass mx-auto max-w-[1184px] rounded-[30px] text-white">
        <div className="flex h-[60px] items-center justify-between gap-3 px-4 min-[1024px]:px-8">
          <Link
            to="/"
            onClick={close}
            className="bebas-neue-regular flex items-center gap-2 whitespace-nowrap text-[19px] min-[420px]:text-[25px] tracking-wide text-(--fjord-ocean-blue)"
          >
            {/* the logo file has empty space around it, so it is scaled up a little */}
            <img src="/images/logo.ico" alt="" width="44" height="44" className="size-11 scale-125" />
            Sanchitha Maduranga
          </Link>

          {/* Desktop navigation with one shared stretch-and-settle pill */}
          <ul
            ref={trackRef}
            className="glass-track relative hidden items-center gap-1 rounded-full p-1 min-[1024px]:flex"
          >
            <span ref={indicatorRef} aria-hidden="true" className="glass-track-indicator" />
            {links.map((link) => (
              <li key={link.to} className="relative z-10">
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={() => linkStyle({ isActive: visualActivePath === link.to })}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Menu button for phones */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 shrink-0 place-items-center rounded-full text-(--fjord-deep-navy) active:scale-95 min-[1024px]:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Phone menu */}
        {open && (
          <ul className="grid gap-1 border-t border-white/15 p-2 min-[1024px]:hidden">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} end={link.to === '/'} onClick={close} className={linkStyle}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}

export default Navbar
