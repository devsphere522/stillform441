/* ===================================================
 * INK PAGE — Wraps a page in paper, one thread and one pen
 * Everything inside marked data-ink (InkText, InkSketch) is
 * drawn by the pen as the thread reaches it. See ink/engine.ts
 * =================================================== */

import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import Pen from './Pen';
import { InkContext } from '../ink/context';
import { startInk } from '../ink/engine';
import { INK } from '../data/constants';

export default function InkPage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const still = !!useReducedMotion();
  const { state } = useLocation();

  useLayoutEffect(
    () => startInk(root.current!, {
      still,
      // A link that leads straight to a lower section
      skipIntro: !!(state as { scrollTo?: string } | null)?.scrollTo,
    }),
    // Starts once per visit; Home clears `state` right after arriving
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [still],
  );

  return (
    <InkContext.Provider value={true}>
      <div className="ink-page" ref={root} style={{ '--ink-blue': INK.color, '--pen-size': INK.penSize } as CSSProperties}>
        <svg className="ink-thread" aria-hidden="true" />
        {children}
        {!still && <Pen />}
      </div>
    </InkContext.Provider>
  );
}
