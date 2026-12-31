import { useState } from 'react';
import { SiteLink, type CorporatePageProps } from '../components/CorporateLayout';
import { allUpdates, featuredStory } from '../data/news';
import { rimHolding } from '../data/rim';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import heroImage from '../images/home-city-sunrise.jpg';
import energyImage from '../images/sae-sector-portfolio.svg';
import rimImage from '../images/rim-sector-portfolio.svg';
import broadStreetImage from '../images/broad-street-logo.png';
import blacksandImage from '../images/blacksand-mark-light.png';
import commonsImage from '../images/commons-sector-portfolio.svg';
import engineeringImage from '../images/ironwood-sector-portfolio.svg';
import propertyImage from '../images/harbor-sector-portfolio.svg';
import boardImage from '../images/people.jpg';
import portImage from '../images/port.jpg';
import tradingImage from '../images/trading.jpg';
import retailImage from '../images/rim-retail.jpg';

const sectors = [
  { number: '01', id: 'power', title: 'South Atlantic Energy', sector: 'Power', image: energyImage, description: 'Reliable power. Lasting progress.', detail: 'SAE generates and delivers electricity across West Africa from gas, hydro and solar power.' },
  { number: '02', id: 'engineering', title: 'Ironwood Engineering', sector: 'Infrastructure', image: engineeringImage, description: 'Connecting ambition to possibility.', detail: 'Ironwood builds roads, bridges, power lines and industrial facilities across the region.' },
  { number: '03', id: 'property', title: 'Harbor & Hedge', sector: 'Real estate & hotels', image: propertyImage, description: 'Hotels, homes and workspaces.', detail: 'Harbor & Hedge develops and operates hotels and resorts across Africa, along with homes and offices in major markets.' },
  { number: '04', id: rimHolding.id, title: 'RIM Holdings', sector: 'Shipping & retail', image: rimImage, description: rimHolding.headline, detail: 'RIM connects coastal shipping, warehouses, supermarkets and online retail across the region.' },
  { number: '05', id: 'blacksand', title: 'Blacksand', sector: 'Oil & gas', image: blacksandImage, description: 'Energy for growth and industry.', detail: 'Blacksand produces oil and gas, refines fuels and trades energy products in Nigeria and international markets.' },
  { number: '06', id: 'broad-street', title: 'Broad Street', sector: 'Financial services', image: broadStreetImage, description: 'Capital for the real economy.', detail: 'Broad Street Financial Group runs banking, investment, asset management and insurance businesses for households and companies.' },
  { number: '07', id: 'commons', title: 'Commons', sector: 'Technology', image: commonsImage, description: 'Backing the digital economy.', detail: 'Commons builds cloud platforms, software and data services used by organisations across Africa.' },
];
const stories = [
  { ...featuredStory, image: portImage },
  { ...allUpdates[0], image: tradingImage },
  { ...allUpdates[1], image: retailImage },
];

export default function Home({ onNavigate }: CorporatePageProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const company = sectors[activeIndex];
  const step = (delta: number) => setActiveIndex((i) => (i + delta + sectors.length) % sectors.length);

  return <div className="home-page">
    <section className="home-hero">
      <img className="hero-photograph" src={heroImage} alt="A city skyline and harbour in warm sunrise light, with mountains beyond" />
      <div className="hero-shade" />
      <div className="site-container hero-content">

        <h1>Building value.<br />Advancing <em>Africa.</em></h1>
        <div className="hero-bottom">
          <p>We invest in the essentials of progress.<br className="desktop-break" /> Energy, infrastructure, property, trade, finance and technology.</p>
          <SiteLink className="button button-white" page="portfolio" onNavigate={onNavigate}>Explore our portfolio <ArrowUpRight size={18} /></SiteLink>
        </div>
      </div>
    </section>
    <section id="introduction" className="intro-section site-container">
      <div className="intro-grid"><h2>Progress is built on<br /><em>strong foundations.</em></h2><div className="intro-copy"><p>From the power that lights a city to the infrastructure that connects it, we invest in what Africa needs to grow. We bring patient capital and operational expertise to businesses that make a lasting difference.</p><SiteLink className="text-link" page="about" onNavigate={onNavigate}>Get to know Danhassan & Co. <ArrowUpRight size={18} /></SiteLink></div></div>
    </section>
    <section className="sectors-section"><div className="site-container"><div className="section-heading"><div><h2>Our investments.<br /><em>Built for the long term.</em></h2></div><SiteLink className="text-link" page="portfolio" onNavigate={onNavigate}>The full portfolio <ArrowUpRight size={18} /></SiteLink></div>
      <div className="company-spotlight">
        <article className="company-overview-row" key={company.id}>
          <div className={`company-overview-image sector-art-${company.id}`}><img src={company.image} alt={company.title} /></div>
          <div className="company-overview-copy">
            {company.sector && <p className="company-overview-sector">{company.sector}</p>}
            <h3 className="company-overview-title">{company.title}</h3>
            <p>{company.detail}</p>
            <SiteLink className="text-link" page={`investment/${company.id}`} onNavigate={onNavigate}>Explore company <ArrowUpRight size={18} /></SiteLink>
          </div>
        </article>
        <div className="spotlight-controls">
          <div className="spotlight-nav">
            <button type="button" aria-label="Previous company" onClick={() => step(-1)}><ArrowLeft size={18} /></button>
            <span>{company.number} / {String(sectors.length).padStart(2, '0')}</span>
            <button type="button" aria-label="Next company" onClick={() => step(1)}><ArrowRight size={18} /></button>
          </div>
          <SiteLink className="text-link" page="portfolio" onNavigate={onNavigate}>View all investments <ArrowUpRight size={18} /></SiteLink>
        </div>
      </div>
    </div></section>
    <section className="leadership-feature site-container"><div className="leadership-photo"><img src={boardImage} alt="The people guiding Danhassan & Co." loading="lazy" /><span>Perspective. Experience. Conviction.</span></div><div className="leadership-copy"><h2>Lasting value starts<br />with <em>our people.</em></h2><p>Deep local understanding. A shared ambition for the continent. Meet the leaders bringing decades of experience to our next chapter.</p><SiteLink className="text-link" page="leadership" onNavigate={onNavigate}>Meet our leadership <ArrowUpRight size={18} /></SiteLink></div></section>
    <section className="news-section site-container"><div className="section-heading"><div><h2>The latest <em>perspectives.</em></h2></div><SiteLink className="text-link" page="newsroom" onNavigate={onNavigate}>Visit the newsroom <ArrowUpRight size={18} /></SiteLink></div><div className="news-grid">{stories.map(story => <SiteLink page={`newsroom/${story.id}`} onNavigate={onNavigate} key={story.id} className="news-card"><div className="news-image"><img src={story.image} alt="" loading="lazy" /></div><p className="news-category">{story.category} <span>· {story.date}</span></p><h3>{story.title}</h3><span className="news-read">View announcement <ArrowUpRight size={16} /></span></SiteLink>)}</div></section>
    <section className="investor-band"><div className="site-container"><div><h2>A clear vision.<br /><em>A disciplined approach.</em></h2></div><div><p>Explore the performance, reporting, and governance behind our long-term ambition.</p><SiteLink className="button button-white" page="investors" onNavigate={onNavigate}>Investor centre <ArrowUpRight size={18} /></SiteLink></div></div></section>
  </div>;
}
