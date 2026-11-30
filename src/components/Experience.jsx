import { portfolioData } from '../data/portfolioData';

export default function Experience() {
  const { experiences, education } = portfolioData;

  return (
    <section id="experience" className="section">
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
