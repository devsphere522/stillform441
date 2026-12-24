/* ===================================================
 * FAQ — Accordion
 * Update questions in data/constants.ts
 * =================================================== */

import { useId, useState } from 'react';
import { FAQ_DATA } from '../data/constants';
import { Reveal } from './UI';
import { AnimatedHeading, DrawRule } from './Motion';

interface FAQProps {
  showTitle?: boolean;
}

export default function FAQ({ showTitle = true }: FAQProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className="section">
      <div className={`container faq ${showTitle ? '' : 'faq--untitled'}`}>
        {showTitle && (
          <div className="faq__intro">
            <Reveal className="section-head__meta section-head__meta--drawn">
              <span className="mono section-head__label">FAQ</span>
              <DrawRule className="section-head__rule" />
            </Reveal>
            <AnimatedHeading text="Frequently Asked Questions" accent="Questions" />
            <Reveal delay={0.3}>
              <p>Everything you need to know about working with me.</p>
            </Reveal>
          </div>
        )}

        <div className="faq__list">
          <DrawRule className="faq__rule" />
          {FAQ_DATA.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <Reveal key={item.question} delay={index * 0.06} className={`faq__item ${isOpen ? 'faq__item--open' : ''}`}>
                <h3 className="faq__heading">
                  <button
                    className="faq__q"
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={`${baseId}-a${index}`}
                  >
                    <span className="faq__num mono" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                    <span className="faq__text">{item.question}</span>
                    <span className="faq__icon" aria-hidden="true" />
                  </button>
                </h3>
                <div id={`${baseId}-a${index}`} className="faq__a" role="region" aria-hidden={!isOpen}>
                  <div>
                    <p>{item.answer}</p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
