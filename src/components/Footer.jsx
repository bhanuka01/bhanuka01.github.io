import { useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { gsap, useGSAP, EASE_PRIMARY, MOTION_QUERY } from '../utils/gsap';
import { IconArrowUp } from './Icons';

export default function Footer() {
  const { profile, socials } = portfolioData;
  const currentYear = new Date().getFullYear();
  const footerRef = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MOTION_QUERY, () => {
        gsap.from('.footer-inner', {
          y: 12,
          autoAlpha: 0,
          duration: 0.55,
          ease: EASE_PRIMARY,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 96%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: footerRef }
  );

  return (
    <footer ref={footerRef} className="site-footer">
      <div className="container footer-inner">
        <p className="footer-left">
          &copy; {currentYear} {profile.name} &middot; Matara, Sri Lanka
        </p>

        <div className="footer-links">
          <a href={socials.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={socials.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a href="#hero">
            <span>Top</span>
            <IconArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
