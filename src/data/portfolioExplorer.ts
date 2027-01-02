import { groupEstimates, danhassanRimEarningsTrillions, danhassanBroadStreetEarningsTrillions, danhassanBlacksandEarningsTrillions, danhassanCommonsEarningsTrillions } from './financials';

// Illustrative allocation of the consolidated estimates. RIM is an associate
// and its revenue is excluded from consolidated group revenue.
const coreRevenue = groupEstimates.revenueTrillions;
const coreIncome = groupEstimates.netIncomeTrillions - danhassanRimEarningsTrillions - danhassanBroadStreetEarningsTrillions - danhassanBlacksandEarningsTrillions - danhassanCommonsEarningsTrillions;

export const portfolioHoldings = [
  { id: 'power', name: 'South Atlantic Energy', sector: 'Power', ownership: 'Majority owned', listing: 'Listed', revenue: coreRevenue * .48, income: coreIncome * .46, description: 'Power generation, transmission, distribution and renewable energy through its operating companies.' },
  { id: 'engineering', name: 'Ironwood Engineering', sector: 'Infrastructure & engineering', ownership: '100% owned', listing: 'Private', revenue: coreRevenue * .32, income: coreIncome * .32, description: 'Engineering, procurement and construction for energy, transport and industrial infrastructure.' },
  { id: 'property', name: 'Harbor & Hedge', sector: 'Real estate & property', ownership: 'Majority owned', listing: 'Private', revenue: coreRevenue * .20, income: coreIncome * .22, description: 'Hotels, residences, commercial property, and logistics development and management.' },
  { id: 'rim', name: 'RIM Group', sector: 'Shipping, logistics & retail', ownership: 'Associate investment', listing: 'Private holding company', revenue: 0, income: danhassanRimEarningsTrillions, description: 'An associate investment spanning maritime trade, inland logistics and retail through RIMCO and RIM Retail Plc.' },
  { id: 'blacksand', name: 'Blacksand Plc', sector: 'Oil & gas', ownership: 'Major shareholder', listing: 'Listed associate', revenue: 0, income: danhassanBlacksandEarningsTrillions, description: 'A strategic investment in Blacksand Plc, an energy company with oil and gas production, refining and international trading businesses.' },
  { id: 'broad-street', name: 'Broad Street Financial Group Plc', sector: 'Financial services', ownership: 'Associate investment', listing: 'Listed', revenue: 0, income: danhassanBroadStreetEarningsTrillions, description: 'A strategic investment in banking, capital markets, asset management and insurance.' },
  { id: 'commons', name: 'Commons Plc', sector: 'Technology & digital services', ownership: 'Strategic associate', listing: 'Listed', revenue: 0, income: danhassanCommonsEarningsTrillions, description: 'An investment in an independent African technology group spanning cloud infrastructure, enterprise software, data and digital advisory.' },
];
