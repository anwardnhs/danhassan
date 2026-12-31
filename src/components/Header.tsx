import { groupEstimates, historicalFinancials } from '../data/financials';
import { Menu, Search, ArrowUpRight, X } from 'lucide-react';
import { useState, useEffect, useMemo, useRef } from 'react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/dialog';
import { SiteLink } from './CorporateLayout';
import { allUpdates, featuredStory } from '../data/news';
interface HeaderProps { currentPage: string; onNavigate: (page: string) => void; }
interface SearchItem { id: string; title: string; category: string; description: string; route: string; keywords: string[]; }
const SEARCH_INDEX: SearchItem[] = [
  // Pages
  { id: 'p-home', title: 'Home Page', category: 'Page', description: 'Danhassan & Co holding company overview, core verticals, and group scale.', route: 'home', keywords: ['home', 'danhassan', 'main', 'landing', 'overview'] },
  { id: 'p-about', title: 'Corporate Profile', category: 'Page', description: 'Group history, operating philosophy, and six-decade track record.', route: 'about', keywords: ['about', 'history', 'corporate profile', 'philosophy', 'track record', 'overview'] },
  { id: 'p-portfolio', title: 'Our Investments', category: 'Page', description: 'Investments across energy, infrastructure, property, trade and financial services.', route: 'portfolio', keywords: ['portfolio', 'investments', 'subsidiaries', 'associates', 'investees', 'businesses', 'operating segments', 'assets'] },
  { id: 'p-investors', title: 'Investor Relations', category: 'Page', description: 'Financial highlights, market capitalization, credit ratings, and reports.', route: 'investors', keywords: ['investors', 'financials', 'annual report', 'market cap', 'credit rating', 'naira', 'stocks'] },
  { id: 'p-leadership', title: 'Leadership & Governance', category: 'Page', description: 'Executive leadership team, Board of Directors, and governance committees.', route: 'leadership', keywords: ['leadership', 'board', 'directors', 'governance', 'executives', 'anwar', 'abdullahi'] },
  { id: 'p-newsroom', title: 'Newsroom & Media', category: 'Page', description: 'Press releases, regulatory filings, impact reports, and media contacts.', route: 'newsroom', keywords: ['news', 'newsroom', 'press', 'media', 'announcements', 'reports'] },
  { id: 'p-contact', title: 'Contact Us', category: 'Page', description: 'Headquarters directory in Abuja, regional office contacts, and press inquiries.', route: 'contact', keywords: ['contact', 'abuja', 'lagos', 'office', 'email', 'phone', 'address'] },

  // Subsidiaries
  { id: 'sub-sae', title: 'South Atlantic Energy (SAE)', category: 'Subsidiary', description: 'Power generation, transmission and distribution across Nigeria and West African markets.', route: 'portfolio#power', keywords: ['south atlantic energy', 'sae', 'power', 'generation', 'transmission', 'distribution', 'thermal', 'solar', 'mw', 'electricity'] },
  { id: 'sub-ironwood', title: 'Ironwood Engineering', category: 'Subsidiary', description: 'EPC contractor for high-voltage transmission grids and civil works (www.ironwoodeng.com).', route: 'portfolio#engineering', keywords: ['ironwood engineering', 'ironwood', 'epc', 'construction', 'transmission', 'grid', 'infrastructure'] },
  { id: 'sub-harbor', title: 'Harbor & Hedge Property', category: 'Subsidiary', description: 'Hotels, residences, commercial offices and logistics hubs across Africa.', route: 'portfolio#property', keywords: ['harbor', 'hedge', 'hotel', 'hospitality', 'real estate', 'property', 'logistics', 'commercial', 'housing', 'residential'] },

  { id: 'sub-rim', title: 'RIM Holdings Limited', category: 'Investment', description: 'Independent shipping, logistics and retail company; Danhassan is its largest shareholder, with board representation.', route: 'portfolio#rim', keywords: ['rim', 'rimco', 'rim holdings', 'rim plc', 'shipping', 'logistics', 'retail', 'overland', 'rim capital', 'supermarkets', 'wholesale', 'e-commerce'] },
  { id: 'investment-blacksand', title: 'Blacksand Plc', category: 'Investment', description: 'Independent listed energy company in which Danhassan holds a strategic stake, with board representation.', route: 'portfolio#blacksand', keywords: ['blacksand', 'oil', 'gas', 'upstream', 'refining', 'lng', 'trading', 'energy'] },
  { id: 'investment-broad-street', title: 'Broad Street Financial Group', category: 'Investment', description: 'Independent financial services associate in which Danhassan holds a long-term stake, with board representation.', route: 'portfolio#broad-street', keywords: ['broad street', 'broadstreet', 'financial services', 'banking', 'insurance', 'asset management', 'capital markets', 'lombard'] },
  { id: 'investment-commons', title: 'Commons', category: 'Investment', description: 'Independent technology company in which Danhassan holds a strategic stake, with board representation.', route: 'portfolio#commons', keywords: ['commons', 'technology', 'cloud', 'software', 'data services', 'digital', 'data centre', 'enterprise'] },

  // Company websites — Harbor/SAE are Danhassan-owned; RIM is an independent investee
  { id: 'site-harbor', title: 'Harbor & Hedge website', category: 'Group website', description: 'Visit the dedicated Harbor & Hedge site for hotels, resorts, residences and commercial property.', route: 'harbor', keywords: ['harbor hedge website', 'harborhedge', 'hotels', 'resorts', 'residences', 'book a stay'] },
  { id: 'site-rim', title: 'RIM Holdings website', category: 'Investee website', description: 'Visit the site of RIM Holdings, an independent company in which Danhassan is the largest shareholder, for shipping, logistics, retail and perspectives on trade.', route: 'rim', keywords: ['rim website', 'rimholdco', 'shipping', 'logistics', 'retail', 'trade'] },
  { id: 'site-sae', title: 'South Atlantic Energy website', category: 'Group website', description: 'Visit the dedicated South Atlantic Energy site for generation, transmission and distribution.', route: 'sae', keywords: ['sae website', 'south atlantic energy', 'saenergy', 'power', 'generation', 'transmission'] },

  // Financials & Performance
  { id: 'fin-market-cap', title: `Estimated Market Capitalisation: ₦${groupEstimates.marketCapTrillions.toFixed(1)} Trillion`, category: 'Financials', description: 'FY2026 valuation estimate based on the updated earnings outlook.', route: 'investors', keywords: ['market cap', 'naira', 'ngx', groupEstimates.marketCapTrillions.toFixed(1), 'valuation', 'capitalization'] },
  { id: 'fin-revenue', title: `FY2026 Estimated Revenue: ₦${groupEstimates.revenueTrillions.toFixed(1)} Trillion`, category: 'Financials', description: 'FY2026 operating revenue estimate, with associate earnings accounted for separately.', route: 'investors#financial-results', keywords: ['revenue', groupEstimates.revenueTrillions.toFixed(1), '2026', 'estimates', 'financials', 'income', 'performance'] },
  { id: 'fin-ratings', title: 'Credit Ratings (BB- / Ba3)', category: 'Financials', description: 'Fitch, S&P, and Moody\'s stable and positive outlook credit ratings.', route: 'investors#market-performance', keywords: ['credit rating', 'fitch', 's&p', 'moodys', 'bb-', 'ba3', 'ratings'] },
  { id: 'fin-assets', title: 'Historical Group Assets: ₦34.3 Trillion', category: 'Financials', description: 'Existing legacy portfolio asset figure. An updated asset total requires the investment carrying value and acquisition funding.', route: 'investors#historical-results', keywords: ['total assets', '34.3t', 'asset base', 'balance sheet'] },

  { id: 'fin-net-income', title: `FY2026 Estimated Net Income: ₦${groupEstimates.netIncomeTrillions.toFixed(2)} Trillion`, category: 'Financials', description: 'FY2026 net income estimate including the earnings contribution from associate investments.', route: 'investors#financial-results', keywords: ['profit', 'net income', 'estimates', 'earnings'] },
  { id: 'fin-baseline', title: `FY2025 Revenue: ₦${historicalFinancials.revenueTrillions.toFixed(1)} Trillion`, category: 'Financials', description: 'Archived FY2025 results.', route: 'investors#historical-results', keywords: ['2025', 'historical', 'audited', 'revenue', 'baseline'] },

  // News Items
  ...[featuredStory, ...allUpdates].map(story => ({
    id: story.id,
    title: story.title,
    category: 'News' as const,
    description: story.summary,
    route: `newsroom/${story.id}`,
    keywords: [story.category],
  })),
  { id: 'financial-reports', title: 'Reports & disclosures', category: 'Financials', description: 'Annual reports, financial results, and governance documents.', route: 'investors#reports', keywords: ['financial reports', 'annual report', 'disclosures', 'investor documents'] },
];

export default function Header({ currentPage, onNavigate }: HeaderProps) {
  const [panel, setPanel] = useState<'menu' | 'search' | null>(null);
  const [query, setQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 32);
  const pendingDestination = useRef<string | null>(null);
  const openingControl = useRef<HTMLElement | null>(null);
  const searchInput = useRef<HTMLInputElement>(null);
  const navItems = [['home', 'Home'], ['about', 'The group'], ['portfolio', 'Our investments'], ['investors', 'Investors'], ['leadership', 'Leadership'], ['newsroom', 'Newsroom']];

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 32);
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, [currentPage]);

  useEffect(() => {
    const shortcut = (event: KeyboardEvent) => {
      if (!(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k' || panel === 'menu') return;
      event.preventDefault();
      if (!panel) openingControl.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setPanel(panel ? null : 'search');
    };
    window.addEventListener('keydown', shortcut);
    return () => window.removeEventListener('keydown', shortcut);
  }, [panel]);

  const term = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!term) return SEARCH_INDEX.filter(item => item.category === 'Page' && item.route !== 'home').slice(0, 5);
    const words = term.split(/\s+/);
    return SEARCH_INDEX.flatMap(item => {
      const title = item.title.toLowerCase();
      const keywords = item.keywords.join(' ').toLowerCase();
      const details = `${item.category} ${item.description}`.toLowerCase();
      const matches = words.map(word => title.includes(word) ? 3 : keywords.includes(word) ? 2 : details.includes(word) ? 1 : 0);
      if (matches.includes(0)) return [];
      const score = matches.reduce<number>((sum, match) => sum + match, 0) + (title.includes(term) ? 5 : 0);
      return [{ item, score }];
    }).sort((a, b) => b.score - a.score).map(({ item }) => item);
  }, [term]);

  function openPanel(nextPanel: 'menu' | 'search', control: HTMLElement) {
    openingControl.current = control;
    setPanel(nextPanel);
  }

  function chooseDestination(destination: string) {
    pendingDestination.current = destination;
    setPanel(null);
  }

  function restoreFocus(event: Event) {
    event.preventDefault();
    const destination = pendingDestination.current;
    pendingDestination.current = null;
    setQuery('');
    if (destination) onNavigate(destination);
    else openingControl.current?.focus();
  }

  const headerClass = currentPage === 'home' && !isScrolled ? 'site-header site-header--over-hero' : 'site-header';

  return (
    <>
      <header className={headerClass}>
        <div className="site-container header-inner">
          <SiteLink page="home" onNavigate={onNavigate} className="wordmark" aria-label="Danhassan & Co. home">
            DANHASSAN <span>&</span> CO<span className="brand-period">.</span>
          </SiteLink>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navItems.map(([page, label]) => (
              <SiteLink key={page} page={page} onNavigate={onNavigate} aria-current={currentPage === page ? 'page' : undefined}>{label}</SiteLink>
            ))}
          </nav>
          <div className="header-actions">
            <button className="icon-button" aria-label="Search the website" aria-haspopup="dialog" onClick={event => openPanel('search', event.currentTarget)}><Search size={18} /></button>
            <SiteLink page="contact" onNavigate={onNavigate} className="header-contact" aria-current={currentPage === 'contact' ? 'page' : undefined}>Let’s talk <ArrowUpRight size={16} /></SiteLink>
            <button className="icon-button menu-toggle" aria-label="Open navigation menu" aria-haspopup="dialog" aria-expanded={panel === 'menu'} onClick={event => openPanel('menu', event.currentTarget)}><Menu size={23} /></button>
          </div>
        </div>
      </header>
      <Dialog open={panel === 'menu'} onOpenChange={open => { if (!open) setPanel(null); }}>
        <DialogContent className="navigation-dialog" onCloseAutoFocus={restoreFocus}>
          <DialogTitle>Explore Danhassan & Co.</DialogTitle>
          <DialogDescription>Invested in Africa’s future.</DialogDescription>
          <nav aria-label="Mobile navigation">
            {[...navItems, ['contact', 'Contact us']].map(([page, label], index) => (
              <SiteLink key={page} page={page} onNavigate={chooseDestination} aria-current={currentPage === page ? 'page' : undefined}>
                <span aria-hidden="true">0{index + 1}</span>{label}<ArrowUpRight size={20} aria-hidden="true" />
              </SiteLink>
            ))}
          </nav>
        </DialogContent>
      </Dialog>
      <Dialog open={panel === 'search'} onOpenChange={open => { if (!open) setPanel(null); }}>
        <DialogContent className="search-dialog" onCloseAutoFocus={restoreFocus}>
          <DialogTitle>Search Danhassan & Co.</DialogTitle>
          <DialogDescription>Find businesses, announcements, and investor information.</DialogDescription>
          <form className="search-field" role="search" onSubmit={event => {
            event.preventDefault();
            if (term && results[0]) chooseDestination(results[0].route);
          }}>
            <Search size={19} aria-hidden="true" />
            <input ref={searchInput} aria-label="Search Danhassan" placeholder="Try ‘energy’ or ‘financial reports’" value={query} onChange={event => setQuery(event.target.value)} />
            {query && <button type="button" className="icon-button" aria-label="Clear search" onClick={() => { setQuery(''); searchInput.current?.focus(); }}><X size={18} /></button>}
          </form>
          <p className="search-summary" role="status">
            {term ? `${results.length} ${results.length === 1 ? 'result' : 'results'}` : 'Suggested destinations'}
          </p>
          <div className="search-results">
            {results.length ? results.map(item => (
              <SiteLink key={item.id} page={item.route} onNavigate={chooseDestination}>
                <span><small>{item.category}</small><strong>{item.title}</strong><span>{item.description}</span></span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </SiteLink>
            )) : <p className="search-empty">No matches for “{query}”. Try a sector name or <SiteLink page="contact" onNavigate={chooseDestination}>contact our team</SiteLink>.</p>}
          </div>
          <p className="search-hint">Enter opens the first match · Esc closes search</p>
        </DialogContent>
      </Dialog>
    </>
  );
}
