import { portfolioData } from '../data/portfolioData';
import { IconArrowUpRight, IconGithub, IconPlay } from './Icons';

function ActionLink({ action, projectTitle }) {
  const isSite = action.type === 'site';

  return (
    <a
      href={action.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`project-link ${isSite ? 'project-link-primary' : ''}`}
      aria-label={`${projectTitle} — ${action.label}`}
    >
      {action.type === 'github' && <IconGithub />}
      {action.type === 'playstore' && <IconPlay />}
      <span>{action.label}</span>
      {isSite && <IconArrowUpRight />}
    </a>
  );
}

function EquityForecastPreview({ series }) {
  return (
    <div className="equity-preview" aria-label="Sample S&P SL20 forecast preview">
      <div className="equity-preview-header">
        <span className="equity-preview-title">S&amp;P SL20 30-day signal view</span>
        <span className="equity-preview-meta">Walk-forward CV</span>
      </div>

      <div className="equity-chart-wrap">
        <svg className="equity-chart-svg" viewBox="0 0 360 120" preserveAspectRatio="none" aria-hidden="true">
          {/* Muted horizontal ledger grid */}
          <line x1="0" y1="20" x2="360" y2="20" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="0" y1="60" x2="360" y2="60" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />
          <line x1="0" y1="100" x2="360" y2="100" stroke="currentColor" strokeOpacity="0.08" strokeWidth="1" />

          {/* Secondary benchmark line (neutral) */}
          <path
            d="M 8 76 C 58 80, 96 68, 148 72 C 200 76, 252 60, 304 62 C 328 63, 344 56, 352 54"
            fill="none"
            stroke="var(--text-muted)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />

          {/* Primary forecast line (single accent) */}
          <path
            d="M 8 88 C 56 76, 98 82, 148 64 C 198 48, 250 54, 304 34 C 328 26, 342 22, 352 18"
            fill="none"
            stroke="var(--accent-ink)"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Current horizon marker */}
          <circle cx="352" cy="18" r="3.5" fill="var(--accent-ink)" />
        </svg>
      </div>

      <div className="equity-table">
        {series.map((row) => {
          const isPos = row.returnPct.startsWith('+');
          return (
            <div key={row.ticker} className="equity-row">
              <span className="equity-ticker">{row.ticker}</span>
              <span className="equity-risk">{row.risk} volatility</span>
              <span className={`equity-return ${isPos ? 'pos' : 'neg'}`}>{row.returnPct}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Work() {
  const [featured, ...secondary] = portfolioData.projects;

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Selected work</h2>
          <span className="section-subtitle">{portfolioData.projects.length} projects</span>
        </div>

        <div className="work-layout">
          {featured && (
            <article className="project-card project-card-featured">
              <div className="project-body">
                <div className="project-meta-row">
                  <span className="project-category">{featured.category}</span>
                  <span className="project-metric">{featured.metric}</span>
                </div>

                <h3 className="project-title">{featured.title}</h3>
                <p className="project-desc">{featured.desc}</p>

                <div className="tag-list">
                  {featured.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>

                <div className="project-footer">
                  <div className="project-actions">
                    {featured.actions.map((action) => (
                      <ActionLink key={action.label} action={action} projectTitle={featured.title} />
                    ))}
                  </div>
                </div>
              </div>

              {featured.previewSeries && (
                <EquityForecastPreview series={featured.previewSeries} />
              )}
            </article>
          )}

          <div className="work-secondary-grid">
            {secondary.map((project) => (
              <article key={project.id} className="project-card">
                <div className="project-body">
                  <div className="project-meta-row">
                    <span className="project-category">{project.category}</span>
                    <span className="project-metric">{project.metric}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.desc}</p>

                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>

                  <div className="project-footer">
                    <div className="project-actions">
                      {project.actions.map((action) => (
                        <ActionLink key={action.label} action={action} projectTitle={project.title} />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
