/* ===================================================
 * NAVBAR — With scroll progress
 * Links are set in data/constants.ts (NAV_LINKS).
 * Paths that start with "/#" scroll to a section on the home page.
 * =================================================== */

import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useScroll } from 'framer-motion';
import { useScrolled, useSectionLink } from '../hooks';
import { NAV_LINKS } from '../data/constants';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled();
  const sectionLink = useSectionLink();
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();

  /* Close the mobile menu on navigation, and lock page scroll while it's open */
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  /* Turning a phone sideways can hide the toggle: close the menu so the page isn't left locked */
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 761px)');
    const close = () => setOpen(false);
    wide.addEventListener('change', close);
    return () => wide.removeEventListener('change', close);
  }, []);

  const toTop = () => window.scrollTo({ top: 0 });

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <motion.div className="nav__progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />
      <nav className="container nav__inner" aria-label="Main navigation">
        <Link to="/" className="nav__brand" onClick={toTop}>
          Tanjim<span className="nav__dot">.</span>
        </Link>

        <div id="nav-menu" className={`nav__links ${open ? 'nav__links--open' : ''}`}>
          {NAV_LINKS.map((link) => {
            const section = link.path.startsWith('/#') ? link.path.slice(2) : null;
            return (
              <Link
                key={link.path}
                to={section ? '/' : link.path}
                className={`nav__link ${!section && pathname === link.path ? 'nav__link--active' : ''}`}
                onClick={(e) => {
                  setOpen(false);
                  if (section) sectionLink(section)(e);
                  else toTop();
                }}
              >
                {link.label}
              </Link>
            );
          })}
          <Link to="/contact" className="btn btn--ink nav__cta" onClick={() => setOpen(false)}>
            Hire Me
          </Link>
        </div>

        <button
          className="nav__toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          aria-controls="nav-menu"
        >
          <span />
          <span />
        </button>
      </nav>
    </header>
  );
}
