/* ===================================================
 * HOME PAGE — All homepage sections
 * Chapter-based storytelling experience
 * =================================================== */

import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import InkHero from '../components/InkHero';
import Img from '../components/Img';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import { FeatureList, SoftwareList } from '../components/Blocks';
import { Reveal, SectionTitle, ChapterMarker } from '../components/UI';
import { ImageReveal } from '../components/Motion';
import InkPage from '../components/InkPage';
import InkSketch, { type Sketch } from '../components/InkSketch';
import InkText from '../components/InkText';
import ChapterRail from '../components/ChapterRail';
import ExhibitionGallery from '../components/ExhibitionGallery';
import { PERSONAL, SERVICES, PROCESS_STEPS, SOFTWARE, WHY_CHOOSE } from '../data/constants';
import { realEstateGallery } from '../data/realEstateImages';
import { airbnbGallery } from '../data/airbnbImages';
import { wildlifeGallery } from '../data/wildlifeImages';

/* ===== ABOUT SECTION ===== */
function AboutSection() {
  return (
    <section className="section" id="about" data-chapter="Chapter 01 — Who I Am">
      <div className="container ink-about">
        <div className="ink-about__text">
          <Reveal><ChapterMarker chapter="Chapter 01" title="Who I Am" /></Reveal>
          <InkText className="ink-about__title" text={PERSONAL.tagline} />
          <Reveal delay={0.3}>
            <p className="lede">
              I'm Tanjim Hasan, a Creative Editor &amp; Visual Designer with 3+ years of experience delivering high-quality photo editing, video editing, and digital design solutions for clients worldwide. I combine creativity, precision, and attention to detail to create visuals that help brands, businesses, and creators stand out.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <ul className="ink-tags" aria-label="Tools I use">
              {SOFTWARE.map((sw) => <li key={sw.name}>{sw.name}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={0.5}>
            <Link to="/about" className="link-arrow">
              Learn More About Me <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
        <ImageReveal className="ink-about__image" parallax={6}>
          <Img src="/images/hero-portrait.jpg" alt="Tanjim Hasan portrait" sizes="(max-width: 760px) 70vw, 30vw" />
        </ImageReveal>
      </div>
    </section>
  );
}

/* ===== PROCESS SECTION =====
 * Steps zigzag down the page; the pen circles each number, writes the
 * step's name and sketches its icon. */
const STEP_ICONS: Sketch[] = ['chat', 'pencil', 'palette', 'laptop', 'rocket'];

function ProcessSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          label="PROCESS"
          title="My Editing Workflow"
          accent="Workflow"
          description="A systematic approach to delivering consistently premium results."
        />
        <ol className="ink-steps">
          {PROCESS_STEPS.map((step, i) => (
            <li key={step.number} className="ink-step">
              <span className="ink-step__num">
                {step.number}
                <InkSketch name="circle" />
              </span>
              <div>
                <div className="ink-step__head">
                  <InkText as="h3" kind="name" text={step.title} />
                  <InkSketch name={STEP_ICONS[i % STEP_ICONS.length]} className="ink-step__icon" />
                </div>
                <Reveal><p className="ink-step__desc">{step.desc}</p></Reveal>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ===== SERVICES SECTION ===== */
function ServicesSection() {
  return (
    <section className="section" id="services" data-chapter="Chapter 02 — Why Editing Matters">
      <div className="container">
        <SectionTitle
          chapter={{ chapter: 'Chapter 02', title: 'Why Editing Matters' }}
          label="SERVICES"
          title="Premium Editing Services"
          accent="Services"
          description="Every image deserves to reach its full potential. Here's how I can transform your visual content."
        />

        <ul className="ink-cards">
          {SERVICES.map((service) => (
            <li key={service.id} className="ink-card">
              <Link to={`/services/${service.id}`}>
                <div className="ink-card__media">
                  <Img src={service.heroImage} alt={service.title} sizes="(max-width: 760px) 100vw, 30vw" />
                </div>
                <h3 className="ink-card__name">{service.title}</h3>
                <p className="ink-card__desc">{service.shortDesc}</p>
                <span className="ink-card__link">Explore Service →</span>
              </Link>
              <InkSketch name="tick" className="ink-card__tick" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ===== FEATURED PROJECTS =====
 * Every gallery image from the three services, each linking to its service. */
const FEATURED = [
  { item: realEstateGallery[0], category: 'Real Estate', link: '/services/real-estate' },
  { item: airbnbGallery[0], category: 'Airbnb', link: '/services/airbnb' },
  { item: airbnbGallery[2], category: 'Airbnb', link: '/services/airbnb' },
  { item: realEstateGallery[1], category: 'Real Estate', link: '/services/real-estate' },
  { item: realEstateGallery[2], category: 'Real Estate', link: '/services/real-estate' },
  { item: airbnbGallery[1], category: 'Airbnb', link: '/services/airbnb' },
  { item: realEstateGallery[3], category: 'Real Estate', link: '/services/real-estate' },
  { item: airbnbGallery[3], category: 'Airbnb', link: '/services/airbnb' },
  { item: wildlifeGallery[0], category: 'Wildlife', link: '/services/wildlife' },
]
  .filter((p) => p.item)
  .map(({ item, category, link }) => ({ ...item, category, link }));

function FeaturedProjects() {
  return (
    <section className="section" id="work" data-chapter="Chapter 03 — How I Transform Images">
      <div className="container">
        <SectionTitle
          chapter={{ chapter: 'Chapter 03', title: 'How I Transform Images' }}
          label="PORTFOLIO"
          title="Featured Projects"
          accent="Projects"
          description="A curated selection of my finest work across real estate, Airbnb, and wildlife photography."
        />
      </div>
      <ExhibitionGallery items={FEATURED} />
    </section>
  );
}

/* ===== SOFTWARE SKILLS ===== */
function SoftwareSection() {
  return (
    <section className="section">
      <div className="container">
        <SectionTitle
          label="TOOLS"
          title="Software Mastery"
          accent="Mastery"
          description="Industry-leading tools, mastered through thousands of hours of creative work."
        />
        <SoftwareList />
      </div>
    </section>
  );
}

/* ===== WHY CHOOSE ME ===== */
function WhyChooseSection() {
  return (
    <section className="section section--tint" data-chapter="Chapter 05 — Client Trust">
      <div className="container">
        <SectionTitle
          chapter={{ chapter: 'Chapter 05', title: 'Client Trust' }}
          label="WHY ME"
          title="Why Clients Choose Me"
          accent="Choose Me"
          description="The difference between ordinary and extraordinary is attention to detail."
        />
        <FeatureList items={WHY_CHOOSE} />
      </div>
    </section>
  );
}

/* ===== CLOSING CALL TO ACTION =====
 * The pen writes the closing line, circles the button and signs off
 * with a heart. */
function ContactSection() {
  return (
    <section className="section ink-contact" data-chapter="Chapter 06 — Let's Work Together">
      <div className="container">
        <Reveal><ChapterMarker chapter="Chapter 06" title="Let's Work Together" /></Reveal>
        <div data-ink-center>
          <InkText className="ink-contact__title" text="Ready to Transform Your Visual Content?" />
        </div>
        <Reveal>
          <p className="ink-contact__desc">Let's collaborate to create stunning visuals that captivate your audience and elevate your brand to new heights.</p>
        </Reveal>
        <div className="ink-contact__action">
          <Link to="/contact" className="btn btn--ink">Start a Project</Link>
          <InkSketch name="oval" className="ink-contact__oval" />
          <InkSketch name="heart" className="ink-contact__heart" />
        </div>
        <div>
          <a href={`mailto:${PERSONAL.email}`} className="link-arrow">Send an Email</a>
        </div>
      </div>
    </section>
  );
}

/* ===== HOME PAGE COMPOSITION ===== */
export default function Home() {
  const location = useLocation();
  const navigate = useNavigate();

  /* Arriving from another page via a section link: scroll to that section,
   * then clear the state so back/refresh don't scroll again. */
  useEffect(() => {
    const target = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (!target) return;
    // Not cancelled on cleanup: clearing the state below re-runs this effect
    setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
    navigate(location.pathname, { replace: true, state: null });
  }, [location.state, location.pathname, navigate]);

  return (
    <>
      <InkPage>
        <ChapterRail />
        <InkHero />
        <AboutSection />
        <ProcessSection />
        <ServicesSection />
        <FeaturedProjects />
        <SoftwareSection />
        <WhyChooseSection />
        <Testimonials />
        <FAQ />
        <ContactSection />
      </InkPage>
    </>
  );
}
