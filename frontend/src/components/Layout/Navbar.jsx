import { useState } from 'react';
import logo from '../../assets/images/logo.png';

const navLinks = [
  { label: 'Home', href: '#' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a href="#" className="navbar__brand">
          <img src={logo} alt="Company" className="navbar__logo" />
        </a>
        <button
          type="button"
          className="navbar__toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>
        <nav className={`navbar__nav ${menuOpen ? 'navbar__nav--open' : ''}`}>
          <button
            type="button"
            className="navbar__close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <span aria-hidden>×</span>
          </button>
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} className="navbar__link" onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="navbar__cta" onClick={closeMenu}>
            Talk to us
          </a>
        </nav>
      </div>
    </header>
  );
}
