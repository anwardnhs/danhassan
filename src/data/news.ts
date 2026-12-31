import { groupEstimates } from "./financials";

export interface NewsStory {
  id: string;
  category: string;
  date: string;
  title: string;
  summary: string;
  body: string[];
  readTime?: string;
  href?: string;
  linkLabel?: string;
  type?: string;
}

export const featuredStory: NewsStory = {
  id: "broader-outlook-african-commerce",
  category: "Corporate",
  date: "Nov 16, 2026",
  title: "Power, ports and shelves: a broader outlook for African commerce",
  summary:
    "From Kano trading roots to power stations, Lekki and shop shelves, Danhassan argues its businesses belong in one conversation, with gas supply, port queues and the naira named in it.",
  readTime: "3 min read",
  body: [
    "Danhassan & Co. has set out a broader outlook for African commerce, and the phrase is meant literally. The group that began as SB Trading in Kano in 1967 now owns operating businesses that generate electricity, build infrastructure and run hotels, and holds strategic stakes in independent companies that move containers, produce oil and gas, lend money and write software. The public question is whether they add up to more than a list.",
    "On paper the chain is tidy: South Atlantic Energy and Blacksand on energy supply, Ironwood Engineering building plant, Harbor & Hedge owning places to stay and work, RIM Holdings moving goods from port to shelf, Broad Street Financial Group in banking, capital markets and insurance, Commons supplying cloud and data services. In practice the links leak. A gas interruption becomes a Lagos factory on diesel; port congestion becomes empty shelves inland; a weaker naira reprices turbine parts and dollar loans at once.",
    "“People think diversification means you are protected,” said Anwar Alhassan, Chief Executive. “It doesn’t. It means when one part of the economy coughs, you hear it in three businesses instead of one. The advantage is you hear it early.”",
    "That is the honest version of the essentials of progress. These are unglamorous services whose margins are set by regulators, fuel prices and interest rates as much as by management. What Danhassan can control is narrower: maintenance on schedule, warehouses where trucks queue, credit written against cash flow, not connections.",
    "Breadth still has to earn its keep. If power steadies, goods move faster and borrowing cheapens for firms around its assets, the structure works. If not, it is overhead with better stationery.",
  ],
};

export const allUpdates: NewsStory[] = [
  {
    category: "Investor Update",
    date: "Nov 16, 2026",
    id: "fy2026-financial-outlook",
    title: "FY2026 outlook, with the assumptions left in",
    href: "/investors#financial-results",
    linkLabel: "View the financial outlook",
    summary: `The outlook estimates net income of ₦${groupEstimates.netIncomeTrillions.toFixed(2)} trillion and an equity valuation of ₦${groupEstimates.marketCapTrillions.toFixed(1)} trillion. The investor centre includes the model and its assumptions.`,
    type: "Financials",
    body: [
      `Danhassan & Co. has published its financial outlook for the 2026 financial year, estimating net income of ₦${groupEstimates.netIncomeTrillions.toFixed(2)} trillion and an equity valuation of ₦${groupEstimates.marketCapTrillions.toFixed(1)} trillion.`,
      "The total is built, not blended: core businesses in power, engineering and property are shown apart from associate earnings in shipping and retail, oil and gas, financial services and technology. That matters when naira moves and high rates flatter one line while taxing another.",
      "“Don’t start with the headline,” said Femi Ayodeji, Chief Financial Officer. “Start with the gas price, the exchange rate and collections. If you don’t like those three, you won’t like the answer.” The investor-centre model leaves those assumptions visible for exactly that argument.",
      "The test of disciplined capital allocation, the phrase earns its one outing here, is whether maintenance at existing plant ranks ahead of new announcements, and whether the balance sheet can still invest through a bad year.",
    ],
  },
  {
    category: "Corporate",
    date: "Nov 16, 2026",
    id: "rim-holdings-website",
    title: "RIM Holdings puts its trade network online",
    href: "/rim",
    linkLabel: "Visit RIM Holdings",
    summary:
      "RIM’s new site maps the route from coastal shipping and terminals to warehousing, inland freight, wholesale and retail, where delays, and margins, happen.",
    type: "News",
    body: [
      "RIM Holdings has introduced a new corporate website. Alone, that is not news. It matters because RIM has rarely explained itself in one place: shipping, terminals, warehousing, freight, wholesale and retail were each described in their own language.",
      "The site follows a consignment instead. A container leaves a coastal vessel, waits for clearance and a truck, breaks bulk in a warehouse, and ends as shop stock. Each stage names the business responsible and where cost is added. Port congestion and bad roads are not footnotes; on a bad week, they are the chain.",
      "“A trader in Onitsha does not care about our structure,” said Fatai Imrani, Chairman and Chief Executive of RIM Holdings. “He cares whether goods arrive before his money runs out. If the site doesn’t help him judge that, it is a brochure with a search box.”",
      "Leadership, ownership, governance and perspectives on African trade are there too. RIM has now published how it says goods move. Customers will know whether they do.",
    ],
  },
  {
    category: "Corporate",
    date: "Nov 12, 2026",
    id: "fatai-imrani-board",
    title: "Fatai Imrani joins the board",
    summary:
      "The chairman of RIM Holdings, an independent company in which Danhassan is the largest shareholder, becomes a Non-Executive Director, a declared cross-directorship, bringing the port, warehouse and shop floor into the boardroom.",
    type: "News",
    body: [
      "Danhassan & Co. has appointed Fatai Imrani as a Non-Executive Director. He remains Chairman and Chief Executive Officer of RIM Holdings Limited, the independent shipping, logistics and retail company in which Danhassan became the largest shareholder between 2018 and 2020. The seat is a declared cross-directorship: he recuses himself from Danhassan decisions on its RIM stake.",
      "Boards collect the experience they already have, here, energy, infrastructure, property, finance and technology. What was thinner was the unglamorous end of commerce: clearing goods, financing stock, deciding what not to order when the naira has moved again. That is Mr Imrani’s career.",
      "“I will probably be the person asking what a decision does to a truck queue,” he said. “That sounds small until you have paid for a warehouse of goods that cannot move.”",
      "The appointment puts trade at the centre of the group’s outlook, not last in the associate list, without pretending RIM is a subsidiary. Whether it changes anything will show in where capital goes.",
    ],
  },
  {
    category: "Press Release",
    date: "Feb 12, 2026",
    id: "lekki-logistics-hub",
    title: "At Lekki, Harbor & Hedge builds for the port queue",
    summary:
      "Warehousing for tenants who lose money when containers wait: flexible space, dependable power, and room to expand without moving again.",
    type: "News",
    body: [
      "Harbor & Hedge is advancing its Lekki Port logistics hub, warehousing for industrial customers in the port’s hinterland east of Lagos. The logic is unromantic: cargo that clears slowly needs somewhere dry and powered to sit, close enough that the truck leg is not a second delay.",
      "So: space that splits or combines as volumes change, dependable power instead of a generator rota, access planned for loaded trucks, expansion room. Construction inflation has repriced every choice since the first drawings, which is why the build is phased, not announced all at once.",
      "“Hotels taught us service; warehouses teach you minutes,” said Arc Folake Williams, Chief Executive of Harbor & Hedge. “A tenant will forgive plain finishes. He will not forgive a dock door that queues his trucks into the road.”",
      "Formed in 2021 from the real estate division, Harbor & Hedge is moving beyond hotels into industrial property. It will serve Danhassan’s own trade interests too, coordination, or a captive tenant, depending on the rent. Outside tenants staying is the test.",
    ],
  },
  {
    category: "Investor Update",
    date: "Jan 24, 2026",
    id: "fy2025-audited-results",
    title: "FY2025 audited results: cash held up, costs did not",
    summary:
      "Cash flow from power, engineering and property carried the year, with associate earnings behind it, and higher rates and a weaker naira in the footnotes.",
    type: "Financials",
    body: [
      "Danhassan & Co. has released its audited results for 2025. Audited is the operative word: numbers after the arguments with the auditors, not estimates published ahead of them.",
      "Power, engineering and property provided the foundation, with associate earnings behind them. Cash held up better than costs: fuel, spares and borrowing repriced, and collections took more attention than any new project.",
      "“A good year for cash is not an easy year,” said Femi Ayodeji, Chief Financial Officer. “We collected harder, deferred things I would rather not have deferred, and paid more for money. The result is honest. It is not comfortable.”",
      "Full results are in the investor centre. Start with working capital and debt maturities; that is where this group keeps, or loses, its freedom.",
    ],
  },
  {
    category: "ESG",
    date: "Jan 15, 2026",
    id: "green-horizon-impact-report",
    title: "Project Green Horizon: progress, and the slower parts",
    summary:
      "The 2025 report covers emissions intensity, community investment and training, including where efficiency and local hiring moved slower than planned.",
    type: "Report",
    body: [
      "Danhassan & Co. has published the 2025 impact report for Project Green Horizon, its programme for cutting environmental footprint while widening local contribution. Such reports are easy to write badly. This one reports against last year’s measures, so it can be checked.",
      "Underneath: generation burning less gas per megawatt-hour, metering losing less of what is generated, training that counts only if people are still employed locally a year later. Some progressed; some moved slower than intended, and the report says so.",
      "“If a number only ever improves, somebody is choosing the number,” said Dr Rajesh Kumar, Executive Vice President, Operations. “We would rather publish the awkward one and explain the maintenance backlog behind it.”",
      "Reporting alongside financial results is the point: emissions and training compete for the same cash as debt service. Pretending otherwise makes decoration.",
    ],
  },
  {
    category: "Corporate",
    date: "Dec 12, 2025",
    id: "gas-to-power-partnership",
    title: "Sahara Meridian Energy gas-to-power partnership targets 400 MW",
    summary:
      "A joint venture with Sahara Meridian Energy, an independent West African gas producer, targets 400 MW, and, more to the point, gas that arrives when turbines need it.",
    type: "News",
    body: [
      "South Atlantic Energy and Blacksand have announced a gas-to-power joint venture with Sahara Meridian Energy, an independent West African gas producer with upstream and midstream interests in the Niger Delta and Gulf of Guinea, targeting 400 MW of new capacity and steadier gas supply in Nigeria. Capacity is the headline; supply is the story. Plants here have had turbines ready and no gas, nameplate megawatts, actual darkness.",
      "Aligning delivery, pressure and payment should flag shortfalls weeks ahead, not at the plant gate. It abolishes nothing: pipelines are vandalised, fields close, and a tariff below gas cost eventually stops gas moving.",
      "“Four hundred megawatts on a slide is easy,” said Engr Dr Obi Maduka, Chief Executive of South Atlantic Energy. “Four hundred at 7 p.m. in August, when everybody switches everything on, that is the job.”",
      "The capacity is aimed at factories budgeting for diesel. The evidence will be boring: fewer forced outages, published on time.",
    ],
  },
  {
    category: "Press Release",
    date: "Sep 20, 2025",
    id: "rwanda-grid-solutions",
    title: "Rwanda grid stake completed, losses first on the list",
    summary:
      "The investment covers Kigali and four provinces, where metering, fault detection and cutting losses matter more than new generation.",
    type: "News",
    body: [
      "A strategic stake in Rwanda Grid Solutions has been completed, supporting grid modernisation across Kigali and four provinces. Danhassan learned distribution in Nigeria, where losses between generation and meter, the ATC&C problem, can swallow a network’s economics.",
      "The work is unglamorous: meters that report without a visit, feeders that flag faults early, data clear enough to plan maintenance. It decides whether generated electricity is paid for.",
      "“People ask about the smart part,” said Kabiru Mohammed, Chief Investment Officer. “It is knowing, feeder by feeder, where the energy went. Until then you are arguing from estimates.”",
      "Currency and regulatory risk remain, plus pressure to promise connections faster than wires allow. In Rwanda, the wires are now partly Danhassan’s problem.",
    ],
  },
  {
    category: "Investor Update",
    date: "Jun 30, 2025",
    id: "eurobond-issuance",
    title: "$500M Eurobond priced, at a price",
    summary:
      "The $500M issuance funds expansion and rehabilitation, and leaves dollar debt to service from largely naira earnings. That is the part to watch.",
    type: "Financials",
    body: [
      "Danhassan & Co. has priced a $500 million Eurobond. Priced means investors agreed to lend at a stated yield, not that it was cheap: African issuers still pay heavily for currency risk.",
      "Proceeds fund expansion and mostly rehabilitation of plant, property and logistics assets, usually the better buy, and the harder announcement.",
      "“Borrowing in dollars against naira earnings is a decision you keep making every quarter,” said Femi Ayodeji, Chief Financial Officer. “We will be judged on whether cash shows up before the coupons do.”",
      "Deployment is phased. Patient capital here is not a slogan; a dollar maturity schedule forces it.",
    ],
  },
  {
    category: "Corporate",
    date: "Feb 18, 2025",
    id: "southern-nigeria-thermal-plant",
    title: "200 MW thermal plant awarded in southern Nigeria",
    summary:
      "Baseload capacity for a south where factories still budget for diesel, provided gas, transmission and payment keep pace with construction.",
    type: "News",
    body: [
      "A 200 MW thermal plant in southern Nigeria has been awarded, adding baseload to the regional grid: the steady floor a system rests on, which lets a factory plan a shift without pricing in a generator.",
      "An award is the start of the argument: gas on schedule, transmission for its output, construction costs surviving a moving exchange rate, a market that pays. Each has stranded Nigerian capacity before.",
      "“Building it is the part we know,” said Engr Bayo Adetunji, Chief Executive of Ironwood Engineering. “Keeping it running, spares on the shelf, people trained before handover, is where plants are won or lost.”",
      "Southern industry will judge it simply: by whether the diesel budget shrinks.",
    ],
  },
];

export const allStories: NewsStory[] = [featuredStory, ...allUpdates];

export function getStoryById(id: string): NewsStory | undefined {
  return allStories.find((story) => story.id === id);
}

export const categories = [
  "All",
  "Press Release",
  "Investor Update",
  "ESG",
  "Corporate",
];
