import { useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { gsap, useGSAP, EASE_PRIMARY, MOTION_QUERY, SCROLL_DEFAULTS } from '../utils/gsap';

export default function Experience() {
  const { experiences, education } = portfolioData;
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

        gsap.from('.column-group', {
          y: 22,
          autoAlpha: 0,
          duration: 0.65,
          stagger: 0.14,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.exp-edu-grid',
            ...SCROLL_DEFAULTS,
          },
        });

        gsap.from('.role-item', {
          y: 12,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.1,
          delay: 0.12,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.exp-edu-grid',
            ...SCROLL_DEFAULTS,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Experience &amp; education</h2>
        </div>

        <div className="exp-edu-grid">
          <div className="column-group">
            <h3 className="column-heading">Experience</h3>

            {experiences.map((exp) => (
              <article key={exp.company} className="ledger-card">
                <div className="org-header">
                  <h4 className="org-name">{exp.company}</h4>
                  <p className="org-meta">
                    {exp.location} &middot; {exp.type} &middot; {exp.duration}
                  </p>
                </div>

                <div className="roles-list">
                  {exp.roles.map((role) => (
                    <div key={role.title} className="role-item">
                      <div className="role-top">
                        <h5 className="role-title">{role.title}</h5>
                        <span className="role-period">
                          {role.period} &middot; {role.duration}
                        </span>
                      </div>
                      <div className="tag-list">
                        {role.skills.map((skill) => (
                          <span key={skill} className="tag">{skill}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="column-group">
            <h3 className="column-heading">Education</h3>

            {education.map((edu) => (
              <article key={edu.institution} className="ledger-card">
                <h4 className="org-name">{edu.institution}</h4>
                <p className="edu-degree">{edu.degree}</p>
                <p className="edu-period">{edu.period}</p>

                {edu.skills && edu.skills.length > 0 && (
                  <div className="edu-skills">
                    <span className="edu-skills-label">Coursework &amp; tools</span>
                    <div className="tag-list">
                      {edu.skills.map((skill) => (
                        <span key={skill} className="tag">{skill}</span>
                      ))}
                    </div>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
