import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Portfolio from './pages/Portfolio';
import Leadership from './pages/Leadership';
import Investors from './pages/Investors';
import Contact from './pages/Contact';
import Newsroom from './pages/Newsroom';
import NewsArticle from './pages/NewsArticle';
import InvestmentDetail from './pages/InvestmentDetail';
import { getStoryById } from './data/news';

const pages = { home: Home, about: About, portfolio: Portfolio, investment: InvestmentDetail, leadership: Leadership, investors: Investors, contact: Contact, newsroom: Newsroom, article: NewsArticle };
type Page = keyof typeof pages;
const titles: Record<Page, string> = { home: 'Invested in Africa’s future', about: 'Corporate profile', portfolio: 'Our investments', investment: 'Investment profile', leadership: 'Our leadership', investors: 'Investor relations', contact: 'Contact us', newsroom: 'Newsroom', article: 'Newsroom' };
// Subsidiary sites are separate apps switched in main.tsx; navigating to
// them is a full page load rather than an in-app route change.
const subSites = ['harbor', 'rim', 'sae'];
function isPage(page: string): page is Page {
  return Object.prototype.hasOwnProperty.call(pages, page);
}

function getLocation() {
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const investmentMatch = path.match(/^investment\/([a-z0-9-]+)$/);
  const articleMatch = path.match(/^newsroom\/([a-z0-9-]+)$/);
  const page = investmentMatch ? 'investment' as Page : articleMatch ? 'article' as Page : isPage(path) ? path : 'home' as Page;
  return { page, section: investmentMatch?.[1] ?? articleMatch?.[1] ?? '', hash: window.location.hash };
}
export default function App() {
  const [location, setLocation] = useState(getLocation);
  const { page: currentPage, hash } = location;
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);
  useEffect(() => {
    const onPopState = () => setLocation(getLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);
  useLayoutEffect(() => {
    const story = currentPage === 'article' ? getStoryById(location.section) : undefined;
    document.title = `${story ? story.title : titles[currentPage]} | Danhassan & Co.`;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      if (target instanceof HTMLDetailsElement) target.open = true;
      if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: 'instant' });
    } else if (!firstRender.current) {
      mainRef.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    firstRender.current = false;
  }, [location, currentPage, hash]);
  const onNavigate = (destination: string) => {
    const [page, fragment] = destination.split('#', 2);
    if (subSites.includes(page)) {
      window.location.assign(`/${page}`);
      return;
    }
    const investmentMatch = page.match(/^investment\/([a-z0-9-]+)$/);
    const articleMatch = page.match(/^newsroom\/([a-z0-9-]+)$/);
    if (!isPage(page) && !investmentMatch && !articleMatch) return;
    const nextHash = fragment ? `#${fragment}` : '';
    const nextPage = investmentMatch ? 'investment' : articleMatch ? 'article' : page;
    const url = investmentMatch ? `/investment/${investmentMatch[1]}${nextHash}` : articleMatch ? `/newsroom/${articleMatch[1]}${nextHash}` : (page === 'home' ? '/' : `/${page}`) + nextHash;
    if (url !== window.location.pathname + window.location.hash) window.history.pushState({}, '', url);
    setLocation({ page: nextPage as Page, section: investmentMatch?.[1] ?? articleMatch?.[1] ?? '', hash: nextHash });
  };
  const PageComponent = pages[currentPage];
  return (
    <div id="top" className={`site page-${currentPage}`}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header currentPage={currentPage === 'article' ? 'newsroom' : currentPage} onNavigate={onNavigate} />
      <main id="main-content" tabIndex={-1} ref={mainRef} key={currentPage}>
        <PageComponent onNavigate={onNavigate} section={currentPage === 'investment' || currentPage === 'article' ? location.section : hash.slice(1)} />
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
