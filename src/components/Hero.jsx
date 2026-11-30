import { useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { IconArrowUpRight, IconGithub, IconLinkedin, IconYoutube } from './Icons';

export default function Hero() {
  const { profile, socials } = portfolioData;
  const [imageError, setImageError] = useState(false);

  return (
    <section id="hero" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-role enter-1">{profile.role}</p>

            <h1 className="hero-title enter-2">{profile.headline}</h1>

            <p className="hero-bio enter-3">{profile.bio}</p>

            <div className="hero-actions enter-4">
              <a href="#work" className="btn btn-primary">
                <span>View work</span>
                <IconArrowUpRight />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Get in touch</span>
              </a>
            </div>

            <div className="hero-meta-row enter-4">
              <a
                href={socials.github}
                className="hero-meta-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconGithub />
                <span>GitHub</span>
              </a>
              <a
                href={socials.linkedin}
                className="hero-meta-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconLinkedin />
                <span>LinkedIn</span>
              </a>
              <a
                href={socials.youtube}
                className="hero-meta-link"
                target="_blank"
                rel="noopener noreferrer"
              >
                <IconYoutube />
                <span>YouTube</span>
              </a>
            </div>
          </div>

          <aside className="hero-aside enter-3" aria-label="Portrait and highlights">
            <div className="portrait-frame">
              {profile.avatar && !imageError ? (
                <img
                  src={profile.avatar}
                  alt={profile.name}
                  className="portrait-img"
                  fetchPriority="high"
                  loading="eager"
                  width={320}
                  height={400}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="portrait-fallback">BD</div>
              )}
            </div>

            <div className="hero-stats">
              {profile.stats.map((stat) => (
                <div key={stat.label} className="hero-stat">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
