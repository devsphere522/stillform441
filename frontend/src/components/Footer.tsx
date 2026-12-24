/* ===================================================
 * FOOTER
 * Update social links in data/constants.ts
 * =================================================== */

import { Link } from 'react-router-dom';
import { FaInstagram, FaFacebookF } from 'react-icons/fa';
import { PERSONAL, SOCIALS } from '../data/constants';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand-col">
            <Link to="/" className="footer__brand" onClick={() => window.scrollTo({ top: 0 })}>
              Tanjim<span className="nav__dot">.</span>
            </Link>
            <p className="footer__tagline">{PERSONAL.tagline}</p>
            <div className="footer__socials">
              <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                <FaFacebookF />
              </a>
            </div>
          </div>

          <div>
            <span className="footer__heading mono">Navigation</span>
            <Link to="/" className="footer__link">Home</Link>
            <Link to="/about" className="footer__link">About</Link>
            <Link to="/contact" className="footer__link">Contact</Link>
          </div>

          <div>
            <span className="footer__heading mono">Services</span>
            <Link to="/services/real-estate" className="footer__link">Real Estate</Link>
            <Link to="/services/airbnb" className="footer__link">Airbnb</Link>
            <Link to="/services/wildlife" className="footer__link">Wildlife</Link>
          </div>

          <div>
            <span className="footer__heading mono">Contact</span>
            <a href={`mailto:${PERSONAL.email}`} className="footer__link">{PERSONAL.email}</a>
            <a href={PERSONAL.whatsapp} target="_blank" rel="noopener noreferrer" className="footer__link">WhatsApp</a>
            <span className="footer__link footer__link--static">{PERSONAL.location}</span>
          </div>
        </div>

        <div className="footer__base mono">
          <span>© {new Date().getFullYear()} {PERSONAL.name}. All rights reserved.</span>
          <span>Crafted with precision ✦</span>
        </div>
      </div>
    </footer>
  );
}
