import { ArrowDown, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NextChapter, SiteLink, type CorporatePageProps } from '../components/CorporateLayout';
import saeIcon from '../images/sae-icon.svg';
import ironwoodMark from '../images/ironwood-mark.svg';
import harborMark from '../images/harbor-mark.svg';
import commonsIcon from '../images/commons-icon.svg';
import blacksandIcon from '../images/blacksand-icon.png';
import lombardImage from '../images/lombard-sector-portfolio.svg';

const businesses = [
  {
    id: 'power',
    tier: 'Core subsidiary',
    sector: 'Power',
    name: 'South Atlantic Energy',
    image: saeIcon,
    iconOnly: true,
    alt: 'South Atlantic Energy icon',
  },
  {
    id: 'blacksand',
    tier: 'Strategic portfolio',
    sector: 'Oil & gas',
    name: 'Blacksand',
    image: blacksandIcon,
    iconOnly: true,
    alt: 'Blacksand icon',
  },
  {
    id: 'engineering',
    tier: 'Wholly owned',
    sector: 'Infrastructure',
    name: 'Ironwood Engineering',
    image: ironwoodMark,
    iconOnly: true,
    alt: 'Ironwood Engineering icon',
  },
  {
    id: 'property',
    tier: 'Core subsidiary',
    sector: 'Real estate & hotels',
    name: 'Harbor & Hedge',
    image: harborMark,
    iconOnly: true,
    alt: 'Harbor & Hedge icon',
  },
  {
    id: 'rim',
    tier: 'Strategic portfolio',
    sector: 'Shipping & retail',
    name: 'RIM Holdings',
    image: '/rim-mark.png',
    iconOnly: true,
    alt: 'RIM Holdings icon',
  },
  {
    id: 'lombard',
    tier: 'Strategic portfolio',
    sector: 'Financial services',
    name: 'Lombard HoldCo',
    image: lombardImage,
    iconOnly: false,
    alt: 'Lombard HoldCo mark',
  },
  {
    id: 'commons',
    tier: 'Strategic portfolio',
    sector: 'Technology',
    name: 'Commons',
    image: commonsIcon,
    iconOnly: true,
    alt: 'Commons icon',
  },
];

export default function Portfolio({ onNavigate, section }: CorporatePageProps) {
  const [activeFilter, setActiveFilter] = useState(
    section === 'power' || section === 'blacksand' ? 'power' :
    section === 'engineering' || section === 'property' || section === 'rim' ||
    section === 'lombard' || section === 'commons' ? section : 'all',
  );

  useEffect(() => {
    setActiveFilter(
      section === 'power' || section === 'blacksand' ? 'power' :
      section === 'engineering' || section === 'property' || section === 'rim' ||
      section === 'lombard' || section === 'commons' ? section : 'all',
    );
  }, [section]);

  const filters = [
    ['all', 'All investments'],
    ['power', 'Energy'],
    ['engineering', 'Infrastructure'],
    ['property', 'Hotels & property'],
    ['rim', 'Shipping & retail'],
    ['lombard', 'Financial services'],
    ['commons', 'Technology'],
  ];

  const visibleBusinesses = businesses.filter(
    (business) =>
      activeFilter === 'all' ||
      business.id === activeFilter ||
      (activeFilter === 'power' && ['power', 'blacksand'].includes(business.id)),
  );

  return (
    <div className="redesign portfolio-redesign">
      <section className="portfolio-opening site-container">
        <div>
          <h1>
            Our investments.<br />
            <em>One shared ambition.</em>
          </h1>
          <a className="portfolio-explore" href="#businesses">
            Explore portfolio <ArrowDown size={19} />
          </a>
        </div>
      </section>

      <nav className="portfolio-filters site-container" aria-label="Filter investments">
        {filters.map(([id, label]) => (
          <button
            key={id}
            type="button"
            aria-pressed={activeFilter === id}
            onClick={() => setActiveFilter(id)}
          >
            {label}
          </button>
        ))}
      </nav>

      <div id="businesses" className="pif-portfolio-grid site-container">
        {visibleBusinesses.map((business) => (
          <SiteLink
            key={business.id}
            id={business.id}
            page={`investment/${business.id}`}
            onNavigate={onNavigate}
            className="pif-portfolio-card"
            aria-label={`View ${business.name}`}
          >
            <div className={`pif-card-mark${business.iconOnly ? ' is-icon' : ''}`}>
              <img src={business.image} alt={business.alt} loading="lazy" />
            </div>
            <div className="pif-card-footer">
              <h2>{business.name}</h2>
              <span className="pif-card-arrow" aria-hidden="true">
                <ArrowRight size={17} strokeWidth={1.6} />
              </span>
            </div>
          </SiteLink>
        ))}
      </div>

      <NextChapter
        title="The performance behind the portfolio."
        copy="Explore financial results, reporting and governance in the investor centre."
        page="investors"
        label="Visit investor relations"
        onNavigate={onNavigate}
      />
    </div>
  );
}
