import { SiteLink, type CorporatePageProps } from '../components/CorporateLayout';
import { allUpdates, featuredStory } from '../data/news';
import { rimHolding } from '../data/rim';
import { ArrowUpRight } from 'lucide-react';
import heroImage from '../images/home-city-sunrise.jpg';
import energyImage from '../images/sae-sector-portfolio.svg';
import rimImage from '../images/rim-sector-portfolio.svg';
import blacksandImage from '../images/blacksand-brand-clean-portfolio.svg';
import lombardImage from '../images/lombard-sector-portfolio.svg';
import commonsImage from '../images/commons-sector-portfolio.svg';
import engineeringImage from '../images/ironwood-sector-portfolio.svg';
import propertyImage from '../images/harbor-sector-portfolio.svg';
import boardImage from '../images/people.jpg';
import portImage from '../images/port.jpg';
import tradingImage from '../images/trading.jpg';
import retailImage from '../images/rim-retail.jpg';

const sectors = [
  { id: 'power', title: 'South Atlantic Energy Plc', sector: 'Power', image: energyImage, description: 'Reliable power. Lasting progress.', detail: 'South Atlantic Energy develops and operates generation, transmission and distribution infrastructure, including hydroelectric, thermal and renewable power facilities across West Africa.' },
  { id: 'engineering', title: 'Ironwood Engineering Limited', sector: 'Infrastructure & engineering', image: engineeringImage, description: 'Connecting ambition to possibility.', detail: 'From high-voltage transmission to roads, bridges and industrial facilities, Ironwood delivers engineering and construction for reliable infrastructure and regional connectivity.' },
  { id: 'property', title: 'Harbor & Hedge Properties', sector: 'Real estate & property', image: propertyImage, description: 'Hotels, homes and workspaces.', detail: 'Harbor & Hedge develops and manages hotels, residences, commercial property and logistics facilities, creating destinations for guests, residents and businesses.' },
  { id: rimHolding.id, title: rimHolding.sector, image: rimImage, description: rimHolding.headline, detail: 'Shipping, port services, and inland freight connecting producers and businesses to the markets they serve.' },
  { id: 'blacksand', title: 'Oil & gas', image: blacksandImage, description: 'Energy for markets near and far.', detail: 'Blacksand produces oil and gas, refines fuels and trades energy products in Nigeria and international markets.' },
  { id: 'lombard', title: 'Financial services', image: lombardImage, description: 'Capital for the real economy.', detail: 'Our investments in banking, capital markets, asset management and insurance help connect African enterprise with long-term capital.' },
  { id: 'commons', title: 'Technology & digital services', image: commonsImage, description: 'Backing the digital economy.', detail: 'Commons supports institutions with cloud infrastructure, enterprise software and data services across African markets.' },
];
const stories = [
  { ...featuredStory, id: 'featured-announcement', image: portImage },
  { ...allUpdates[0], image: tradingImage },
  { ...allUpdates[1], image: retailImage },
];

export default function Home({ onNavigate }: CorporatePageProps) {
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
      <div className="company-overview-list">
        {sectors.slice(0, 3).map((company, index) => <article className={`company-overview-row${index % 2 ? ' is-reversed' : ''}`} key={company.id}>
          <div className={`company-overview-image sector-art-${company.id}`}><img src={company.image} alt="" loading="lazy" /></div>
          <div className="company-overview-copy">
            <p className="company-overview-label">Danhassan company · 0{index + 1} <span>{company.sector}</span></p>
            <h3>{company.title}</h3>
            <p>{company.detail}</p>
            <SiteLink className="text-link" page={`portfolio#${company.id}`} onNavigate={onNavigate}>Explore company <ArrowUpRight size={18} /></SiteLink>
          </div>
        </article>)}
      </div>
      <div className="company-overview-more"><SiteLink className="text-link" page="portfolio" onNavigate={onNavigate}>View the full portfolio <ArrowUpRight size={18} /></SiteLink></div>
    </div></section>
    <section className="leadership-feature site-container"><div className="leadership-photo"><img src={boardImage} alt="The people guiding Danhassan & Co." loading="lazy" /><span>Perspective. Experience. Conviction.</span></div><div className="leadership-copy"><h2>Lasting value starts<br />with <em>our people.</em></h2><p>Deep local understanding. A shared ambition for the continent. Meet the leaders bringing decades of experience to our next chapter.</p><SiteLink className="text-link" page="leadership" onNavigate={onNavigate}>Meet our leadership <ArrowUpRight size={18} /></SiteLink></div></section>
    <section className="news-section site-container"><div className="section-heading"><div><h2>The latest <em>perspectives.</em></h2></div><SiteLink className="text-link" page="newsroom" onNavigate={onNavigate}>Visit the newsroom <ArrowUpRight size={18} /></SiteLink></div><div className="news-grid">{stories.map(story => <SiteLink page={`newsroom#${story.id}`} onNavigate={onNavigate} key={story.id} className="news-card"><div className="news-image"><img src={story.image} alt="" loading="lazy" /></div><p className="news-category">{story.category} <span>· {story.date}</span></p><h3>{story.title}</h3><span className="news-read">View announcement <ArrowUpRight size={16} /></span></SiteLink>)}</div></section>
    <section className="investor-band"><div className="site-container"><div><h2>A clear vision.<br /><em>A disciplined approach.</em></h2></div><div><p>Explore the performance, reporting, and governance behind our long-term ambition.</p><SiteLink className="button button-white" page="investors" onNavigate={onNavigate}>Investor centre <ArrowUpRight size={18} /></SiteLink></div></div></section>
  </div>;
}
