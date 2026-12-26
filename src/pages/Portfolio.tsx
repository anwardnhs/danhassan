import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import { NextChapter, type CorporatePageProps } from '../components/CorporateLayout';
import damImage from '../images/sae-sector-portfolio.svg';
import engineeringImage from '../images/ironwood-sector-portfolio.svg';
import propertyImage from '../images/harbor-sector-portfolio.svg';
import rimImage from '../images/rim-sector-portfolio.svg';
import { rimHolding } from '../data/rim';
import blacksandImage from '../images/blacksand-brand-clean-portfolio.svg';
import lombardImage from '../images/lombard-sector-portfolio.svg';
import commonsImage from '../images/commons-sector-portfolio.svg';

const businesses = [
  { id: 'power', sector: 'Power & energy', name: 'South Atlantic Energy Plc', image: damImage, alt: 'South Atlantic Energy logo on navy', headline: 'Powering what comes next.', copy: 'We develop and operate generation facilities across hydroelectric, thermal, and renewable energy. Reliable supply supports the homes, businesses, and industries driving regional growth.', domain: null },
  { id: 'engineering', sector: 'Infrastructure & engineering', name: 'Ironwood Engineering Limited', image: engineeringImage, alt: 'Ironwood Engineering logo on ivory', headline: 'Connecting people. Enabling industry.', copy: 'Engineering, procurement, and construction for critical infrastructure. From high-voltage transmission to roads, bridges, and industrial facilities, we build for reliability and regional connectivity.', domain: 'ironwoodeng.com' },
  { id: 'property', sector: 'Real estate & property', name: 'Harbor & Hedge Properties', image: propertyImage, alt: 'Harbor & Hedge Properties logo on sage', headline: 'Places with a future.', copy: 'We develop and manage commercial, industrial, and residential property. Our focus is on sustainable communities, productive business hubs, and long-term value for the people who use them.', domain: null },
  { ...rimHolding, image: rimImage, alt: 'RIM Holdings logo on pale blue', domain: null },
  { id: 'blacksand', sector: 'Integrated energy', name: 'Blacksand Plc', image: blacksandImage, alt: 'Blacksand wordmark', headline: 'Across the energy value chain.', copy: 'Blacksand Plc spans upstream production, refining, gas and global trading, connecting Nigerian energy resources with regional and international markets.', domain: 'blacksand.vercel.app' },
  { id: 'lombard', sector: 'Financial services', name: 'Lombard HoldCo Plc', image: lombardImage, alt: 'Lombard HoldCo Plc wordmark', headline: 'Our investments in financial services.', copy: 'We invest in financial institutions that connect businesses and households to capital, risk protection and long-term savings. Through our interest in Lombard HoldCo Plc, we participate in a diversified banking, capital markets, asset management and insurance franchise.', domain: 'lombardholdco.vercel.app' },
  { id: 'commons', sector: 'Technology & digital services', name: 'Commons Plc', image: commonsImage, alt: 'Commons wordmark', headline: 'Infrastructure for the digital economy.', copy: 'Cloud platforms, data services and enterprise software help institutions manage increasingly complex operations. Our investment in Commons supports the development of these capabilities across African markets.', domain: 'foundry-se.vercel.app' },
];

export default function Portfolio({ onNavigate }: CorporatePageProps) {
  return <div className="redesign portfolio-redesign">
    <section className="portfolio-opening site-container"><div><h1>Our investments.<br /><em>One shared ambition.</em></h1><p>We invest in the businesses that power economies, connect markets and support the institutions Africa relies on.</p><a className="portfolio-explore" href="#businesses">Explore our investments <ArrowDown size={19} /></a></div></section>
    <div id="businesses" className="businesses-list site-container">
      {businesses.map((business, index) => (
        <section className="business-feature" id={business.id} key={business.id} aria-labelledby={`${business.id}-heading`}>
          <div className="business-feature-heading">
            <span>0{index + 1}</span>
            <h2 id={`${business.id}-heading`}>{business.sector}</h2>
          </div>
          <div className="business-feature-grid">
            <div className="business-feature-image">
              <img src={business.image} alt={business.alt} loading="lazy" />
            </div>
            <div className="business-feature-copy">
              <h3>{business.headline}</h3>
              <p>{business.copy}</p>
              {business.id === 'power' ? (
                <a className="action-link" href="https://saenergy.vercel.app">Visit South Atlantic Energy <ArrowUpRight size={19} /></a>
              ) : business.id === 'property' ? (
                <a className="action-link" href="https://harborhedge.vercel.app">Visit Harbor & Hedge <ArrowUpRight size={19} /></a>
              ) : business.id === 'blacksand' ? (
                <a className="action-link" href="https://blacksand.vercel.app" target="_blank" rel="noopener noreferrer">Visit Blacksand <ExternalLink size={19} /></a>
              ) : business.id === 'lombard' ? (
                <a className="action-link" href="https://lombardholdco.vercel.app" target="_blank" rel="noopener noreferrer">Visit Lombard HoldCo <ExternalLink size={19} /></a>
              ) : business.id === 'commons' ? (
                <a className="action-link" href="https://foundry-se.vercel.app" target="_blank" rel="noopener noreferrer">Visit Commons <ExternalLink size={19} /></a>
              ) : business.domain ? (
                <a className="action-link" href={`https://www.${business.domain}`} target="_blank" rel="noopener noreferrer">
                  Visit {business.domain}<ExternalLink size={19} />
                </a>
              ) : (
                <a className="action-link" href="/rim">
                  Visit rimholdco.com <ArrowUpRight size={19} />
                </a>
              )}
            </div>
          </div>
        </section>
      ))}
    </div>
    <section className="portfolio-approach"><div className="site-container"><div className="approach-heading"><h2>How we build<br /><em>lasting value.</em></h2><p>Our businesses operate in different sectors. The principles behind them stay consistent.</p></div><div className="principle-grid">{[['Patient capital', 'We invest with a long-term perspective, giving essential businesses the time and support to grow.'], ['Active stewardship', 'We work with our companies and investment partners to support disciplined execution and long-term performance.'], ['Essential services', 'We focus on businesses that meet real needs and contribute to economic development.']].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <NextChapter title="The performance behind the portfolio." copy="Explore our financial results, reporting, and governance in the investor centre." page="investors" label="Visit investor relations" onNavigate={onNavigate} />
  </div>;
}
