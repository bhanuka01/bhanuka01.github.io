import { portfolioData } from '../data/portfolioData';
import { IconArrowUpRight } from './Icons';

export default function Blog() {
  return (
    <section id="blog" className="section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Writing</h2>
          <span className="section-subtitle">Medium</span>
        </div>

        <div className="articles-list">
          {portfolioData.articles.map((article) => (
            <a
              key={article.title}
              href={article.link}
              className="article-row"
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <h3 className="article-title">{article.title}</h3>
                <p className="article-meta">
                  {article.date} &middot; {article.readTime}
                </p>
              </div>
              <span className="tag">{article.tag}</span>
              <span className="article-arrow">
                <IconArrowUpRight />
              </span>
            </a>
          ))}
        </div>

        <div className="section-action">
          <a
            href={portfolioData.socials.medium}
            className="btn btn-secondary btn-sm"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>All articles on Medium</span>
            <IconArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
