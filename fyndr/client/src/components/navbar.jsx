import { useEffect, useState } from 'react'
import "./components/css/navbar.css";

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#next-steps', label: 'Services' },
  { href: '#social', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  // Close the mobile menu with the Escape key
  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Main">
        <a href="#hero" className="logo" onClick={closeMenu}>Fyndr</a>

        <button
          type="button"
          className="menu-btn"
          aria-expanded={menuOpen}
          aria-controls="links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="links">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a href={href} onClick={closeMenu}>{label}</a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}