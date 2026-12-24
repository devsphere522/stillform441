/* ===================================================
 * TESTIMONIALS — Editorial quote layout
 * Update testimonials in data/constants.ts
 * =================================================== */

import { TESTIMONIALS } from '../data/constants';
import { Reveal, SectionTitle } from './UI';

/* Long reviews take two of three columns, short ones one. A review left
 * alone on the last row spans the full width as a closing pull quote. */
function layout(items: typeof TESTIMONIALS) {
  let col = 0;
  return items.map((t, i) => {
    const span = t.quote.length > 140 ? 2 : 1;
    if (col + span > 3) col = 0;
    const startsRow = col === 0;
    col = (col + span) % 3;
    const last = i === items.length - 1 && startsRow;
    return { t, wide: last ? 'quote--last' : span === 2 ? 'quote--long' : '' };
  });
}

interface TestimonialsProps {
  showTitle?: boolean;
  label?: string;
  title?: string;
}

export default function Testimonials({
  showTitle = true,
  label = 'TESTIMONIALS',
  title = 'What Clients Say',
}: TestimonialsProps) {
  return (
    <section className="section">
      <div className="container">
        {showTitle && (
          <SectionTitle
            label={label}
            title={title}
            accent={title.split(' ').pop()}
            description="Real feedback from real clients who trust their visual content with me."
          />
        )}

        <div className="quotes">
          {layout(TESTIMONIALS).map(({ t, wide }, i) => (
            <Reveal key={t.id} delay={(i % 2) * 0.06} className={`quote ${wide}`}>
              <blockquote className="quote__text">"{t.quote}"</blockquote>
              <div className="quote__by">
                <span className="mono">{t.name}</span>
                <span className="quote__stars" aria-label={`${t.rating} out of 5 stars`}>
                  {'★'.repeat(t.rating)}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
