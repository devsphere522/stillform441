/* ===================================================
 * UI — Shared building blocks
 * Reveal, SectionTitle, ChapterMarker, Accent
 * =================================================== */

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { AnimatedHeading, DrawRule } from './Motion';

const EASE = [0.2, 0.7, 0.2, 1] as const;

/* Fades content up once as it scrolls into view */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  // Visitors who ask for reduced motion get the content immediately
  if (useReducedMotion()) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* Sets one word of a heading in italic serif. The text itself is unchanged. */
export function Accent({ text, word }: { text: string; word?: string }) {
  if (!word) return <>{text}</>;
  const at = text.lastIndexOf(word);
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <em>{word}</em>
      {text.slice(at + word.length)}
    </>
  );
}

/* Chapter line, e.g. "Chapter 01 — Who I Am" */
export function ChapterMarker({ chapter, title }: { chapter: string; title: string }) {
  return (
    <span className="chapter mono">
      <span className="chapter__line" aria-hidden="true" />
      {chapter} — {title}
    </span>
  );
}

/* Section header: label (and chapter) on a rule, serif title, description */
interface SectionTitleProps {
  label: string;
  title: string;
  accent?: string;
  description?: string;
  chapter?: { chapter: string; title: string };
  id?: string;
}

export function SectionTitle({ label, title, accent, description, chapter, id }: SectionTitleProps) {
  return (
    <div className="section-head">
      <Reveal className="section-head__meta section-head__meta--drawn">
        <span className="mono section-head__label">{label}</span>
        {chapter && <ChapterMarker {...chapter} />}
        <DrawRule className="section-head__rule" />
      </Reveal>
      <AnimatedHeading className="section-head__title" text={title} accent={accent} id={id} delay={0.1} />
      {description && (
        <Reveal className="section-head__aside" delay={0.35}>
          <p>{description}</p>
        </Reveal>
      )}
    </div>
  );
}
