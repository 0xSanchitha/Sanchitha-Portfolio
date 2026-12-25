import { NavLink } from 'react-router-dom'

const links = [['/', 'Home'], ['/projects', 'Projects'], ['/about', 'About'], ['/contact', 'Contact']]

const Navbar = () => (
  <nav className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 text-white">
    <NavLink to="/" className="font-display font-bold">Sanchitha</NavLink>
    <div className="flex gap-5 text-sm">
      {links.map(([to, label]) => (
        <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'text-seafoam' : 'text-white/70 hover:text-white')}>
          {label}
        </NavLink>
      ))}
    </div>
  </nav>
)

export default Navbar
