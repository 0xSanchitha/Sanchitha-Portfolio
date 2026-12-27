import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import BinaryOcean from '@/features/binary-ocean'
import BinaryWhale from '@/features/binary-whale'
import { useSlowScroll } from '@/hooks/useSlowScroll'

// One page with two screens: the hero (ocean) and, below it, projects (whale)
const Home = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const projectsRef = useRef(null)
  const [whaleVisible, setWhaleVisible] = useState(false)
  const { scrollSlowly, isScrolling } = useSlowScroll()
  const settleTimer = useRef(0)
  const lastY = useRef(0)
  const navigateRef = useRef(navigate) // lets the scroll listener stay in place
  navigateRef.current = navigate

  // Clicking "Projects" or "Home" glides to that screen
  useEffect(() => {
    if (location.state?.fromScroll) return // the visitor is already scrolling by hand
    const top = location.pathname === '/projects' ? projectsRef.current.offsetTop : 0
    scrollSlowly(top)
  }, [location.key])

  // Scrolling by hand: show the whale and move the blue pill in the header
  useEffect(() => {
    // Move the blue pill in the header to match the screen
    const setPath = (path) => {
      if (path !== window.location.pathname) {
        navigateRef.current(path, { replace: true, state: { fromScroll: true } })
      }
    }

    // When the mouse stops between the two screens, glide to fit one of them
    const snap = (goingDown) => {
      if (!projectsRef.current) return // the page is closing
      const top = projectsRef.current.offsetTop
      const passed = window.scrollY / top
      if (isScrolling() || passed <= 0 || passed >= 1) return
      // going down: 20% of the way is enough. Going up works the same way
      const showWhale = goingDown ? passed > 0.2 : passed > 0.8
      setPath(showWhale ? '/projects' : '/')
      scrollSlowly(showWhale ? top : 0, 900)
    }

    const onScroll = () => {
      if (!projectsRef.current) return // the page is closing
      const passed = window.scrollY / projectsRef.current.offsetTop // 0 = hero, 1 = projects
      const goingDown = window.scrollY > lastY.current
      lastY.current = window.scrollY
      clearTimeout(settleTimer.current)
      if (!isScrolling()) settleTimer.current = setTimeout(() => snap(goingDown), 140)
      if (passed > 0.35) setWhaleVisible(true)
      if (passed < 0.05) setWhaleVisible(false) // so it can appear again next time
      if (isScrolling()) return

      setPath(passed > 0.5 ? '/projects' : '/')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      clearTimeout(settleTimer.current)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Start other pages at the top
  useEffect(() => () => window.scrollTo(0, 0), [])

  return (
    <main className="bg-white font-apple">
      {/* ---------- Screen 1: Hero ---------- */}
      <section className="relative h-svh min-h-[640px] overflow-hidden">
        <BinaryOcean />

        <div className="relative mx-auto flex h-full max-w-[1280px] flex-col justify-center px-6 pt-20 md:px-12">
          <p className="rise text-[12px] font-semibold tracking-[0.18em] text-deep-teal md:text-[13px]">
            SOFTWARE DEVELOPER · SRI LANKA
          </p>
          <h1 className="rise bebas-neue-regular mt-4 text-[clamp(52px,8vw,108px)] leading-[1.05] tracking-[0.02em] text-deep-navy md:mt-6 [animation-delay:0.1s]">
            Sanchitha Maduranga
          </h1>
          <h2 className="rise mt-4 text-[clamp(21px,2.6vw,34px)] font-medium leading-normal md:mt-6 tracking-[-0.02em] text-deep-navy [animation-delay:0.2s]">
            Sailing through the ocean of <span className="text-deep-teal">technology.</span>
          </h2>
          <p className="rise mt-4 max-w-[46ch] text-[16px] leading-[1.75] md:mt-6 md:leading-[1.9] text-midnight/70 md:text-[18px] [animation-delay:0.3s]">
            Exploring ideas, building meaningful digital experiences and discovering new horizons through technology.
          </p>
          <div className="rise mt-6 flex flex-wrap gap-4 md:mt-10 [animation-delay:0.4s]">
            <Link to="/projects" className="rounded-full bg-ocean-blue px-12 py-3 text-[15px] font-medium text-white transition-colors hover:bg-deep-teal">
              Explore My Creations ↗
            </Link>
            <Link to="/contact" className="rounded-full border border-ocean-blue/30 bg-white/60 px-12 py-3 text-[15px] font-medium text-ocean-blue transition-colors hover:border-deep-teal hover:text-deep-teal">
              Say Hello ↗
            </Link>
          </div>
        </div>

        <Link to="/projects" className="absolute bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-white/90 px-4 py-2 text-[11px] font-semibold tracking-[0.18em] text-deep-navy">
          SCROLL TO EXPLORE <span className="bob inline-block">↓</span>
        </Link>
      </section>

      {/* ---------- Screen 2: Projects (whale) ---------- */}
      <section ref={projectsRef} aria-label="Projects" className="relative h-svh min-h-[520px] overflow-hidden">
        <div className={`absolute inset-0 transition duration-[1600ms] ease-out ${whaleVisible ? 'translate-y-0 opacity-100' : 'translate-y-16 opacity-0'}`}>
          <BinaryWhale />
        </div>
      </section>
    </main>
  )
}

export default Home
