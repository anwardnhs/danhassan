import { useEffect, useState } from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { NextChapter, SiteLink, type CorporatePageProps } from '../components/CorporateLayout';
import { featuredStory, allUpdates, categories, getStoryById } from '../data/news';
import portImage from '../images/port.jpg';
import './newsroom.css';

export default function Newsroom({ onNavigate, section }: CorporatePageProps) {
  const [category, setCategory] = useState('All');
  const updates = category === 'All' ? allUpdates : allUpdates.filter(story => story.category === category);

  // Legacy links pointed at /newsroom#<story-id>; send them to the article page.
  useEffect(() => {
    if (!section) return;
    const legacyId = section === 'featured-announcement' ? featuredStory.id : section;
    if (getStoryById(legacyId)) onNavigate(`newsroom/${legacyId}`);
  }, [section, onNavigate]);

  return <div className="redesign newsroom-redesign">
    <section className="newsroom-opening site-container"><h1>News from<br /><em>across the group.</em></h1><p>Announcements, results and project updates from across the group, with the costs, delays and assumptions left in where they belong.</p></section>
    <section className="featured-release site-container"><SiteLink page={`newsroom/${featuredStory.id}`} onNavigate={onNavigate} className="featured-release-image" aria-label={`Read announcement: ${featuredStory.title}`}><img src={portImage} alt="Port infrastructure and logistics operations" /><span><ArrowUpRight size={28} aria-hidden="true" /></span></SiteLink><div className="featured-release-copy"><p className="release-meta">{featuredStory.category} <span>{featuredStory.date}</span></p><h2>{featuredStory.title}</h2><p>{featuredStory.summary}</p><SiteLink page={`newsroom/${featuredStory.id}`} onNavigate={onNavigate} className="action-link">Read announcement <ArrowUpRight size={20} aria-hidden="true" /></SiteLink></div></section>
    <section id="latest-updates" className="updates-section"><div className="site-container"><div className="updates-heading"><h2>Latest updates</h2><span role="status">{updates.length} {updates.length === 1 ? 'announcement' : 'announcements'}</span></div><div className="news-filters" role="group" aria-label="Filter news by category">{categories.map(item => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item === 'All' ? 'All updates' : item}</button>)}</div><div className="updates-list">{updates.map(story => <article className="update-row" key={story.id}><div className="update-date"><span>{story.date}</span><span>{story.category}</span></div><div><h3><SiteLink page={`newsroom/${story.id}`} onNavigate={onNavigate}>{story.title}</SiteLink></h3><p>{story.summary}</p></div><SiteLink page={`newsroom/${story.id}`} onNavigate={onNavigate} className="update-open" aria-label={`Read announcement: ${story.title}`}><ArrowUpRight size={25} aria-hidden="true" /></SiteLink></article>)}</div></div></section>
    <section id="media-contacts" className="media-desk site-container"><div><h2>Ask us<br /><em>the awkward question.</em></h2><p>For press enquiries and official statements, contact corporate communications. If a figure in a release needs its workings shown, ask, that is what the desk is for.</p></div><div className="media-desk-links"><a href="mailto:media@danhassan.co"><Mail size={22} aria-hidden="true" /><span>media@danhassan.co</span><ArrowUpRight size={20} aria-hidden="true" /></a><a href="tel:+23494614200"><Phone size={22} aria-hidden="true" /><span>+234 9 461 4200</span><ArrowUpRight size={20} aria-hidden="true" /></a><a href="mailto:media@danhassan.co?subject=News%20updates%20request" className="action-link">Request news updates <ArrowUpRight size={20} aria-hidden="true" /></a></div></section>
    <NextChapter title="Looking for the numbers?" copy="Find financial results, investor presentations, and governance documents in our investor centre." page="investors" label="Visit investor relations" onNavigate={onNavigate} />
  </div>;
}
