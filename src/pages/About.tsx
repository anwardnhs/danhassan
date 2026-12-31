import { boardOfDirectors } from '../data/leadership';
import { groupHighlights, estimateBasis } from '../data/financials';
import CountUpText from '../components/CountUpText';
import { ArrowUpRight } from 'lucide-react';
import { NextChapter, PageLink, type CorporatePageProps } from '../components/CorporateLayout';
import constructionImage from '../images/group-road-network.jpg';
import peopleImage from '../images/people.jpg';

const history = [
  ['1967–1987', 'A trading beginning', 'Established as SB Trading Limited in Kano, moving from general merchandise into electrical equipment for public infrastructure.'],
  ['1988–2002', 'Building industrial expertise', 'Expanded into engineering and construction, developing a strong presence in Nigerian infrastructure.'],
  ['2003–2010', 'A new group structure', 'Restructured as a diversified investment holding company. Participation in Broad Street Financial Group’s 2008 recapitalisation and the subsequent banking integration established a long-term financial services interest.'],
  ['2011–2017', 'Investing in power', 'Grew our position in the Nigerian power sector through strategic investment and project development.'],
  ['2018', 'A digital investment', 'A strategic investment in Commons extended the portfolio into cloud infrastructure, enterprise software and data services.'],
  ['2018–2020', 'Connecting infrastructure and trade', 'Entered shipping, logistics, and retail through an investment in RIM Holdings, broadening the portfolio beyond power, engineering, and property.'],
  ['2021', 'A new real estate platform', 'Harbor & Hedge was formed from Danhassan & Co.’s real estate division, bringing hotels, residences and commercial property into a dedicated operating company.'],
  ['2021–2026', 'A broader African ambition', 'Expanded across African markets while developing the businesses and partnerships behind energy supply, trade, and everyday commerce.'],
];

export default function About({ onNavigate }: CorporatePageProps) {
  return <div className="redesign group-redesign">
    <section className="group-opening site-container">
      <div className="group-opening-title"><h1>A long view.<br />A lasting <em>impact.</em></h1><p>We are Danhassan & Co. A Nigerian investment holding company building businesses that support Africa’s everyday progress.</p></div>
      <div className="group-opening-image"><img src={constructionImage} alt="Aerial view of interconnected roads and highway bridges" /><div className="group-image-note"><strong>Since 1967</strong><span>Growing with the continent.</span></div></div>
    </section>

    <section id="our-purpose" className="group-purpose site-container">
      <h2>The essentials of progress.<br /><em>Built for the long term.</em></h2>
      <div><p>Electricity that keeps businesses running. Infrastructure that connects communities. Places where people can stay, live and work. Trade that brings goods to market. Finance and digital services that help institutions grow. Our portfolio is grounded in the things a growing economy depends on.</p><p>We combine patient capital with hands-on operational expertise across power, engineering, real estate, shipping, logistics, retail and financial services. We also invest in the technology that institutions use to manage data, deliver services and run their operations.</p><PageLink page="portfolio" onNavigate={onNavigate}>Explore our investments</PageLink></div>
    </section>

    <section id="group-figures" className="group-facts"><div className="site-container"><div className="facts-row">{groupHighlights.map(({ label, ...metric }) => <div key={label}><strong><CountUpText {...metric} /></strong><span>{label}</span></div>)}</div><p className="figure-note">{estimateBasis}</p></div></section>

    <section id="our-history" className="group-history site-container"><div className="history-intro"><h2>Our story keeps<br /><em>moving forward.</em></h2><p>From trading in Kano to investing across the continent, each chapter has built on the experience of the last.</p><a className="action-link" href="mailto:ir@danhassan.co?subject=Corporate%20profile%20request">Request our company profile <ArrowUpRight size={20} /></a></div><ol className="history-list">{history.map(([year, title, copy]) => <li key={year}><span>{year}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></section>

    <section id="governance" className="group-people"><div className="site-container group-people-inner"><img src={peopleImage} alt="Colleagues working together in a meeting" loading="lazy" /><div><h2>Good judgement.<br /><em>Shared responsibility.</em></h2><p>Our board brings together experience in energy, infrastructure, and finance, with a commitment to accountable leadership.</p><dl className="governance-numbers"><div><dt><CountUpText end={boardOfDirectors[0].members.length} /></dt><dd>Executive directors</dd></div><div><dt><CountUpText end={boardOfDirectors[1].members.length} /></dt><dd>Non-executive directors</dd></div><div><dt><CountUpText end={boardOfDirectors[2].members.length} /></dt><dd>Independent directors</dd></div></dl><PageLink page="leadership" onNavigate={onNavigate}>Meet our leadership</PageLink></div></div></section>
    <NextChapter title="See what we’re building." copy="Discover the businesses turning our long-term perspective into everyday progress." page="portfolio" label="Explore the portfolio" onNavigate={onNavigate} />
  </div>;
}
