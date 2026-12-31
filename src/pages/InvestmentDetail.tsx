import { ArrowLeft, ArrowUpRight, ExternalLink } from 'lucide-react';
import { SiteLink, type CorporatePageProps } from '../components/CorporateLayout';
import saeIcon from '../images/sae-icon.svg';
import ironwoodMark from '../images/ironwood-mark.svg';
import harborMark from '../images/harbor-mark.svg';
import commonsIcon from '../images/commons-icon.svg';
import blacksandIcon from '../images/blacksand-mark.png';
import broadStreetImage from '../images/broad-street-mark.png';
import saeGridImage from '../images/sae-grid.jpg';
import ironwoodImage from '../images/group-road-network.jpg';
import rimImage from '../images/rim-port-cranes.jpg';
import broadStreetImagePhoto from '../images/signing.jpg';
import blacksandRefineryImage from '../images/blacksand-refinery.jpg';
import harborAbujaImage from '../images/harbor-abuja-courtyard.jpg';
import commonsDatacenterImage from '../images/commons-datacenter.jpg';

const profiles = [
  {
    id: 'power',
    name: 'South Atlantic Energy',
    image: saeIcon,
    iconOnly: true,
    sector: 'Power',
    photo: saeGridImage,
    photoAlt: 'Electric transmission infrastructure',
    photoCaption: 'Power generation and transmission for African economies',
    lead: 'South Atlantic Energy (SAE) develops and operates power generation and transmission infrastructure across Africa.',
    operations:
      'SAE Provides electricity to industrial, commercial and residential customers through its power plants and transmission networks.',
    impact:
      'Our investment in the power sector supports essential infrastructure, long-term productive capacity and recurring demand across African economies.',
    url: 'https://saenergy.vercel.app',
    link: 'Visit South Atlantic Energy',
  },
  {
    id: 'engineering',
    name: 'Ironwood Engineering',
    image: ironwoodMark,
    iconOnly: true,
    sector: 'Infrastructure',
    photo: ironwoodImage,
    photoAlt: 'Infrastructure development across a regional road network',
    photoCaption: 'Building roads, bridges and industrial facilities across Africa',
    lead: 'Ironwood builds roads, bridges, power networks and industrial facilities across West Africa.',
    operations:
      'Ironwood provides engineering, construction and project management services for public and private infrastructure projects.  ',
    impact:
      'Our investment in infrastructure creates real assets, strengthens Danhassan operating businesses and supports economic growth through better physical connectivity.',
    url: 'https://www.ironwoodeng.com',
    link: 'Visit Ironwood Engineering',
  },
  {
    id: 'property',
    name: 'Harbor & Hedge',
    image: harborMark,
    iconOnly: true,
    sector: 'Real estate',
    photo: harborAbujaImage,
    photoAlt: 'Harbor and Hedge hotel courtyard and residence',
    photoCaption: 'Places to stay, live and work across Africa',
    lead: 'Harbor & Hedge develops and runs hotels, resorts, residences and offices across Africa.',
    operations:
      'Harbor & Hedge provides real estate development, property management and hospitality services across the region. ',
    impact:
      'Our real estate and hospitality investment combines durable hard assets with recurring income, regional diversification and brand-led operating value.',
    url: 'https://harborhedge.vercel.app',
    link: 'Visit Harbor & Hedge',
  },
  {
    id: 'rim',
    name: 'RIM Holdings',
    image: '/rim-mark.png',
    iconOnly: true,
    sector: 'Shipping and retail',
    photo: rimImage,
    photoAlt: 'Container port and shipping infrastructure',
    photoCaption: 'Shipping, logistics and retail for African trade',
    lead: 'RIM Holdings runs shipping, warehousing, wholesale and retail businesses across the region.',
    operations:
      'RIM Holdings provides shipping, logistics and retail services that connect African producers to regional and international markets.',
    impact:
      'Danhassan is the largest shareholder in RIM Holdings, an independent company it neither founded nor controls, with board representation. The stake gives exposure to essential consumption, regional trade and the infrastructure that connects supply to demand; earnings are recognised as associate income, not consolidated revenue.',
    url: '/rim',
    link: 'Visit RIM Holdings',
  },
  {
    id: 'blacksand',
    name: 'Blacksand',
    image: blacksandIcon,
    iconOnly: true,
    sector: 'Oil and gas',
    photo: blacksandRefineryImage,
    photoAlt: 'Industrial refinery illuminated at dusk',
    photoCaption: 'Oil and gas production, refining and trading in Nigeria and international markets',
    lead: 'Blacksand produces oil and gas, refines fuels and trades energy products in Nigeria and international markets.',
    operations:
      'Blacksand manages oil and gas exploration, production, refining and trading operations across Nigeria and international markets.',
    impact:
      'Danhassan holds a strategic minority stake in Blacksand Plc, an independent listed company founded in Kano in 1952 and led by its own chief executive, represented on its board by CFO Femi Ayodeji as shareholder-representative Non-Executive Director. The investment provides exposure to essential commodities and long-duration cash-flow potential; earnings are recognised as associate income, not consolidated revenue.',
    url: 'https://blacksand.vercel.app',
    link: 'Visit Blacksand',
  },
  {
    id: 'broad-street',
    name: 'Broad Street Financial Group',
    image: broadStreetImage,
    iconOnly: false,
    sector: 'Financial services',
    photo: broadStreetImagePhoto,
    photoAlt: 'Business leaders concluding a financial agreement',
    photoCaption: 'Banking, investment and insurance for growth',
    lead: 'Broad Street Financial Group brings together banking, capital markets, asset management and insurance for people and businesses.',
    operations:
      'Broad Street provides banking, investment and insurance services that support the financial needs of individuals, businesses and institutions across Africa.',
    impact:
      'Danhassan is a significant long-term shareholder in Broad Street Financial Group Plc, holding 18.6% of the independent associate; CIO Kabiru Mohammed serves as its Chairman. The investment gives exposure to access to capital, savings and risk protection; earnings are recognised as associate income, not consolidated revenue.',
    url: 'https://lombardholdco.vercel.app',
    link: 'Visit Broad Street',
  },
  {
    id: 'commons',
    name: 'Commons',
    image: commonsIcon,
    iconOnly: true,
    sector: 'Technology',
    photo: commonsDatacenterImage,
    photoAlt: 'Secure technology infrastructure inside a data centre',
    photoCaption: 'Cloud infrastructure, enterprise software and data services for African institutions',
    lead: 'Commons provides cloud platforms, enterprise software and data services across African markets.',
    operations:
      'Commons provides cloud infrastructure, enterprise software and data services that support the technology needs of African institutions.  ',
    impact:
      'Danhassan is a strategic shareholder in Commons, holding 22.00% since the independent technology company\'s 2018 institutional round; CIO Kabiru Mohammed represents Danhassan as a Non-Executive Director on its board. The investment supports productivity, secure connectivity and scalable enterprise technology; earnings are recognised as associate income, not consolidated revenue.',
    url: 'https://foundry-se.vercel.app',
    link: 'Visit Commons',
  },
];

export default function InvestmentDetail({ section, onNavigate }: CorporatePageProps) {
  const profile = profiles.find((item) => item.id === section);
  if (!profile) {
    return (
      <main className="inv-detail site-container">
        <SiteLink page="portfolio" onNavigate={onNavigate} className="inv-back-icon" aria-label="Back to investments">
          <ArrowLeft size={19} />
        </SiteLink>
        <h1>Investment profile not found</h1>
      </main>
    );
  }

  const internal = profile.url.startsWith('/');

  return (
    <div className="inv-detail inv-editorial">
      <section className="inv-hero">
        <div className="inv-hero-inner site-container">
          <SiteLink page="portfolio" onNavigate={onNavigate} className="inv-back-icon" aria-label="Back to investments" title="Back to investments">
            <ArrowLeft size={19} />
          </SiteLink>

          <div className="inv-hero-grid">
            <div className="inv-hero-copy">
              <p className="inv-sector">{profile.sector}</p>
              <h1>{profile.name}</h1>
            </div>

            <div className="inv-hero-side">
              <div className={`inv-hero-mark${profile.iconOnly ? ' is-icon' : ''}`}>
                <img src={profile.image} alt={profile.name} />
              </div>
              {internal ? (
                <a className="investment-visit" href={profile.url}>
                  {profile.link} <ArrowUpRight size={17} />
                </a>
              ) : (
                <a
                  className="investment-visit"
                  href={profile.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {profile.link} <ExternalLink size={17} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      <figure className="inv-photo site-container">
        <img src={profile.photo} alt={profile.photoAlt} />
        <figcaption>
          <span>Investment in focus</span>
          <p>{profile.photoCaption}</p>
        </figcaption>
      </figure>

      <section className="inv-body site-container" aria-label={`${profile.name} overview`}>
        <article className="inv-block">
          <p className="inv-label">What it does</p>
          <p>{profile.operations}</p>
        </article>
        <article className="inv-block inv-impact">
          <p className="inv-label">Investment thesis</p>
          <p>{profile.impact}</p>
        </article>
      </section>
    </div>
  );
}
