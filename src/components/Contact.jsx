import { useState, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { trackEvent } from '../utils/analytics';
import { gsap, useGSAP, EASE_PRIMARY, MOTION_QUERY, SCROLL_DEFAULTS } from '../utils/gsap';
import { IconMail, IconLinkedin, IconGithub, IconArrowUpRight, IconLoader, IconCheck } from './Icons';

const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '99146756-1026-48ad-97a7-900691ffc536';

export default function Contact() {
  const { contact } = portfolioData;
  const [status, setStatus] = useState('idle');
  const [resultMessage, setResultMessage] = useState('');
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERY, () => {
        gsap.from('.section-header', {
          y: 16,
          autoAlpha: 0,
          duration: 0.6,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.section-header',
            ...SCROLL_DEFAULTS,
          },
        });

        gsap.from('.contact-headline, .contact-desc, .contact-row', {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.contact-grid',
            ...SCROLL_DEFAULTS,
          },
        });

        gsap.from('.contact-form', {
          y: 22,
          autoAlpha: 0,
          duration: 0.65,
          delay: 0.1,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.contact-grid',
            ...SCROLL_DEFAULTS,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setResultMessage('Sending…');

    const form = e.target;
    const formData = new FormData(form);
    formData.append('access_key', ACCESS_KEY);
    formData.append('from_name', 'Bhanuka Dilshan Portfolio');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus('success');
        setResultMessage('Message sent');
        trackEvent('generate_lead', {
          event_category: 'Contact',
          form_name: 'contact_form',
          method: 'web3forms',
        });
        form.reset();
        setTimeout(() => {
          setStatus('idle');
          setResultMessage('');
        }, 6000);
      } else {
        setStatus('error');
        setResultMessage(data.message || 'Unable to send. Email hello@bhanukadilshan.me directly.');
        trackEvent('form_error', {
          event_category: 'Contact',
          form_name: 'contact_form',
          error_message: data.message || 'Submission error',
        });
        setTimeout(() => {
          setStatus('idle');
          setResultMessage('');
        }, 5000);
      }
    } catch {
      setStatus('error');
      setResultMessage('Network error. Email hello@bhanukadilshan.me directly.');
      trackEvent('form_error', {
        event_category: 'Contact',
        form_name: 'contact_form',
        error_message: 'Network error',
      });
      setTimeout(() => {
        setStatus('idle');
        setResultMessage('');
      }, 5000);
    }
  };

  const isSending = status === 'sending';
  const isSuccess = status === 'success';
  const isError = status === 'error';

  return (
    <section ref={sectionRef} id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Contact</h2>
        </div>

        <div className="contact-grid">
          <div>
            <h3 className="contact-headline">{contact.headline}</h3>
            <p className="contact-desc">{contact.desc}</p>

            <div className="contact-list">
              <a href={`mailto:${contact.email}`} className="contact-row">
                <span className="contact-row-icon"><IconMail /></span>
                <span className="contact-row-body">
                  <span className="contact-primary">{contact.email}</span>
                  <span className="contact-secondary">Direct email</span>
                </span>
                <span className="contact-arrow"><IconArrowUpRight /></span>
              </a>

              <a href={contact.linkedin} className="contact-row" target="_blank" rel="noopener noreferrer">
                <span className="contact-row-icon"><IconLinkedin /></span>
                <span className="contact-row-body">
                  <span className="contact-primary">LinkedIn</span>
                  <span className="contact-secondary">linkedin.com/in/bhanuka2001</span>
                </span>
                <span className="contact-arrow"><IconArrowUpRight /></span>
              </a>

              <a href={contact.github} className="contact-row" target="_blank" rel="noopener noreferrer">
                <span className="contact-row-icon"><IconGithub /></span>
                <span className="contact-row-body">
                  <span className="contact-primary">GitHub</span>
                  <span className="contact-secondary">github.com/bhanuka01</span>
                </span>
                <span className="contact-arrow"><IconArrowUpRight /></span>
              </a>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="checkbox"
              name="botcheck"
              style={{ display: 'none' }}
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  required
                  maxLength={100}
                  disabled={isSending || isSuccess}
                  autoComplete="name"
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  maxLength={120}
                  disabled={isSending || isSuccess}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                id="subject"
                type="text"
                name="subject"
                placeholder="Project or collaboration"
                maxLength={150}
                disabled={isSending || isSuccess}
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Share a few details about what you have in mind"
                required
                maxLength={3000}
                disabled={isSending || isSuccess}
              ></textarea>
            </div>

            {isError && (
              <p className="form-status error" role="alert">
                {resultMessage}
              </p>
            )}

            {isSuccess && (
              <p className="form-status success" role="status">
                {resultMessage}
              </p>
            )}

            <button
              type="submit"
              className={`btn btn-primary submit-btn ${isSuccess ? 'success' : ''}`}
              disabled={isSending || isSuccess}
            >
              {isSending ? (
                <>
                  <IconLoader />
                  <span>Sending…</span>
                </>
              ) : isSuccess ? (
                <>
                  <IconCheck />
                  <span>Message sent</span>
                </>
              ) : (
                <>
                  <span>Send message</span>
                  <IconArrowUpRight />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
