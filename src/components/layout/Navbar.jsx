import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

// Add or remove pages here. Each one also needs a <Route> in App.jsx
const links = [
  { to: '/', label: 'Home' },
  { to: '/projects', label: 'Projects' },
  { to: '/about', label: 'About Me' },
  { to: '/journey', label: 'Journey' },
  { to: '/contact', label: 'Contact' },
]

// Style of one link. The current page gets a solid blue pill
const linkStyle = ({ isActive }) =>
  `flex min-h-9 items-center justify-center rounded-full px-4 text-[14px] font-medium transition-colors ${
    isActive ? 'bg-(--fjord-ocean-blue) text-white' : 'text-(--fjord-deep-navy) hover:text-(--fjord-deep-teal)'
  }`

const Navbar = () => {
  const [open, setOpen] = useState(false) // is the phone menu open?
  const close = () => setOpen(false)

  return (
    // Fixed = the header stays on top while you scroll
    <header
      className="fixed inset-x-0 top-0 z-50 px-3 pt-3 font-apple"
      onKeyDown={(e) => e.key === 'Escape' && close()}
    >
      <nav aria-label="Main" className="glass mx-auto max-w-[980px] rounded-[30px] text-white">
        <div className="flex h-[60px] items-center justify-between gap-3 pl-6 pr-2.5">
          <Link to="/" onClick={close} className="text-[17px] font-semibold tracking-[-0.022em] text-(--fjord-ocean-blue)">
            Sanchitha Maduranga
          </Link>

          {/* Links for tablets and computers */}
          <ul className="glass-track hidden items-center gap-1 rounded-full p-1 min-[834px]:flex">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={linkStyle}>{link.label}</NavLink>
              </li>
            ))}
          </ul>

          {/* Menu button for phones */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-11 place-items-center rounded-full active:scale-95 min-[834px]:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Phone menu */}
        {open && (
          <ul className="grid gap-1 border-t border-white/15 p-2 min-[834px]:hidden">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} onClick={close} className={linkStyle}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  )
}

export default Navbar
