/* ===================================================
 * BLOCKS — Sections shared between pages
 * CtaBanner, SoftwareList, FeatureList
 * =================================================== */

import { Link } from 'react-router-dom';
import { ChapterMarker, Reveal } from './UI';
import { AnimatedHeading, DrawRule } from './Motion';
import { PERSONAL, SOFTWARE } from '../data/constants';

/* ===== Closing call to action (dark band that runs into the footer) ===== */
interface CtaBannerProps {
  title: string;
  accent?: string;
  description: string;
  secondaryLabel: string;
  chapter?: { chapter: string; title: string };
}

export function CtaBanner({ title, accent, description, secondaryLabel, chapter }: CtaBannerProps) {
  return (
    <section className="cta" data-chapter={chapter ? `${chapter.chapter} — ${chapter.title}` : undefined}>
      <div className="container">
        <div className="cta__inner">
          {chapter && <Reveal><ChapterMarker {...chapter} /></Reveal>}
          <AnimatedHeading className="cta__title" text={title} accent={accent} delay={0.1} />
          <div className="cta__row">
            <DrawRule className="cta__rule" delay={0.3} />
            <Reveal delay={0.4}>
              <p className="cta__desc">{description}</p>
            </Reveal>
            <Reveal className="cta__buttons" delay={0.5}>
              <Link to="/contact" className="btn btn--light">Start a Project</Link>
              <a href={`mailto:${PERSONAL.email}`} className="btn btn--ghost-light">{secondaryLabel}</a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ===== Software list ===== */
export function SoftwareList() {
  return (
    <ul className="software">
      {SOFTWARE.map((sw) => (
        <li key={sw.name} className="software__item">
          <span className="software__icon mono" aria-hidden="true">{sw.icon}</span>
          <span className="software__name">{sw.name}</span>
        </li>
      ))}
    </ul>
  );
}

/* ===== Icon + title + description list ===== */
export function FeatureList({ items }: { items: { icon: string; title: string; desc: string }[] }) {
  return (
    <ul className="features">
      {items.map((item, i) => (
        <li key={item.title} className="features__item">
          <Reveal delay={(i % 3) * 0.06}>
            <span className="features__icon" aria-hidden="true">{item.icon}</span>
            <h3 className="features__title">{item.title}</h3>
            <p className="features__desc">{item.desc}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
