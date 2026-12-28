import { useState, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { gsap, ScrollTrigger, useGSAP, EASE_PRIMARY, MOTION_QUERY, SCROLL_DEFAULTS } from '../utils/gsap';

const INITIAL_COUNT = 6;

export default function Certificates() {
  const { certifications } = portfolioData;
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);
  const prevShowAllRef = useRef(false);

  const displayed = showAll ? certifications : certifications.slice(0, INITIAL_COUNT);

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

        gsap.from('.cert-card', {
          y: 20,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.06,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.certs-grid',
            ...SCROLL_DEFAULTS,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  useGSAP(
    () => {
      if (showAll && !prevShowAllRef.current) {
        const mm = gsap.matchMedia();
        mm.add(MOTION_QUERY, () => {
          const newCards = Array.from(sectionRef.current?.querySelectorAll('.cert-card') || []).slice(
            INITIAL_COUNT
          );
          if (newCards.length > 0) {
            gsap.from(newCards, {
              y: 18,
              autoAlpha: 0,
              duration: 0.5,
              stagger: 0.05,
              ease: EASE_PRIMARY,
              clearProps: 'transform,opacity,visibility',
            });
          }
        });
      }
      prevShowAllRef.current = showAll;
      ScrollTrigger.refresh();
    },
    { scope: sectionRef, dependencies: [showAll] }
  );

  return (
    <section ref={sectionRef} id="certificates" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Certifications</h2>
          <span className="section-subtitle">{certifications.length} credentials</span>
        </div>

        <div className="certs-grid">
          {displayed.map((cert) => (
            <article key={`${cert.issuer}-${cert.title}`} className="cert-card">
              <div className="cert-top">
                <span className="cert-issuer">{cert.issuer}</span>
                <span className="cert-date">{cert.date}</span>
              </div>

              <h3 className="cert-title">{cert.title}</h3>

              {cert.credentialId && (
                <code className="cert-id" title={`Credential ID: ${cert.credentialId}`}>
                  ID {cert.credentialId}
                </code>
              )}

              {cert.skills && cert.skills.length > 0 && (
                <div className="tag-list">
                  {cert.skills.map((skill) => (
                    <span key={skill} className="tag">{skill}</span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>

        {certifications.length > INITIAL_COUNT && (
          <div className="certs-footer">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowAll((prev) => !prev)}
            >
              {showAll
                ? 'Show fewer'
                : `Show all ${certifications.length} certifications`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
