/* ===================================================
 * COMPARE — Before/after slider
 * A native range input sits over the images, so it works
 * with mouse, touch and keyboard (arrow keys) alike.
 * =================================================== */

import { useEffect, useId, useRef, useState, type CSSProperties } from 'react';
import { animate, useInView, useMotionValue, useReducedMotion, type AnimationPlaybackControls } from 'framer-motion';
import Img from './Img';

interface CompareProps {
  before: string;
  after: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}

export default function Compare({ before, after, alt, sizes, priority = false, className = '' }: CompareProps) {
  const [position, setPosition] = useState(50);
  const id = useId();

  /* The first time the slider is well in view, it sweeps once to show it can be
   * dragged. Any interaction from the visitor stops the sweep at once. */
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const sweep = useMotionValue(50);
  const controls = useRef<AnimationPlaybackControls | null>(null);
  const touched = useRef(false);

  useEffect(() => {
    if (!inView || reduce || touched.current) return;
    const unsubscribe = sweep.on('change', (v) => { if (!touched.current) setPosition(v); });
    controls.current = animate(sweep, [50, 22, 78, 50], {
      duration: 2.6,
      delay: 0.4,
      ease: [0.45, 0, 0.25, 1],
      times: [0, 0.3, 0.72, 1],
    });
    return () => { controls.current?.stop(); unsubscribe(); };
  }, [inView, reduce, sweep]);

  const takeOver = () => {
    touched.current = true;
    controls.current?.stop();
  };

  return (
    <div ref={ref} className={`compare ${className}`} style={{ '--pos': `${position}%` } as CSSProperties}>
      <Img className="compare__img" src={after} alt={`${alt} — After`} sizes={sizes} priority={priority} draggable={false} />
      <Img
        className="compare__img compare__img--before"
        src={before}
        alt={`${alt} — Before`}
        sizes={sizes}
        priority={priority}
        draggable={false}
      />
      <span className="compare__tag compare__tag--before mono" aria-hidden="true">Before</span>
      <span className="compare__tag compare__tag--after mono" aria-hidden="true">After</span>
      <span className="compare__handle" aria-hidden="true" />
      <label htmlFor={id} className="sr-only">{alt}: Before / After</label>
      <input
        id={id}
        className="compare__range"
        type="range"
        min={0}
        max={100}
        step={0.5}
        value={position}
        onPointerDown={takeOver}
        onKeyDown={takeOver}
        onChange={(e) => { takeOver(); setPosition(Number(e.target.value)); }}
      />
    </div>
  );
}
