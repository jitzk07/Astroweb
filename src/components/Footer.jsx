import { Link } from 'react-router-dom';
import { assets } from '../data/assets';
import './Footer.css';

const social = [
  { href: '#facebook', icon: assets.fb, label: 'Facebook' },
  { href: '#instagram', icon: assets.insta, label: 'Instagram' },
  { href: '#youtube', icon: assets.youtube, label: 'YouTube' },
  { href: 'https://wa.me/919187147192', icon: assets.whatsapp, label: 'WhatsApp' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <img src={assets.logoFooter} alt="Astroflare" className="footer-logo-img" />
          <p>
            Astroflare is a trusted astrology platform where you can connect with experienced
            astrologers for guidance on love, career, marriage, finance and life decisions.
          </p>
          <div className="social-links">
            {social.map((s) => (
              <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noreferrer">
                <img src={s.icon} alt="" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/chat-with-astrologer">Astrologers</Link></li>
            <li><Link to="/blog">Blogs</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4>Astrologer Section</h4>
          <ul>
            <li><a href="#astrologer-login">Astrologer Login</a></li>
            <li><a href="#astrologer-registration">Astrologer Registration</a></li>
          </ul>
        </div>

        <div>
          <h4>Legal Section</h4>
          <ul>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
            <li><Link to="/about">About Us</Link></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p>
            Copyright © 2026 Astroflare | Montjave Ventures Private Limited | All Rights Reserved
          </p>
        </div>
      </div>
    </footer>
  );
}
