import { useState } from 'react'
import { Link } from 'react-router-dom'
import DarkModeToggle from './DarkModeToggle'

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#admissions', label: 'Admissions' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav>
      <Link to="/" className="nav-logo">
        <div className="nav-logo-badge">K</div>
        <div className="nav-logo-text">
          <strong>KPES</strong>
          <span>Kuwait Pakistan English School</span>
        </div>
      </Link>

      <ul className="nav-links">
        {links.map(l => (
          <li key={l.href}><a href={l.href}>{l.label}</a></li>
        ))}
      </ul>

      <div className="nav-actions">
        <DarkModeToggle />
        <Link to="/login" className="btn-nav btn-solid">Parent Login</Link>
      </div>

      <button onClick={() => setOpen(!open)}
        style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', padding: 8, color: '#fff' }}
        className="hamburger"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12h18M3 6h18M3 18h18"/></svg>
      </button>

      {open && (
        <div style={{ position: 'absolute', top: 72, left: 0, right: 0, padding: '16px 24px', borderTop: '1px solid rgba(201,150,58,0.2)', background: 'rgba(10,22,40,0.98)', backdropFilter: 'blur(12px)' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ display: 'block', padding: '12px 0', color: 'rgba(255,255,255,0.75)', textDecoration: 'none', borderBottom: '1px solid rgba(255,255,255,0.08)' }}
            >{l.label}</a>
          ))}
          <Link to="/login" className="btn-nav btn-solid" style={{ width: '100%', justifyContent: 'center', marginTop: 12, display: 'flex', textAlign: 'center' }}
            onClick={() => setOpen(false)}
          >Parent Login</Link>
        </div>
      )}

      <style>{`
        @media (max-width: 900px) {
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
