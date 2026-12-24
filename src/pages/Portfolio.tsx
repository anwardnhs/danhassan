import { groupEstimates, estimateBasis } from '../data/financials';
import CountUpText from '../components/CountUpText';
import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import { NextChapter, type CorporatePageProps } from '../components/CorporateLayout';
import damImage from '../images/dam.jpg';
import engineeringImage from '../images/pacifc.jpg';
// Photograph by Achyut on Unsplash, photo lC2Atn-fmow.
import propertyImage from '../images/harbor-architecture.jpg';
import { rimHolding } from '../data/rim';

const businesses = [
  { id: 'power', sector: 'Power & energy', name: 'South Atlantic Energy Plc', image: damImage, alt: 'Hydroelectric generation infrastructure', headline: 'Powering what comes next.', copy: 'We develop and operate generation facilities across hydroelectric, thermal, and renewable energy. Reliable supply supports the homes, businesses, and industries driving regional growth.', capabilities: ['Power generation', 'Renewable energy', 'Energy infrastructure'], domain: null },
  { id: 'engineering', sector: 'Infrastructure & engineering', name: 'Ironwood Engineering Limited', image: engineeringImage, alt: 'Transport infrastructure connecting urban communities', headline: 'Connecting people. Enabling industry.', copy: 'Engineering, procurement, and construction for critical infrastructure. From high-voltage transmission to roads, bridges, and industrial facilities, we build for reliability and regional connectivity.', capabilities: ['Engineering & construction', 'Transmission networks', 'Industrial projects'], domain: 'ironwoodeng.com' },
  { id: 'property', sector: 'Real estate & property', name: 'Harbor & Hedge Properties', image: propertyImage, alt: 'Modern residential facade with glass balconies, white walls, and teal glazing', headline: 'Places with a future.', copy: 'We develop and manage commercial, industrial, and residential property. Our focus is on sustainable communities, productive business hubs, and long-term value for the people who use them.', capabilities: ['Commercial & residential', 'Logistics & industrial', 'Property management'], domain: 'harborhedge.com' },
  { ...rimHolding, domain: null },
];

export default function Portfolio({ onNavigate }: CorporatePageProps) {
  return <div className="redesign portfolio-redesign">
    <section className="portfolio-opening site-container"><div><h1>Different businesses.<br /><em>One shared ambition.</em></h1><p>We invest in essential sectors, building a portfolio that supports the way Africa lives, works, and grows.</p></div><div className="portfolio-total"><strong><CountUpText end={groupEstimates.marketCapTrillions} prefix="₦" suffix="T" decimals={1} /></strong><span>Estimated market capitalisation</span><p className="figure-note">{estimateBasis}</p><a href="#businesses">Explore our businesses <ArrowDown size={19} /></a></div></section>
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
              <span>{business.name}</span>
            </div>
            <div className="business-feature-copy">
              <h3>{business.headline}</h3>
              <p>{business.copy}</p>
              <ul>{business.capabilities.map(capability => <li key={capability}>{capability}</li>)}</ul>
              {business.id === 'power' ? (
                <a className="action-link" href="https://saenergy.vercel.app">Visit South Atlantic Energy <ArrowUpRight size={19} /></a>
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
    <section className="portfolio-approach"><div className="site-container"><div className="approach-heading"><h2>How we build<br /><em>lasting value.</em></h2><p>Our businesses operate in different sectors. The principles behind them stay consistent.</p></div><div className="principle-grid">{[['Patient capital', 'We invest with a long-term perspective, giving essential businesses the time and support to grow.'], ['Active stewardship', 'We work with our companies and investment partners to support disciplined execution and long-term performance.'], ['Essential services', 'We focus on businesses that meet real needs and contribute to economic development.']].map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="portfolio-performance"><p><strong><CountUpText end={groupEstimates.netIncomeTrillions} prefix="₦" suffix="T" decimals={2} /></strong> FY2026 net income estimate</p><p><strong><CountUpText end={groupEstimates.employees} suffix="+" /></strong> People across the group</p><a href="mailto:ir@danhassan.co?subject=Portfolio%20information%20request">Request portfolio information <ArrowUpRight size={20} /></a></div></div></section>
    <NextChapter title="The performance behind the portfolio." copy="Explore our financial results, reporting, and governance in the investor centre." page="investors" label="Visit investor relations" onNavigate={onNavigate} />
  </div>;
}
