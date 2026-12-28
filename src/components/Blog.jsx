import { useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { gsap, useGSAP, EASE_PRIMARY, MOTION_QUERY, SCROLL_DEFAULTS } from '../utils/gsap';
import { IconArrowUpRight } from './Icons';

export default function Blog() {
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

        gsap.from('.article-row', {
          y: 16,
          autoAlpha: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.articles-list',
            ...SCROLL_DEFAULTS,
          },
        });

        gsap.from('.section-action', {
          y: 12,
          autoAlpha: 0,
          duration: 0.5,
          delay: 0.16,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: '.articles-list',
            ...SCROLL_DEFAULTS,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="videos" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">YouTube</h2>
          <span className="section-subtitle">@bhanuka_dilsha</span>
        </div>

        <div className="articles-list">
          {portfolioData.videos.map((video) => (
            <a
              key={video.link}
              href={video.link}
              className="article-row"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <h3 className="article-title">{video.title}</h3>
                <p className="article-meta">
                  {video.duration} &middot; {video.language}
                </p>
              </div>
              <span className="tag">{video.tag}</span>
              <span className="article-arrow">
                <IconArrowUpRight />
              </span>
            </a>
          ))}
        </div>

        <div className="section-action">
          <a
            href={portfolioData.socials.youtube}
            className="btn btn-secondary btn-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>All videos on YouTube</span>
            <IconArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
