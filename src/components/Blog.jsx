import { portfolioData } from '../data/portfolioData';
import { IconArrowUpRight } from './Icons';

export default function Blog() {
  return (
    <section id="videos" className="section">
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
