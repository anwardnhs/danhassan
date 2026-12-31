import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { NextChapter, SiteLink, type CorporatePageProps } from '../components/CorporateLayout';
import { allStories, getStoryById } from '../data/news';
import './newsroom.css';

export default function NewsArticle({ onNavigate, section }: CorporatePageProps) {
  const story = section ? getStoryById(section) : undefined;
  const moreStories = allStories.filter(item => item.id !== story?.id).slice(0, 3);

  if (!story) {
    return <div className="redesign newsroom-redesign">
      <section className="news-article site-container">
        <SiteLink page="newsroom" onNavigate={onNavigate} className="news-article-back"><ArrowLeft size={18} aria-hidden="true" /> Back to the newsroom</SiteLink>
        <div className="news-article-inner">
          <p className="news-article-meta"><span>Newsroom</span></p>
          <h1>Announcement not found</h1>
          <p className="news-article-standfirst">The announcement you are looking for may have moved, or the link may be out of date. The latest news from across the group is in the newsroom.</p>
          <div className="news-article-actions">
            <SiteLink page="newsroom" onNavigate={onNavigate} className="action-link">Visit the newsroom <ArrowUpRight size={20} aria-hidden="true" /></SiteLink>
          </div>
        </div>
        <MoreStories stories={moreStories} onNavigate={onNavigate} />
      </section>
    </div>;
  }

  return <div className="redesign newsroom-redesign">
    <article className="news-article site-container">
      <SiteLink page="newsroom" onNavigate={onNavigate} className="news-article-back"><ArrowLeft size={18} aria-hidden="true" /> Back to the newsroom</SiteLink>
      <div className="news-article-inner">
        <p className="news-article-meta"><span>{story.category}</span><span>{story.date}</span>{story.readTime && <span>{story.readTime}</span>}</p>
        <h1>{story.title}</h1>
        <p className="news-article-standfirst">{story.summary}</p>
        <div className="news-article-body">
          {story.body.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </div>
        <div className="news-article-actions">
          {story.href && story.linkLabel && <a className="action-link" href={story.href}>{story.linkLabel} <ArrowUpRight size={20} aria-hidden="true" /></a>}
          <a className="action-link" href={`mailto:media@danhassan.co?subject=${encodeURIComponent(story.title)}`}>Media enquiries <ArrowUpRight size={20} aria-hidden="true" /></a>
        </div>
      </div>
      <MoreStories stories={moreStories} onNavigate={onNavigate} />
    </article>
    <NextChapter title="Looking for the numbers?" copy="Find financial results, investor presentations, and governance documents in our investor centre." page="investors" label="Visit investor relations" onNavigate={onNavigate} />
  </div>;
}

function MoreStories({ stories, onNavigate }: CorporatePageProps & { stories: typeof allStories }) {
  return <section className="news-article-more" aria-label="More from the newsroom">
    <h2>More from the newsroom</h2>
    <ul className="news-article-more-list">
      {stories.map(item => <li key={item.id}>
        <SiteLink page={`newsroom/${item.id}`} onNavigate={onNavigate}>
          <span><small>{item.category} · {item.date}</small><strong>{item.title}</strong></span>
          <ArrowUpRight size={20} aria-hidden="true" />
        </SiteLink>
      </li>)}
    </ul>
  </section>;
}
