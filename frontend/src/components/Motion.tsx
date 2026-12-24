/* ===================================================
 * MOTION — Reveal and scroll-storytelling effects
 * AnimatedHeading, ImageReveal, ScrollText, DrawRule
 * Every effect falls back to static content when the
 * visitor's device asks for reduced motion.
 * =================================================== */

import { Fragment, useContext, useRef, type ReactNode } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import InkText from './InkText';
import { InkContext } from '../ink/context';

export const EASE = [0.2, 0.7, 0.2, 1] as const;
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;

/* Finds where the accent words start inside the heading's words */
function accentStart(words: string[], accent?: string) {
  if (!accent) return { start: -1, length: 0 };
  const target = accent.split(' ');
  for (let i = words.length - target.length; i >= 0; i--) {
    if (target.every((w, j) => words[i + j] === w)) return { start: i, length: target.length };
  }
  return { start: -1, length: 0 };
}

/* ===== Heading that rises in word by word from behind a mask ===== */
interface AnimatedHeadingProps {
  text: string;
  accent?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  id?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view (for page headers) */
  immediate?: boolean;
}

export function AnimatedHeading({ text, accent, as: Tag = 'h2', className, id, delay = 0, immediate = false }: AnimatedHeadingProps) {
  const reduce = useReducedMotion();
  const ink = useContext(InkContext);
  const words = text.split(' ');
  const { start, length } = accentStart(words, accent);
  const isAccent = (i: number) => start >= 0 && i >= start && i < start + length;

  if (ink) return <InkText as={Tag} className={className} id={id} text={text} />;

  if (reduce) {
    return (
      <Tag className={className} id={id}>
        {words.map((w, i) => (
          <span key={i}>{isAccent(i) ? <em>{w}</em> : w}{i < words.length - 1 ? ' ' : ''}</span>
        ))}
      </Tag>
    );
  }

  const trigger = immediate
    ? { initial: 'hidden', animate: 'show' }
    : { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '0px 0px -12% 0px' } };

  return (
    <Tag className={className} id={id}>
      <motion.span
        {...trigger}
        variants={{ show: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
      >
        {words.map((w, i) => (
          <Fragment key={i}>
            <span className="word">
              <motion.span
                className="word__inner"
                variants={{
                  hidden: { y: '110%', rotate: 2 },
                  show: { y: '0%', rotate: 0, transition: { duration: 1, ease: EASE_OUT_EXPO } },
                }}
              >
                {isAccent(i) ? <em>{w}</em> : w}
              </motion.span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </motion.span>
    </Tag>
  );
}

/* ===== Image that wipes up into view and settles; optional scroll parallax =====
 * `parallax` is how far (in %) the image drifts while it crosses the screen. */
interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  parallax?: number;
  delay?: number;
}

export function ImageReveal({ children, className = '', parallax = 0, delay = 0 }: ImageRevealProps) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [`${-parallax}%`, `${parallax}%`]);

  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      ref={ref}
      className={`image-reveal ${className}`}
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.3, delay, ease: EASE_OUT_EXPO }}
    >
      <motion.div className="image-reveal__layer" style={parallax ? { y, scale: 1 + parallax / 50 } : undefined}>
        <motion.div
          className="image-reveal__layer"
          initial={{ scale: 1.25 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, delay, ease: EASE_OUT_EXPO }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/* ===== Paragraph whose words brighten one by one as it scrolls through the screen ===== */
function ScrollWord({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{' '}
    </>
  );
}

export function ScrollText({ text, className }: { text: string; className?: string }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });

  if (reduce) return <p className={className}>{text}</p>;

  const words = text.split(/\s+/);
  return (
    <p ref={ref} className={className}>
      <span>
        {words.map((w, i) => (
          <ScrollWord key={i} word={w} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} />
        ))}
      </span>
    </p>
  );
}

/* ===== Hairline that draws itself from left to right ===== */
export function DrawRule({ className = '', delay = 0 }: { className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.span
      aria-hidden="true"
      className={`draw-rule ${className}`}
      initial={reduce ? false : { scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease: EASE_OUT_EXPO }}
    />
  );
}
