/* ===================================================
 * INK HERO — A fountain pen writes the big word
 * The lettering is a filled shape (word.svg) uncovered by an SVG
 * mask made of centreline strokes (strokes.svg). ink/intro.ts draws
 * the strokes in writing order with the nib on the leading end.
 * Speed, ink colour and pen size: INK in data/constants.ts
 * How to draw your own lettering: assets/handwriting/README.md
 * =================================================== */

import { Link } from 'react-router-dom';
import { useSectionLink } from '../hooks';
import { PERSONAL } from '../data/constants';
import wordSvg from '../assets/handwriting/word.svg?raw';
import strokesSvg from '../assets/handwriting/strokes.svg?raw';

const paths = (svg: string) => [...new DOMParser().parseFromString(svg, 'image/svg+xml').querySelectorAll('path')];
const attr = (el: Element, name: string) => el.getAttribute(name) ?? '';

const VIEW_BOX = /viewBox="([^"]+)"/.exec(wordSvg)![1];
const [VB_X, VB_Y, VB_W, VB_H] = VIEW_BOX.split(/[\s,]+/).map(Number);
const WORD = paths(wordSvg).map((p) => attr(p, 'd'));
const STROKES = paths(strokesSvg)
  .map((p) => ({ id: attr(p, 'id'), d: attr(p, 'd'), width: attr(p, 'stroke-width') }))
  .sort((a, b) => parseInt(a.id, 10) - parseInt(b.id, 10));
const isFlourish = (id: string) => id.includes('flourish');

export default function InkHero() {
  const sectionLink = useSectionLink();

  return (
    <section className="ink-hero" aria-label="Hero section">
      <h1 className="ink-hero__title">
        <span className="ink-hero__greeting">hi, i'm {PERSONAL.name}</span>
        <span className="sr-only"> portfolio</span>
      </h1>

      <div className="ink-hero__art">
        <svg viewBox={VIEW_BOX} aria-hidden="true">
          <defs>
            <mask id="ink-mask" maskUnits="userSpaceOnUse" x={VB_X} y={VB_Y} width={VB_W} height={VB_H}>
              <g fill="none" stroke="#fff" strokeLinejoin="round">
                {STROKES.filter((s) => !isFlourish(s.id)).map((s) => (
                  <path key={s.id} data-stroke={s.id} d={s.d} strokeWidth={s.width} />
                ))}
              </g>
            </mask>
          </defs>
          <g data-word mask="url(#ink-mask)" fill="var(--ink-blue)">
            {WORD.map((d) => <path key={d} d={d} />)}
          </g>
          {STROKES.filter((s) => isFlourish(s.id)).map((s) => (
            <path key={s.id} data-stroke={s.id} d={s.d} className="ink-hero__line" />
          ))}
        </svg>
      </div>

      <p className="ink-hero__subtitle ink-hero__fade">
        — a Creative Editor &amp; Visual Designer with 3+ years of experience creating impactful visuals through photo editing, video editing, and digital design.
      </p>
      <div className="ink-hero__buttons">
        <a href="#services" className="btn btn--ink ink-hero__fade" onClick={sectionLink('services')}>
          View Portfolio
        </a>
        <Link to="/contact" className="btn btn--ghost ink-hero__fade">
          Hire Me
        </Link>
      </div>
    </section>
  );
}
