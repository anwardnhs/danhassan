import { groupEstimates, danhassanRimEarningsTrillions, danhassanLombardEarningsTrillions } from './financials';

// Illustrative allocation of the consolidated estimates. RIM is an associate
// and its revenue is excluded from consolidated group revenue.
const coreRevenue = groupEstimates.revenueTrillions;
const coreIncome = groupEstimates.netIncomeTrillions - danhassanRimEarningsTrillions - danhassanLombardEarningsTrillions;

export const portfolioHoldings = [
  { id: 'power', name: 'South Atlantic Energy', sector: 'Power & energy', ownership: 'Majority owned', listing: 'Listed', revenue: coreRevenue * .48, income: coreIncome * .46, description: 'Power generation, transmission, distribution and renewable energy through its operating companies.' },
  { id: 'engineering', name: 'Ironwood Engineering', sector: 'Infrastructure & engineering', ownership: '100% owned', listing: 'Private', revenue: coreRevenue * .32, income: coreIncome * .32, description: 'Engineering, procurement and construction for energy, transport and industrial infrastructure.' },
  { id: 'property', name: 'Harbor & Hedge', sector: 'Real estate & property', ownership: 'Majority owned', listing: 'Private', revenue: coreRevenue * .20, income: coreIncome * .22, description: 'Commercial, industrial and residential development and property management.' },
  { id: 'rim', name: 'RIM Holdings', sector: 'Shipping, logistics & retail', ownership: 'Associate investment', listing: 'Private holding company', revenue: 0, income: danhassanRimEarningsTrillions, description: 'An associate investment spanning maritime trade, inland logistics and retail through RIMCO and RIM Plc.' },
  { id: 'lombard', name: 'Lombard HoldCo Plc', sector: 'Financial services', ownership: 'Associate investment', listing: 'Listed', revenue: 0, income: danhassanLombardEarningsTrillions, description: 'A strategic investment in banking, capital markets, asset management and insurance.' },
];
