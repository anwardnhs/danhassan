import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react';
import { SiteLink, type CorporatePageProps } from './CorporateLayout';

const groups = [
  { title: 'The group', links: [['Corporate profile', 'about'], ['Our leadership', 'leadership#leadership-team'], ['Newsroom', 'newsroom']] },
  { title: 'Our investments', links: [['Power & energy', 'portfolio#power'], ['Infrastructure & engineering', 'portfolio#engineering'], ['Real estate & property', 'portfolio#property'], ['Shipping & logistics', 'portfolio#rim'], ['Integrated energy', 'portfolio#blacksand'], ['Financial services', 'portfolio#lombard'], ['Technology & digital services', 'portfolio#commons']] },
  { title: 'Investor centre', links: [['Investor relations', 'investors'], ['Reports and disclosures', 'investors#reports'], ['Contact us', 'contact']] },
];

export default function Footer({ onNavigate }: CorporatePageProps) {
  return (
    <footer className="site-footer">
      <div className="site-container">
        <div className="footer-top">
          <div className="footer-identity">
          <SiteLink page="home" onNavigate={onNavigate} className="wordmark">
            DANHASSAN <span>&</span> CO<span className="brand-period">.</span>
          </SiteLink>
          </div>
          <SiteLink page="contact#send-enquiry" onNavigate={onNavigate} className="footer-contact">
            Contact our team <ArrowUpRight size={18} aria-hidden="true" />
          </SiteLink>
        </div>
        <div className="footer-grid">
          {groups.map(group => (
            <nav key={group.title} aria-label={group.title} className={group.title === 'Our investments' ? 'footer-investments' : ''}>
              <p className="footer-label">{group.title}</p>
              <div className="footer-links">
              {group.links.map(([label, page]) => (
                <SiteLink key={page} page={page} onNavigate={onNavigate}>{label}</SiteLink>
              ))}
              </div>
            </nav>
          ))}
          <div className="footer-address">
            <p className="footer-label">Head office</p>
            <p>Danhassan House<br />Plot 1275, Central Business District<br />Abuja, Nigeria</p>
            <a href="mailto:info@danhassan.co"><Mail size={15} aria-hidden="true" /> info@danhassan.co</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Danhassan & Co, Plc. All rights reserved.</p>
          <a href="#top" className="footer-back-top">
            Back to top <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
