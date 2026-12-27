import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

// Main button: the white circle behind the arrow grows to fill the button on hover
export const ArrowButton = ({ to, children }) => (
  <Link to={to} className="btn btn-arrow">
    <span className="btn-arrow__fill" aria-hidden="true" />
    <span>{children}</span>
    <span className="btn-arrow__icon" aria-hidden="true">
      <ArrowRight size={18} strokeWidth={2.4} />
    </span>
  </Link>
)

// Second button: liquid glass
export const GlassButton = ({ to, children }) => (
  <Link to={to} className="btn btn-glass">
    {children}
  </Link>
)
