import { portfolioData } from '../data/portfolioData';
import { IconArrowUp } from './Icons';

export default function Footer() {
  const { profile, socials } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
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
