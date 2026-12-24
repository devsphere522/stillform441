/* ===================================================
 * 404 PAGE
 * =================================================== */

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const EASE = [0.2, 0.7, 0.2, 1] as const;

export default function NotFound() {
  return (
    <section className="container notfound">
      <motion.div
        className="notfound__number"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: EASE }}
      >
        404
      </motion.div>
      <motion.div
        className="notfound__body"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
      >
        <h1>Page Not <em>Found</em></h1>
        <p>
          The page you're looking for doesn't exist or has been moved.
          Let's get you back to exploring extraordinary visuals.
        </p>
        <div className="hero__buttons">
          <Link to="/" className="btn btn--ink">Back to Home</Link>
          <Link to="/contact" className="btn btn--ghost">Contact Me</Link>
        </div>
      </motion.div>
    </section>
  );
}
