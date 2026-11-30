import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

export default function Certificates() {
  const { certifications } = portfolioData;
  const [showAll, setShowAll] = useState(false);

  const displayed = showAll ? certifications : certifications.slice(0, 6);

  return (
    <section id="certificates" className="section">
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

        {certifications.length > 6 && (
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
