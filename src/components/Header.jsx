import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { assets } from '../data/assets';
import SignInModal from './SignInModal';
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/chat-with-astrologer', label: 'Astrologers' },
    { to: '/blog', label: 'Blogs' },
    { to: '/contact', label: 'Contact Us' },
  ];

  return (
    <>
      <div className="promo-banner">
        Get Consultation from Experts — <span>First Chat Free</span>
      </div>
      <header className="header">
        <div className="container header-inner">
          <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
            <img src={assets.logo} alt="Astroflare" className="logo-img" />
            <div className="logo-text">
              <strong>Astroflare</strong>
              <small>Chat with Astrology Experts</small>
            </div>
          </Link>

          <Link to="/chat-with-astrologer" className="header-cta btn btn-accent">
            <img src={assets.chatIcon} alt="" className="header-chat-icon" />
            Chat With Astrologer
          </Link>

          <nav className={`nav ${menuOpen ? 'open' : ''}`}>
            <ul>
              {navLinks.map(({ to, label }) => (
                <li key={to}>
                  <NavLink
                    to={to}
                    end={to === '/'}
                    className={({ isActive }) => (isActive ? 'active' : '')}
                    onClick={() => setMenuOpen(false)}
                  >
                    {label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          <button type="button" className="btn btn-outline sign-in-btn" onClick={() => setSignInOpen(true)}>
            Sign In
          </button>

          <button
            type="button"
            className="menu-toggle"
            aria-label="Toggle menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      {signInOpen && <SignInModal onClose={() => setSignInOpen(false)} />}
    </>
  );
}
