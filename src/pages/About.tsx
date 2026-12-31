import { boardOfDirectors } from '../data/leadership';
import { groupHighlights, estimateBasis } from '../data/financials';
import CountUpText from '../components/CountUpText';
import { ArrowUpRight } from 'lucide-react';
import { NextChapter, PageLink, type CorporatePageProps } from '../components/CorporateLayout';
import constructionImage from '../images/group-road-network.jpg';
import peopleImage from '../images/people.jpg';

const history = [
  ['1967–1987', 'A trading beginning', 'SB Trading Limited starts in Kano selling general merchandise, then finds its trade: electrical equipment for public infrastructure, sold to buyers who paid late and remembered who delivered.'],
  ['1988–2002', 'Building industrial expertise', 'Supplying equipment turns into installing and maintaining it. Engineering and construction follow, project by project, across Nigerian infrastructure, and with them, the discipline of finishing on sites where power, parts and payment rarely arrive together.'],
  ['2003–2010', 'A new group structure', 'The businesses are reorganised under a holding company. In 2008, as bank balance sheets come under strain, Danhassan takes part in the recapitalisation of Broad Street Financial Group, named for Broad Street, Lagos’s historic financial district. The work that follows is slow and contested; it leaves the group with a lasting minority stake in Broad Street, and a lasting respect for liquidity.'],
  ['2011–2017', 'Investing in power', 'As Nigeria’s power sector is unbundled and private capital is invited in, Danhassan builds its position in generation and distribution, learning, sometimes expensively, that megawatts on paper and megawatts dispatched are different businesses.'],
  ['2018', 'A digital investment', 'A strategic investment in Commons gives the group exposure to cloud infrastructure, enterprise software and data services: the systems institutions now need before they can bill, lend or keep records straight.'],
  ['2018–2020', 'Connecting infrastructure and trade', 'An investment in RIM Holdings adds exposure to shipping, logistics and retail. It is a different education, port queues, warehouse rents, stock financed at retail margins, and it widens the group beyond power, engineering and property.'],
  ['2021', 'A new real estate platform', 'Harbor & Hedge is formed from the group’s real estate division, giving hotels, residences and commercial property their own operating company, management and balance sheet to answer for.'],
  ['2021–2026', 'A broader African ambition', 'Expansion beyond Nigeria, market by market rather than by announcement: grid work in Rwanda, trade and logistics along the coast, and partnerships that have to survive local regulation, currency and politics.'],
];

export default function About({ onNavigate }: CorporatePageProps) {
  return <div className="redesign group-redesign">
    <section className="group-opening site-container">
      <div className="group-opening-title"><h1>A long view.<br />A lasting <em>impact.</em></h1><p>We are Danhassan & Co., a Nigerian investment holding company with interests in power, engineering, property, trade, finance, energy and technology, the unglamorous services an economy runs on.</p></div>
      <div className="group-opening-image"><img src={constructionImage} alt="Aerial view of interconnected roads and highway bridges" /><div className="group-image-note"><strong>Since 1967</strong><span>From Kano, since 1967.</span></div></div>
    </section>

    <section id="our-purpose" className="group-purpose site-container">
      <h2>The essentials of progress.<br /><em>Built for the long term.</em></h2>
      <div><p>Electricity that stays on through the evening peak. Warehouses near the port, so goods stop waiting on trucks. Places to stay, live and work. Credit and insurance priced against real cash flow, and software that lets institutions keep their records straight. None of it is glamorous. All of it is load-bearing.</p><p>We keep businesses for years. Maintenance comes before new projects. If a project cannot survive a bad year, we do not fund it. Where we cannot run a business well, we partner or stay out.</p><PageLink page="portfolio" onNavigate={onNavigate}>Explore our investments</PageLink></div>
    </section>

    <section id="group-figures" className="group-facts"><div className="site-container"><div className="facts-row">{groupHighlights.map(({ label, ...metric }) => <div key={label}><strong><CountUpText {...metric} /></strong><span>{label}</span></div>)}</div><p className="figure-note">{estimateBasis}</p></div></section>

    <section id="our-history" className="group-history site-container"><div className="history-intro"><h2>Our story keeps<br /><em>moving forward.</em></h2><p>From a Kano trading shop to power stations, ports and a bank recapitalisation: each step was taken because the previous one taught us where the money, and the trouble, actually was.</p><a className="action-link" href="mailto:ir@danhassan.co?subject=Corporate%20profile%20request">Request our company profile <ArrowUpRight size={20} /></a></div><ol className="history-list">{history.map(([year, title, copy]) => <li key={year}><span>{year}</span><div><h3>{title}</h3><p>{copy}</p></div></li>)}</ol></section>

    <section id="governance" className="group-people"><div className="site-container group-people-inner"><img src={peopleImage} alt="Colleagues working together in a meeting" loading="lazy" /><div><h2>Good judgement.<br /><em>Shared responsibility.</em></h2><p>Our board brings together executives, non-executives and independent directors. Their job is to test decisions before the money is spent, on gas prices, debt maturities, collections and whether a project should happen at all.</p><dl className="governance-numbers"><div><dt><CountUpText end={boardOfDirectors[0].members.length} /></dt><dd>Executive directors</dd></div><div><dt><CountUpText end={boardOfDirectors[1].members.length} /></dt><dd>Non-executive directors</dd></div><div><dt><CountUpText end={boardOfDirectors[2].members.length} /></dt><dd>Independent directors</dd></div></dl><PageLink page="leadership" onNavigate={onNavigate}>Meet our leadership</PageLink></div></div></section>
    <NextChapter title="See what we’re building." copy="See the businesses, what they do, and where they do it." page="portfolio" label="Explore the portfolio" onNavigate={onNavigate} />
  </div>;
}
