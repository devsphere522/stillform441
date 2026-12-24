/* ===================================================
 * ABOUT PAGE — Full about page
 * =================================================== */

import { Link } from 'react-router-dom';
import Img from '../components/Img';
import { CtaBanner, SoftwareList } from '../components/Blocks';
import { Reveal, SectionTitle } from '../components/UI';
import { AnimatedHeading, ImageReveal, ScrollText } from '../components/Motion';
import { PERSONAL } from '../data/constants';
import { useSectionLink } from '../hooks';

export default function About() {
  const sectionLink = useSectionLink();

  return (
    <>
      {/* ===== Hero ===== */}
      <section className="container about-hero">
        <Reveal className="about-hero__text">
          <span className="mono section-head__label">About Me</span>
          <AnimatedHeading as="h1" className="about-hero__name" text={PERSONAL.name} delay={0.15} immediate />
          <p>
            I'm a passionate creative designer and photo editor based in {PERSONAL.location},
            with over 3 years of professional freelance experience transforming visual content
            for clients worldwide.
          </p>
          <p>
            My mission is simple: to elevate every image I touch to its highest potential.
            Whether it's a luxury villa listing, a cozy Airbnb apartment, or a breathtaking
            wildlife capture — I bring the same level of precision, creativity, and
            dedication to every project.
          </p>
          <div className="hero__buttons">
            <Link to="/contact" className="btn btn--ink">Get in Touch</Link>
            <a href="#services" className="btn btn--ghost" onClick={sectionLink('services')}>
              View My Work
            </a>
          </div>
        </Reveal>
        <ImageReveal className="about-hero__portrait" parallax={5} delay={0.2}>
          <Img src="/images/hero-portrait.jpg" alt={PERSONAL.name} sizes="(max-width: 760px) 90vw, 40vw" priority />
        </ImageReveal>
      </section>

      {/* ===== Philosophy ===== */}
      <section className="section section--tint">
        <div className="container">
          <SectionTitle label="PHILOSOPHY" title="My Creative Philosophy" accent="Philosophy" />
          <div className="philosophy">
            <div>
              <AnimatedHeading as="h3" className="philosophy__quote" text="Every Pixel Has a Purpose" accent="Purpose" />
            </div>
            <Reveal className="philosophy__body" delay={0.08}>
              <ScrollText text="I believe that great photo editing is invisible. The viewer should never notice the editing — they should only feel the emotion, the beauty, and the story that the image conveys." />
              <p>
                My approach combines technical precision with artistic intuition. I don't follow
                trends — I create timeless visuals that serve a purpose: to help my clients
                succeed in their business.
              </p>
              <p>
                Whether it's helping a realtor sell a $2 million property or helping a wildlife
                photographer prepare for an exhibition, I treat every project with the same
                level of care and excellence.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== Software ===== */}
      <section className="section">
        <div className="container">
          <SectionTitle label="TOOLS" title="Software I Master" accent="Master" />
          <SoftwareList />
        </div>
      </section>

      {/* ===== CTA ===== */}
      <CtaBanner
        title="Let's Create Something Extraordinary"
        accent="Extraordinary"
        description="Ready to elevate your visual content? Let's discuss your next project."
        secondaryLabel="Email Me"
      />
    </>
  );
}
