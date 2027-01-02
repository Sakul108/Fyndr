import { useState } from 'react'
import './App.css'
import "./components/css/navbar.css";

const navLinks = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#next-steps', label: 'Services' },
  { href: '#social', label: 'Contact' },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <header>
        <nav className="navbar">
          <a href="#hero" className="logo">Fyndr</a>
          <button
            type="button"
            className="menu-btn"
            aria-expanded={menuOpen}
            aria-controls="links"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'Close' : 'Menu'}
          </button>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`} id="links">
            {navLinks.map(({ href, label }) => (
              <li key={href}>
                <a href={href} onClick={() => setMenuOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <section id="hero">
        <div>
          <h1>Fyndr</h1>
          <p>
            Our platform connects students with experienced tutors for personalized learning.
            Explore our resources and join our community to enhance your educational journey.
          </p>
        </div>
      </section>

      <div className="ticks"></div>

      <section id="about">
        <h2>About Fyndr</h2>
        <p>Fyndr helps students find verified tutors for personalised learning.</p>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Services</h2>
          <p>Find a tutor for your subject</p>
          <ul>
            <li><a href="#social">Explore tutors</a></li>
            <li><a href="#about">Learn more</a></li>
          </ul>
        </div>

        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join as a tutor</p>
          <ul>
            {/* replace with your team's email */}
            <li><a href="mailto:your-email@example.com">Email us</a></li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App