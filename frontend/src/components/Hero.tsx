/* ===================================================
 * HERO
 * UPDATE: Replace portrait image path below
 * UPDATE: Change hero text as needed
 * =================================================== */

import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import Img from './Img';
import { useSectionLink } from '../hooks';
import { realEstateImages } from '../data/realEstateImages';

/* ===== HERO PORTRAIT IMAGE ===== */
const HERO_PORTRAIT = '/images/hero-portrait.jpg';
/* Edited work shown behind the portrait: the first real estate "after" image */
const HERO_WORK = realEstateImages[0];

const EASE = [0.2, 0.7, 0.2, 1] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease: EASE },
});

export default function Hero() {
  const sectionLink = useSectionLink();
  const reduce = useReducedMotion();

  /* As the hero scrolls away: the text lifts and fades, the edited image
   * sinks slowly and the portrait rises faster, so the layers separate. */
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const workY = useTransform(scrollYProgress, [0, 1], ['0%', '6%']);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const scrolled = (style: object) => (reduce ? undefined : style);

  return (
    <section className="hero" aria-label="Hero section" ref={ref}>
      <div className="container hero__grid">
        <motion.div className="hero__text" style={scrolled({ y: textY, opacity: textOpacity })}>
          <motion.span className="hero__label mono" {...rise(0.05)}>
            <span className="chapter__line" aria-hidden="true" />
            Creative Designer &amp; Editor
          </motion.span>

          <h1 className="hero__title">
            {['Hi, I\'m', 'Tanjim', 'Hasan'].map((line, i) => (
              <span key={line} className="hero__title-line">
                <motion.span
                  style={{ display: 'inline-block' }}
                  initial={{ y: '105%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1, delay: 0.15 + i * 0.1, ease: EASE }}
                >
                  {i === 1 ? <em>{line}</em> : line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p className="hero__subtitle" {...rise(0.55)}>
            — a Creative Editor &amp; Visual Designer with 3+ years of experience creating impactful visuals through photo editing, video editing, and digital design.
          </motion.p>

          <motion.div className="hero__buttons" {...rise(0.65)}>
            <a href="#services" className="btn btn--ink" onClick={sectionLink('services')}>
              View Portfolio
            </a>
            <Link to="/contact" className="btn btn--ghost">
              Hire Me
            </Link>
          </motion.div>
        </motion.div>

        <div className="hero__visual">
          <motion.figure
            className="hero__work"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            transition={{ duration: 1.3, delay: 0.2, ease: EASE }}
          >
            <div className="hero__work-frame">
              <motion.div
                initial={reduce ? false : { scale: 1.3 }}
                animate={{ scale: 1 }}
                transition={{ duration: 2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <motion.div style={scrolled({ y: workY, scale: 1.14 })}>
                  <Img src={HERO_WORK.after} alt={HERO_WORK.title} sizes="(max-width: 1080px) 100vw, 55vw" priority />
                </motion.div>
              </motion.div>
            </div>
            <figcaption className="mono">{HERO_WORK.title}</figcaption>
          </motion.figure>
          <motion.div className="hero__portrait-track" style={scrolled({ y: portraitY })}>
            <motion.div
              className="hero__portrait"
              initial={reduce ? false : { opacity: 0, y: 40, clipPath: 'inset(100% 0 0 0)' }}
              animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0)' }}
              transition={{ duration: 1.2, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Img src={HERO_PORTRAIT} alt="Tanjim Hasan — Creative Designer and Photo Editor" sizes="(max-width: 760px) 45vw, 20vw" priority />
            </motion.div>
          </motion.div>
        </div>
      </div>

      <motion.div
        className="container hero__scroll mono"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        aria-hidden="true"
      >
        <span className="hero__scroll-line" />
        Scroll
      </motion.div>
    </section>
  );
}
