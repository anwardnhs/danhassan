import { groupEstimates } from '../data/financials';
import CountUpText from '../components/CountUpText';
import { ArrowDown, ArrowUpRight, ExternalLink, Plus, Minus } from 'lucide-react';
import { NextChapter, type CorporatePageProps } from '../components/CorporateLayout';
import damImage from '../images/sae-sector.svg';
import engineeringImage from '../images/ironwood-sector.svg';
import propertyImage from '../images/harbor-sector.svg';
import rimImage from '../images/rim-sector.svg';
import { rimHolding } from '../data/rim';
import blacksandImage from '../images/blacksand-brand-clean.svg';
import lombardImage from '../images/lombard-sector.svg';

const businesses = [
  { id: 'power', sector: 'Power & energy', name: 'South Atlantic Energy Plc', image: damImage, alt: 'South Atlantic Energy logo on navy', headline: 'Powering what comes next.', copy: 'We develop and operate generation facilities across hydroelectric, thermal, and renewable energy. Reliable supply supports the homes, businesses, and industries driving regional growth.', capabilities: ['Power generation', 'Renewable energy', 'Energy infrastructure'], domain: null },
  { id: 'engineering', sector: 'Infrastructure & engineering', name: 'Ironwood Engineering Limited', image: engineeringImage, alt: 'Ironwood Engineering logo on ivory', headline: 'Connecting people. Enabling industry.', copy: 'Engineering, procurement, and construction for critical infrastructure. From high-voltage transmission to roads, bridges, and industrial facilities, we build for reliability and regional connectivity.', capabilities: ['Engineering & construction', 'Transmission networks', 'Industrial projects'], domain: 'ironwoodeng.com' },
  { id: 'property', sector: 'Real estate & property', name: 'Harbor & Hedge Properties', image: propertyImage, alt: 'Harbor & Hedge Properties logo on sage', headline: 'Places with a future.', copy: 'We develop and manage commercial, industrial, and residential property. Our focus is on sustainable communities, productive business hubs, and long-term value for the people who use them.', capabilities: ['Commercial & residential', 'Logistics & industrial', 'Property management'], domain: 'harborhedge.com' },
  { ...rimHolding, image: rimImage, alt: 'RIM Holdings logo on pale blue', domain: null },
  { id: 'blacksand', sector: 'Integrated energy', name: 'Blacksand Plc', image: blacksandImage, alt: 'Blacksand wordmark on sage', headline: 'Investment across the energy value chain.', copy: 'Our long-term interest in Blacksand Plc spans upstream production, refining, gas and global trading. Danhassan joined the company’s shareholder base through its 2008 recapitalisation.', capabilities: ['Exploration & production', 'Refining & petrochemicals', 'Gas & power', 'Trading & supply'], domain: 'blacksand.vercel.app' },
  { id: 'lombard', sector: 'Financial services', name: 'Lombard HoldCo Plc', image: lombardImage, alt: 'Lombard HoldCo Plc wordmark', headline: 'Our investments in financial services.', copy: 'We invest in financial institutions that connect businesses and households to capital, risk protection and long-term savings. Through our interest in Lombard HoldCo Plc, we participate in a diversified banking, capital markets, asset management and insurance franchise.', capabilities: ['Commercial banking', 'Capital markets', 'Asset management', 'Insurance'], domain: 'lombardholdco.vercel.app' },
];

const capabilityDetails: Record<string, string> = {
  'Power generation': 'Thermal and hydroelectric facilities supply the grid and industrial customers, with an emphasis on reliable dispatch and plant availability.',
  'Renewable energy': 'Solar and other renewable projects expand the range of generation sources available to communities and businesses.',
  'Energy infrastructure': 'Transmission assets and grid connections link generation facilities to the networks that deliver electricity.',
  'Engineering & construction': 'Integrated engineering and construction teams deliver infrastructure projects from design through commissioning.',
  'Transmission networks': 'High-voltage networks and associated facilities connect power assets and support regional connectivity.',
  'Industrial projects': 'Industrial facilities are developed with a focus on practical delivery, durability, and long-term operation.',
  'Commercial & residential': 'Commercial and residential developments provide places to work and live, with property management supporting their ongoing use.',
  'Logistics & industrial': 'Industrial and logistics properties support storage, distribution, and the movement of goods.',
  'Property management': 'Property teams oversee maintenance, occupancy, and the day-to-day needs of tenants.',
  'Shipping & port services': 'Coastal shipping and port services connect cargo owners with terminals and regional trade routes.',
  'Freight & inland logistics': 'Inland freight services move goods between ports, distribution centres, and customers.',
  'Warehousing & distribution': 'Storage and distribution operations help businesses keep goods available across their networks.',
  'Retail & wholesale networks': 'Trading networks connect suppliers with retailers and wholesale customers across key markets.',
  'Exploration & production': 'Blacksand develops onshore and offshore hydrocarbon resources through its upstream business.',
  'Refining & petrochemicals': 'Its refining and petrochemical operations turn crude feedstock into fuels and industrial products.',
  'Gas & power': 'Blacksand’s gas business supports LNG production and regional gas infrastructure.',
  'Trading & supply': 'Its trading business connects physical energy cargoes with international customers.',
  'Commercial banking': 'Lombard Bank provides lending, deposits, transaction banking and trade finance to businesses and retail customers.',
  'Capital markets': 'Lombard Capital Markets advises on securities issuance, corporate transactions and investment banking.',
  'Asset management': 'Lombard Asset Management manages institutional, pension and private wealth portfolios.',
  'Insurance': 'Lombard Insurance Group provides general and life assurance across commercial and individual markets.',
};

export default function Portfolio({ onNavigate }: CorporatePageProps) {
  return <div className="redesign portfolio-redesign">
    <section className="portfolio-opening site-container"><div><h1>Our investments.<br /><em>One shared ambition.</em></h1><p>We invest across energy, infrastructure, property, trade and financial services, supporting the way Africa lives, works, and grows.</p><a className="portfolio-explore" href="#businesses">Explore our investments <ArrowDown size={19} /></a></div></section>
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
              <div className="business-capabilities" aria-label="Business capabilities">
                {business.capabilities.map(capability => <details key={capability}>
                  <summary><span>{capability}</span><span className="capability-toggle"><Plus size={16} className="capability-plus" /><Minus size={16} className="capability-minus" /></span></summary>
                  <p>{capabilityDetails[capability]}</p>
                </details>)}
              </div>
              {business.id === 'power' ? (
                <a className="action-link" href="https://saenergy.vercel.app">Visit South Atlantic Energy <ArrowUpRight size={19} /></a>
              ) : business.id === 'blacksand' ? (
                <a className="action-link" href="https://blacksand.vercel.app" target="_blank" rel="noopener noreferrer">Visit Blacksand <ExternalLink size={19} /></a>
              ) : business.id === 'lombard' ? (
                <a className="action-link" href="https://lombardholdco.vercel.app" target="_blank" rel="noopener noreferrer">Visit Lombard HoldCo <ExternalLink size={19} /></a>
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
