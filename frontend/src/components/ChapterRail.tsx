/* ===================================================
 * CHAPTER RAIL — Fixed "now reading" chapter indicator
 * Shows the chapter of the section in the middle of the
 * screen. Sections opt in with a data-chapter attribute.
 * Desktop only; hidden over the hero.
 * =================================================== */

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function ChapterRail() {
  const [chapter, setChapter] = useState<string | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const middle = window.innerHeight * 0.5;
        const sections = [...document.querySelectorAll<HTMLElement>('[data-chapter]')];
        // The last chapter whose top has passed the middle of the screen
        const current = sections.filter((s) => s.getBoundingClientRect().top < middle).pop();
        const footer = document.querySelector('footer');
        const pastEnd = footer && footer.getBoundingClientRect().top < middle;
        setChapter(current && !pastEnd ? current.dataset.chapter ?? null : null);
      });
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div className="chapter-rail mono" aria-hidden="true">
      <AnimatePresence mode="wait">
        {chapter && (
          <motion.span
            key={chapter}
            className="chapter-rail__label"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.45, ease: [0.2, 0.7, 0.2, 1] }}
          >
            <span className="chapter-rail__line" />
            {chapter}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
