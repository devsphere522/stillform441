/* ===================================================
 * CONTACT PAGE — Contact form
 * Update email, phone, WhatsApp in data/constants.ts
 * =================================================== */

import { useState } from 'react';
import { FaEnvelope, FaWhatsapp, FaMapMarkerAlt, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { Reveal, SectionTitle } from '../components/UI';
import { PERSONAL, SOCIALS } from '../data/constants';

const EMPTY = { name: '', email: '', service: '', message: '' };

export default function Contact() {
  const [formData, setFormData] = useState(EMPTY);
  // Tracks the submission so the button and error message can reflect it
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission: send the data to the backend API
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL ?? ''}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (!response.ok) throw new Error(`Request failed with status ${response.status}`);
      setStatus('sent');
      setFormData(EMPTY);                             // Reset form
      setTimeout(() => setStatus('idle'), 5000);      // Auto-hide after 5 seconds
    } catch (error) {
      console.error(error);
      setStatus('error'); // Keep what the visitor typed so they can retry
    }
  };

  return (
    <section className="section contact-page">
      <div className="container">
        <SectionTitle
          label="CONTACT"
          title="Let's Work Together"
          accent="Together"
          description="Have a project in mind? I'd love to hear about it. Let's create something extraordinary."
        />

        <div className="contact">
          {/* Form */}
          <Reveal className="contact__form">
            <form className="form" onSubmit={handleSubmit}>
              <div className="form__row">
                <div className="field">
                  <label className="field__label mono" htmlFor="name">Your Name</label>
                  <input className="field__input" type="text" id="name" name="name" autoComplete="name"
                    value={formData.name} onChange={handleChange} placeholder="John Doe" required aria-required="true" />
                </div>
                <div className="field">
                  <label className="field__label mono" htmlFor="email">Email Address</label>
                  <input className="field__input" type="email" id="email" name="email" autoComplete="email"
                    value={formData.email} onChange={handleChange} placeholder="john@example.com" required aria-required="true" />
                </div>
              </div>

              <div className="field">
                <label className="field__label mono" htmlFor="service">Service Needed</label>
                <select className="field__input" id="service" name="service" value={formData.service}
                  onChange={handleChange} required aria-required="true">
                  <option value="">Select a service</option>
                  <option value="real-estate">Real Estate Photo Editing</option>
                  <option value="airbnb">Airbnb Photo Editing</option>
                  <option value="wildlife">Wildlife Photo Editing</option>
                  <option value="flyer">Flyer Design</option>
                  <option value="video">Video Editing</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="field">
                <label className="field__label mono" htmlFor="message">Your Message</label>
                <textarea className="field__input" id="message" name="message" rows={6}
                  value={formData.message} onChange={handleChange} placeholder="Tell me about your project..."
                  required aria-required="true" />
              </div>

              <button type="submit" className="btn btn--ink form__submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : status === 'sent' ? '✓ Message Sent!' : 'Send Message'}
              </button>
              <div aria-live="polite">
                {status === 'error' && (
                  <p role="alert" className="form__error">
                    Your message could not be sent. Please try again or email {PERSONAL.email}.
                  </p>
                )}
              </div>
            </form>
          </Reveal>

          {/* Contact Info */}
          <Reveal className="contact__info" delay={0.1}>
            <dl className="contact__list">
              <div className="contact__row">
                <dt className="contact__label mono"><FaEnvelope aria-hidden="true" /> Email</dt>
                <dd><a href={`mailto:${PERSONAL.email}`} className="contact__value">{PERSONAL.email}</a></dd>
              </div>
              <div className="contact__row">
                <dt className="contact__label mono"><FaWhatsapp aria-hidden="true" /> WhatsApp</dt>
                <dd>
                  <a href={PERSONAL.whatsapp} target="_blank" rel="noopener noreferrer" className="contact__value">
                    Message on WhatsApp
                  </a>
                </dd>
              </div>
              <div className="contact__row">
                <dt className="contact__label mono"><FaMapMarkerAlt aria-hidden="true" /> Location</dt>
                <dd className="contact__value">{PERSONAL.location}</dd>
              </div>
              <div className="contact__row">
                <dt className="contact__label mono">Follow Me</dt>
                <dd className="contact__socials">
                  <a href={SOCIALS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><FaInstagram /></a>
                  <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FaFacebookF /></a>
                </dd>
              </div>
            </dl>

            {/* Availability Notice */}
            <div className="availability">
              <span className="status">Currently Available</span>
              <p>I'm accepting new projects. Typical response time is within 2-4 hours during business hours.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
