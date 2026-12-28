import { useState, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { gsap, useGSAP, EASE_PRIMARY, EASE_SOFT, MOTION_QUERY, parseStatValue } from '../utils/gsap';
import { IconArrowUpRight, IconGithub, IconLinkedin, IconYoutube } from './Icons';

export default function Hero() {
  const { profile, socials } = portfolioData;
  const [imageError, setImageError] = useState(false);
  const heroRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERY, () => {
        const tl = gsap.timeline({ defaults: { ease: EASE_PRIMARY } });

        tl.from('.hero-role', {
          y: 14,
          autoAlpha: 0,
          duration: 0.55,
          clearProps: 'transform,opacity,visibility',
        })
          .from(
            '.hero-title',
            {
              y: 22,
              autoAlpha: 0,
              duration: 0.72,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.38'
          )
          .from(
            '.hero-bio',
            {
              y: 16,
              autoAlpha: 0,
              duration: 0.6,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.45'
          )
          .from(
            '.hero-actions .btn',
            {
              y: 14,
              autoAlpha: 0,
              duration: 0.5,
              stagger: 0.08,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.4'
          )
          .from(
            '.hero-meta-row',
            {
              y: 10,
              autoAlpha: 0,
              duration: 0.5,
              clearProps: 'transform,opacity,visibility',
            },
            '-=0.32'
          )
          .from(
            '.portrait-frame',
            {
              y: 20,
              autoAlpha: 0,
              scale: 0.985,
              duration: 0.8,
              clearProps: 'transform,opacity,visibility',
            },
            0.12
          )
          .from(
            '.portrait-img',
            {
              scale: 1.07,
              duration: 1.05,
              ease: EASE_SOFT,
              clearProps: 'transform',
            },
            0.12
          )
          .from(
            '.hero-stat',
            {
              y: 14,
              autoAlpha: 0,
              duration: 0.55,
              stagger: 0.09,
              clearProps: 'transform,opacity,visibility',
            },
            0.38
          );

        // Smooth count-up for numeric hero stats
        const statNodes = gsap.utils.toArray('.hero-stat-value');
        statNodes.forEach((node) => {
          const finalText = node.dataset.value || node.textContent;
          const parsed = parseStatValue(finalText);
          if (!parsed) return;

          const counter = { val: 0 };
          gsap.to(counter, {
            val: parsed.target,
            duration: 1.15,
            delay: 0.42,
            ease: EASE_SOFT,
            onUpdate: () => {
              const formatted = parsed.useCommas
                ? Math.round(counter.val).toLocaleString('en-US')
                : counter.val.toFixed(parsed.decimals);
              node.textContent = `${parsed.prefix}${formatted}${parsed.suffix}`;
            },
            onComplete: () => {
              node.textContent = finalText;
            },
          });
        });

        // Subtle scroll-linked parallax on the portrait
        const portrait = heroRef.current?.querySelector('.portrait-img');
        if (portrait) {
          gsap.to(portrait, {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <section ref={heroRef} id="hero" className="hero">
      <div className="container">
        <div className="hero-grid">
          <div className="hero-content">
            <p className="hero-role">{profile.role}</p>

            <h1 className="hero-title">{profile.headline}</h1>

            <p className="hero-bio">{profile.bio}</p>

            <div className="hero-actions">
              <a href="#work" className="btn btn-primary">
                <span>View work</span>
                <IconArrowUpRight />
              </a>
              <a href="#contact" className="btn btn-secondary">
                <span>Get in touch</span>
              </a>
            </div>

            <div className="hero-meta-row">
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

          <aside className="hero-aside" aria-label="Portrait and highlights">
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
                  <span className="hero-stat-value" data-value={stat.value}>{stat.value}</span>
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
