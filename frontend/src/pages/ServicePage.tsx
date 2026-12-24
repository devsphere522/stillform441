/* ===================================================
 * SERVICE PAGE — Reusable template for all services
 * Dynamic data based on URL slug
 * =================================================== */

import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Compare from '../components/Compare';
import ExhibitionGallery, { type GalleryItem } from '../components/ExhibitionGallery';
import Img from '../components/Img';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import { CtaBanner, FeatureList } from '../components/Blocks';
import { Reveal, SectionTitle } from '../components/UI';
import { AnimatedHeading, ImageReveal } from '../components/Motion';
import { SERVICES, PERSONAL } from '../data/constants';
import { realEstateImages, realEstateGallery } from '../data/realEstateImages';
import { airbnbImages, airbnbGallery } from '../data/airbnbImages';
import { wildlifeImages, wildlifeGallery } from '../data/wildlifeImages';

interface ComparePair { id: number; before: string; after: string; title: string }

/* Map service slugs to their before/after data */
const imageDataMap: Record<string, { compareImages: ComparePair[]; gallery: GalleryItem[] }> = {
  'real-estate': { compareImages: realEstateImages, gallery: realEstateGallery },
  airbnb: { compareImages: airbnbImages, gallery: airbnbGallery },
  wildlife: { compareImages: wildlifeImages as ComparePair[], gallery: wildlifeGallery },
};

const EASE = [0.2, 0.7, 0.2, 1] as const;

export default function ServicePage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICES.find((s) => s.id === slug);
  const imageData = slug ? imageDataMap[slug] : null;

  if (!service || !imageData) {
    return <Navigate to="/404" replace />;
  }

  // "Real Estate Photo Editing" → accent the service name in the heading
  const serviceName = service.title.replace(' Photo Editing', '');

  return (
    <>
      {/* ===== Service Hero ===== */}
      <section className="service-hero">
        <div className="container service-hero__head">
          <motion.span
            className="mono section-head__label"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            PREMIUM SERVICE
          </motion.span>
          <AnimatedHeading
            as="h1"
            className="service-hero__title"
            text={`${serviceName} Photo Editing`}
            accent={serviceName}
            delay={0.08}
            immediate
          />
          <motion.div
            className="service-hero__side"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.16, ease: EASE }}
          >
            <p className="lede">{service.description}</p>
            <div className="hero__buttons">
              <Link to="/contact" className="btn btn--ink">Get a Quote</Link>
              <a href={`mailto:${PERSONAL.email}`} className="btn btn--ghost">Email Me</a>
            </div>
          </motion.div>
        </div>
        <ImageReveal className="service-hero__image" parallax={8} delay={0.15}>
          <Img src={service.heroImage} alt={service.title} sizes="100vw" priority />
        </ImageReveal>
      </section>

      {/* ===== Benefits ===== */}
      <section className="section">
        <div className="container">
          <SectionTitle
            label="BENEFITS"
            title="What You Get"
            accent="Get"
            description="Every aspect of the editing process is designed to deliver maximum impact."
          />
          <FeatureList items={service.benefits} />
        </div>
      </section>

      {/* ===== Before/After Comparison (Hidden for Wildlife) ===== */}
      {slug !== 'wildlife' && (
        <section className="section section--tint">
          <div className="container">
            <SectionTitle
              label="BEFORE & AFTER"
              title="See the Transformation"
              accent="Transformation"
              description="Drag the slider to see the difference professional editing makes."
            />
            <div className="pairs">
              {imageData.compareImages.map((img, i) => (
                <Reveal key={img.id} className="pair">
                  <Compare before={img.before} after={img.after} alt={img.title} sizes="(max-width: 760px) 100vw, 75vw" />
                  <div className="pair__caption">
                    <span className="mono">{String(i + 1).padStart(2, '0')}</span>
                    <h3>{img.title}</h3>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== Video Showcase Section (Real Estate only) ===== */}
      {slug === 'real-estate' && (
        <section className="section">
          <div className="container">
            <SectionTitle
              label="SHOWCASE"
              title="Before & After Showcase"
              accent="Showcase"
              description="See how professional post-production transforms raw property shots into stunning, high-end listings that sell."
            />
            <Reveal className="video-frame">
              <video controls muted loop playsInline preload="metadata">
                <source src="/images/real-estate/showcase.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </Reveal>
          </div>
        </section>
      )}

      {/* ===== Workflow ===== */}
      <section className={`section ${slug === 'real-estate' ? 'section--tint' : ''}`}>
        <div className="container">
          <SectionTitle
            label="WORKFLOW"
            title="How It Works"
            accent="Works"
            description="A streamlined process designed for efficiency and quality."
          />
          <ol className="steps-list">
            {service.workflow.map((step, i) => (
              <motion.li
                key={step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: EASE }}
              >
                <span className="mono">0{i + 1}</span>
                <span>{step}</span>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* ===== Gallery ===== */}
      <section className={`section ${slug === 'real-estate' ? '' : 'section--tint'}`}>
        <div className="container">
          <SectionTitle label="GALLERY" title="Portfolio Showcase" accent="Showcase" />
        </div>
        <ExhibitionGallery items={imageData.gallery} />
      </section>

      {/* ===== Testimonials ===== */}
      <Testimonials label="CLIENT REVIEWS" title="Trusted by Professionals" />

      {/* ===== FAQ ===== */}
      <FAQ />

      {/* ===== CTA ===== */}
      <CtaBanner
        title={`Ready to Elevate Your ${service.title.split(' ')[0]} Photos?`}
        accent="Elevate"
        description="Let's transform your images into stunning visual experiences that drive results."
        secondaryLabel="Email Me"
      />
    </>
  );
}
