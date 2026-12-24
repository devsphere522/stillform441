/* ===================================================
 * MAIN LAYOUT — Navbar, page, footer
 * =================================================== */

import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import OrderPopup from '../components/OrderPopup';

export default function MainLayout() {
  const { pathname } = useLocation();

  /* Start each new page at the top */
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link" onClick={(e) => {
        e.preventDefault();
        document.getElementById('main')?.focus();
      }}>
        Skip to content
      </a>
      <Navbar />
      <main id="main" tabIndex={-1} style={{ outline: 'none' }}>
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>
      <Footer />
      <OrderPopup />
    </>
  );
}
