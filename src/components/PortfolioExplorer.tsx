import { useState } from 'react';
import { portfolioHoldings } from '../data/portfolioExplorer';
import { PageLink, type CorporatePageProps } from './CorporateLayout';

const colours = ['#203b51', '#52798a', '#819d87', '#b18a58', '#76668a', '#648774', '#5368a0'];
const money = (value: number) => `₦${value.toFixed(2)}T`;

export default function PortfolioExplorer({ onNavigate }: CorporatePageProps) {
  const [metric, setMetric] = useState<'income' | 'revenue'>('income');
  const [selected, setSelected] = useState(0);
  const total = portfolioHoldings.reduce((sum, holding) => sum + holding[metric], 0);
  const active = portfolioHoldings[selected];
  return <section className="portfolio-explorer" id="portfolio-explorer">
    <div className="site-container">
      <div className="explorer-heading"><div><p className="explorer-kicker">Portfolio analysis</p><h2>Explore the portfolio.</h2></div>
        <p>Compare the contribution and ownership of each holding in the FY2026 outlook.</p></div>
      <div className="explorer-controls" role="group" aria-label="Select financial measure">
        <button aria-pressed={metric === 'income'} onClick={() => setMetric('income')}>Net income</button>
        <button aria-pressed={metric === 'revenue'} onClick={() => setMetric('revenue')}>Revenue</button>
      </div>
      {metric === 'revenue' && <p className="explorer-revenue-note">Revenue reflects consolidated businesses only.</p>}
      <div className="explorer-chart">
        <div className="explorer-total"><span>Group {metric} estimate</span><strong>{money(total)}</strong></div>
        <div className="explorer-split">
          {['Listed', 'Private'].map(label => {
            const contribution = portfolioHoldings.filter(h => label === 'Listed' ? h.listing === 'Listed' : h.listing !== 'Listed').reduce((sum, h) => sum + h[metric], 0);
            return <span key={label}>{label} <strong>{total ? (contribution / total * 100).toFixed(1) : '0'}%</strong></span>;
          })}
        </div>
        <div className="explorer-bar" aria-hidden="true">{portfolioHoldings.map((holding, i) =>
          <span key={holding.id} style={{ flex: holding[metric], background: colours[i] }} />)}</div>
        <div className="explorer-list" role="group" aria-label="Select a holding">
          {portfolioHoldings.map((holding, i) => <button key={holding.id} aria-pressed={selected === i} onClick={() => setSelected(i)}>
            <span className="explorer-dot" style={{ background: colours[i] }} /><span>{holding.name}</span>
            <strong>{metric === 'revenue' && holding.revenue === 0 ? 'Not consolidated' : `${total ? (holding[metric] / total * 100).toFixed(1) : '0'}%`}</strong>
          </button>)}
        </div>
        <div className="explorer-detail" aria-live="polite">
          <p className="explorer-kicker">Holding details</p><h3>{active.name}</h3><p>{active.description}</p>
          <dl><div><dt>Ownership</dt><dd>{active.ownership}</dd></div><div><dt>Structure</dt><dd>{active.listing}</dd></div>
            <div><dt>{metric === 'income' ? 'Net income contribution' : 'Consolidated revenue'}</dt><dd>{metric === 'revenue' && active.revenue === 0 ? 'Not consolidated' : money(active[metric])}</dd></div></dl>
          <PageLink page={`portfolio#${active.id}`} onNavigate={onNavigate}>View business</PageLink>
        </div>
      </div>
    </div>
  </section>;
}
