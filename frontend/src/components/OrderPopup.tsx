/* ===================================================
 * ORDER POPUP — Invites visitors to email an order
 * Shows once per visit: after 25 seconds, or once the visitor
 * has scrolled halfway down a page, whichever comes first.
 * Never on the contact page, which already has the form.
 * =================================================== */

import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { PERSONAL } from '../data/constants';

const SEEN_KEY = 'order-popup-seen';
const DELAY_MS = 25_000;
const SCROLL_SHARE = 0.5;
const EASE = [0.16, 1, 0.3, 1] as const;

const MAIL_LINK = `mailto:${PERSONAL.email}?subject=${encodeURIComponent('Photo Editing Order')}`;

function alreadySeen() {
  try { return sessionStorage.getItem(SEEN_KEY) === '1'; } catch { return false; }
}
function markSeen() {
  try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* storage blocked: show once per page load */ }
}

export default function OrderPopup() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  /* Decide when to show it */
  useEffect(() => {
    if (open || alreadySeen() || pathname === '/contact') return;

    const show = () => {
      if (alreadySeen()) return;
      markSeen();
      lastFocus.current = document.activeElement as HTMLElement | null;
      setOpen(true);
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max >= SCROLL_SHARE) show();
    };
    const timer = window.setTimeout(show, DELAY_MS);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('scroll', onScroll);
    };
  }, [pathname, open]);

  const close = () => {
    setOpen(false);
    lastFocus.current?.focus?.();
  };

  /* While open: Escape closes, Tab stays inside, focus starts on the main action */
  useEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    dialog?.querySelector<HTMLElement>('.btn--ink')?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab' || !dialog) return;
      const items = [...dialog.querySelectorAll<HTMLElement>('a[href], button')];
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  /* Leaving the page closes it */
  useEffect(() => { setOpen(false); }, [pathname]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard blocked: the address is still visible to copy by hand */ }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="order-popup"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
        >
          <motion.div
            ref={dialogRef}
            className="order-popup__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-popup-title"
            aria-describedby="order-popup-desc"
            initial={{ opacity: 0, y: 40, clipPath: 'inset(12% 0 0 0)' }}
            animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
            exit={{ opacity: 0, y: 20, transition: { duration: 0.35, ease: EASE } }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <button type="button" className="order-popup__close" aria-label="Close" onClick={close}>
              <span aria-hidden="true" />
            </button>

            <span className="mono section-head__label">Order by Email</span>
            <h2 id="order-popup-title" className="order-popup__title">
              Ready to place an <em>order?</em>
            </h2>
            <p id="order-popup-desc" className="order-popup__desc">
              Email me your photos and what you need. Typical response time is within 2-4 hours
              during business hours.
            </p>

            <div className="order-popup__email">
              <a href={MAIL_LINK} className="order-popup__address">{PERSONAL.email}</a>
              <button type="button" className="order-popup__copy mono" onClick={copyEmail}>
                {copied ? 'Copied ✓' : 'Copy'}
              </button>
            </div>

            <div className="order-popup__actions">
              <a href={MAIL_LINK} className="btn btn--ink" onClick={close}>Email Me to Order</a>
              <button type="button" className="btn btn--ghost" onClick={close}>Not Now</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
