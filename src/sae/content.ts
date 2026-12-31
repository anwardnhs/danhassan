import gridHero from "../images/sae-grid.jpg";
import solarAerial from "../images/solar.jpg";
import solarArray from "../images/sae-solar.jpg";
import windDawn from "../images/sae-wind.jpg";
import hydroDam from "../images/dam.jpg";
import thermalPlant from "../images/powerplant.jpg";
import substation from "../images/saep.jpg";
import peopleImg from "../images/people.jpg";
import obiPortrait from "../images/obi.png";

export const saeMedia = {
  gridHero,
  solarAerial,
  solarArray,
  windDawn,
  hydroDam,
  thermalPlant,
  substation,
  peopleImg,
  obiPortrait,
};

export const saeKeyFigures = [
  {
    value: "3,400+",
    unit: "MW",
    label: "Operational & contracted capacity",
    detail: "Balanced across gas-fired baseload, hydro, and utility solar.",
  },
  {
    value: "97.8",
    unit: "%",
    label: "Fleet commercial availability",
    detail: "Disciplined outage planning and preventive turbine maintenance.",
  },
  {
    value: "34",
    unit: "%",
    label: "Low-carbon generation share",
    detail: "Hydropower, utility-scale solar, and emerging wind capacity.",
  },
  {
    value: "2005",
    unit: "",
    label: "Established in Lagos",
    detail: "A Danhassan & Co. company built for multi-decade reliability.",
  },
];

export const saeGenerationMix = [
  { label: "Combined-cycle thermal", share: 66, color: "#1C3144", note: "Firm baseload & peak dispatch" },
  { label: "Hydropower", share: 20, color: "#596F62", note: "Renewable baseload & water stewardship" },
  { label: "Utility solar PV", share: 10, color: "#7EA16B", note: "Daytime load & industrial captive parks" },
  { label: "Wind & storage", share: 4, color: "#C3D898", note: "Grid balancing & pilot hybrid corridors" },
];

export const saeOperations = [
  {
    id: "thermal",
    tag: "Baseload",
    accent: "burgundy" as const,
    name: "Combined-cycle thermal",
    headline: "Firm megawatts when industry cannot wait.",
    image: thermalPlant,
    alt: "Illuminated combined-cycle gas turbine power plant at twilight",
    summary:
      "High-efficiency gas-fired generation anchoring industrial estates, commercial corridors, and grid stability around the clock.",
    description:
      "Modern African economies run on predictable frequency and uninterrupted voltage. Our combined-cycle gas plants convert domestic fuel into dependable baseload power at lower heat rates than legacy open-cycle stations, providing the spinning reserve that makes wider renewable integration possible.",
    specs: [
      ["Grid role", "Baseload & fast-ramping peak"],
      ["Technology", "Combined-cycle gas turbines (CCGT)"],
      ["Primary off-takers", "National grid & industrial clusters"],
      ["Operating focus", "Heat-rate efficiency & emissions control"],
    ],
  },
  {
    id: "hydro",
    tag: "Renewable baseload",
    accent: "granite" as const,
    name: "Hydropower",
    headline: "Clean power shaped by watershed discipline.",
    image: hydroDam,
    alt: "Hydroelectric dam and spillway reflected in calm water framed by green hills",
    summary:
      "River-based hydroelectric assets delivering multi-decade, zero-fuel electricity alongside responsible water management.",
    description:
      "Hydropower remains one of the most resilient sources of utility-scale clean energy on the continent. We manage reservoir dispatch, turbine refurbishment, and downstream river flows in close coordination with basin authorities and neighbouring communities.",
    specs: [
      ["Grid role", "Dispatchable renewable baseload"],
      ["Asset profile", "Run-of-river & reservoir stations"],
      ["Asset horizon", "50+ year structural service life"],
      ["Stewardship", "Watershed & downstream flow monitoring"],
    ],
  },
  {
    id: "solar",
    tag: "Utility solar",
    accent: "sage" as const,
    name: "Solar generation",
    headline: "Utility-scale solar built for daytime demand.",
    image: solarAerial,
    alt: "Aerial view of utility-scale solar photovoltaic arrays across green fields",
    summary:
      "Ground-mounted solar farms serving regional grids, commercial hubs, and dedicated industrial off-take agreements.",
    description:
      "With high solar irradiance across West Africa, utility-scale photovoltaics have moved from pilot projects to core cost-competitive generation. We pair solar arrays with smart inverters and dedicated feeder lines to offset peak daytime thermal fuel burn.",
    specs: [
      ["Grid role", "Daytime peak & fuel-displacement power"],
      ["Configuration", "Single-axis tracking & fixed-tilt PV"],
      ["Contract model", "Long-term corporate & utility PPAs"],
      ["Pairing", "Co-located substations & BESS-ready pads"],
    ],
  },
  {
    id: "wind",
    tag: "Transition",
    accent: "tea" as const,
    name: "Wind & hybrid storage",
    headline: "Complementary power beyond daylight hours.",
    image: windDawn,
    alt: "Utility wind turbines silhouetted against a golden sunrise sky",
    summary:
      "Coastal and highland wind assessment paired with battery energy storage systems to smooth variability and extend clean supply.",
    description:
      "A modern utility does not bet on a single resource. Our development pipeline evaluates wind corridors alongside utility-scale lithium-iron-phosphate battery storage, shifting clean daytime and evening generation directly into peak demand windows.",
    specs: [
      ["Grid role", "Frequency response & peak shifting"],
      ["Pipeline focus", "Hybrid wind-solar-storage corridors"],
      ["Storage role", "Short-duration ramping & voltage support"],
      ["Status", "Phased commercial deployment"],
    ],
  },
  {
    id: "networks",
    tag: "Grid & substations",
    accent: "navy" as const,
    name: "Transmission & substations",
    headline: "Power only counts when it reaches the meter.",
    image: substation,
    alt: "High-voltage electrical transformer and substation switchgear under a clear blue sky",
    summary:
      "High-voltage step-up substations, switchyards, and interconnection corridors linking generation plants reliably to customers.",
    description:
      "Generation capacity means little without robust evacuation. Working alongside group engineering partner Ironwood Engineering Limited, South Atlantic Energy develops and maintains transformer bays, relay protection systems, and dedicated transmission lines that reduce technical losses.",
    specs: [
      ["Voltage class", "132 kV & 330 kV interconnections"],
      ["Core assets", "Step-up transformers & GIS/AIS switchyards"],
      ["Delivery partner", "Ironwood Engineering Limited (EPC)"],
      ["Reliability goal", "N-1 redundancy & fault isolation"],
    ],
  },
];

export const saeTimeline = [
  [
    "2005",
    "Founded for industrial reliability",
    "South Atlantic Energy is established as part of the Danhassan & Co. group to develop dependable electricity generation for West Africa’s growing commercial centres.",
  ],
  [
    "2010",
    "First combined-cycle milestone",
    "Commissioning of core thermal capacity establishes long-term operating standards in plant availability, turbine maintenance, and safe dispatch.",
  ],
  [
    "2015",
    "Hydro & watershed expansion",
    "Acquisition and rehabilitation of hydroelectric capacity introduces zero-fuel baseload generation and formal basin-stewardship programmes.",
  ],
  [
    "2019",
    "High-voltage grid strengthening",
    "Dedicated step-up substations and evacuation lines are upgraded to reduce bottlenecks and deliver cleaner, steadier power to industrial zones.",
  ],
  [
    "2023",
    "Utility-scale solar rollout",
    "First dedicated solar PV arrays enter service alongside corporate off-take agreements, reducing daytime fuel burn and broadening the generation mix.",
  ],
  [
    "2026",
    "Integrated transition platform",
    "Operating as a Danhassan & Co. company across thermal, hydro, solar, storage, and grid networks, focused on affordable, bankable, lower-carbon power.",
  ],
];

export const saeArticles = [
  {
    id: "firm-power-and-renewables",
    category: "Transition",
    date: "14 December 2026",
    readTime: "4 min read",
    image: solarArray,
    alt: "Rows of utility-scale solar panels angled toward the sky under bright clouds",
    title: "Why Africa’s energy transition depends on firm power first.",
    intro:
      "Adding megawatts of solar is only half the engineering challenge. Keeping frequency steady when clouds roll over an industrial estate is the other half.",
    paragraphs: [
      "Across West Africa, public conversation around electricity often frames thermal and renewable generation as rival camps. In a real control room, they solve different problems. Solar delivers low-cost energy during daylight hours; hydropower provides renewable inertia; high-efficiency combined-cycle gas turbines absorb sudden swings in load after sundown.",
      "South Atlantic Energy invests across the full stack because our customers, manufacturers, hospitals, cold chains, and urban utilities, measure performance by uptime, not announcements. Every megawatt of solar we bring online performs better when backed by fast-ramping capacity and disciplined substation protection.",
      "Over the next decade, falling battery storage costs will allow hybrid solar-plus-storage sites to carry a larger share of evening demand. Until then, pairing pragmatic gas-fired reliability with aggressive clean-generation buildout remains the fastest, most affordable path to industrial growth.",
    ],
  },
  {
    id: "substation-economics",
    category: "Grid",
    date: "02 November 2026",
    readTime: "5 min read",
    image: gridHero,
    alt: "High-voltage transmission towers stretching toward the horizon at dusk",
    title: "The overlooked economics of substations and line losses.",
    intro:
      "Before building the next greenfield plant, strengthening transformers, protection relays, and evacuation corridors unlocks power already paid for.",
    paragraphs: [
      "A generation station operating at 98% mechanical availability can still under-deliver if the switchyard connecting it to load is congested or poorly protected. Technical losses, tripped feeders, and transformer derating quietly erode the return on every naira invested in turbines and panels.",
      "Our engineering teams treat interconnection infrastructure as a first-class asset, not an afterthought. Regular dissolved-gas analysis on power transformers, automated fault-clearing schemes, and coordinated outage windows keep megawatts flowing efficiently from generator busbar to customer substation.",
      "Working alongside Ironwood Engineering Limited, we build grid upgrades designed to survive harsh coastal humidity, peak seasonal heat, and rapid urban expansion.",
    ],
  },
  {
    id: "industrial-ppa-model",
    category: "Generation",
    date: "18 October 2026",
    readTime: "4 min read",
    image: hydroDam,
    alt: "Hydroelectric dam with clear reflections in the reservoir below",
    title: "Designing long-term power agreements that actually hold.",
    intro:
      "Bankable energy infrastructure starts with realistic tariffs, aligned incentives, and transparent operational reporting.",
    paragraphs: [
      "Electricity projects are multi-decade commitments. A power purchase agreement that looks attractive in a spreadsheet fails quickly if it ignores currency volatility, seasonal hydrology, fuel-supply logistics, or maintenance reserves.",
      "At South Atlantic Energy, commercial structuring happens alongside engineering due diligence. We match asset technology to real customer load profiles, pairing steady hydro and thermal baseload with daytime solar, so off-takers achieve lower blended energy costs than self-generation.",
      "As a Danhassan & Co. company, we take the long view on capital stewardship: protecting asset integrity through market cycles and earning customer trust one billing period at a time.",
    ],
  },
];

export const saeCommitments = [
  {
    title: "Safety & zero-harm operations",
    summary:
      "High-voltage systems and rotating machinery leave zero margin for shortcuts. Every site operates under strict lock-out/tag-out, permit-to-work, and contractor safety protocols.",
    policy:
      "All South Atlantic Energy stations and construction partners operate under unified HSE standards audited quarterly. Every technician, engineer, and contractor holds stop-work authority when conditions fall below safe thresholds. Near-misses are logged, reviewed, and shared across the entire fleet within 48 hours.",
  },
  {
    title: "Disciplined decarbonisation",
    summary:
      "We lower portfolio emissions intensity year over year by modernising thermal heat rates, protecting hydro assets, and expanding utility-scale solar and storage.",
    policy:
      "Rather than promising overnight exits that compromise grid reliability, SAE publishes pragmatic intensity targets focused on measurable engineering upgrades: waste-heat recovery on gas turbines, methane-leak detection on fuel headers, zero-fuel hydro rehabilitation, and disciplined solar-plus-storage deployment.",
  },
  {
    title: "Host communities & watersheds",
    summary:
      "Power stations and transmission corridors share space with real communities. We prioritise local employment, technical apprenticeships, and transparent land stewardship.",
    policy:
      "Every operating site maintains an active community liaison desk and annual skills-development commitments for local technicians and welders. At hydro stations, reservoir releases and fish-passage safeguards are managed in consultation with basin authorities and downstream agricultural users.",
  },
  {
    title: "Governance & transparent reporting",
    summary:
      "As a Danhassan & Co. company, our board balances technical engineering judgement with independent audit, risk, and compliance oversight.",
    policy:
      "Financial controls, procurement tendering, and environmental monitoring follow clear delegated authorities reviewed by the Board Audit & Risk Committee. Related-party transactions, including EPC contracts with sister company Ironwood Engineering Limited, are conducted on arm’s-length commercial terms.",
  },
];

export const saeBoard = [
  {
    name: "Dr. Kola Adeyemi",
    role: "Chairman of the Board",
    bio: "Dr. Adeyemi spent more than 30 years in power and infrastructure. He previously led a regional electricity utility before joining Danhassan & Co., where he served as Group Executive Director, Infrastructure and oversaw the development of the group’s power investments.",
    appointments: "Since retiring from executive service at Danhassan & Co., he has chaired the SAE Board and served on its Strategy Committee. He also previously served on the board of a West African infrastructure development fund.",
  },
  {
    name: "Engr. Dr. Obi Maduka",
    role: "Group Managing Director & CEO",
    bio: "Dr. Maduka began his career in power station engineering before moving into plant management and group operations. He joined SAE after leading the expansion programme of a regional generation business, overseeing the commissioning of new thermal capacity.",
    appointments: "Leads SAE’s executive management team and serves on the boards of Atlantic Generation Company Limited and SATCO.",
  },
  {
    name: "Adaeze Okonkwo",
    role: "Executive Director, Finance",
    bio: "Okonkwo has held senior finance roles in infrastructure lending and power project development. Before joining SAE, she led project financing and treasury for an independent power producer, working with lenders on long-term debt and capital programmes.",
    appointments: "Serves as SAE’s Chief Financial Officer and oversees financial reporting, treasury and capital allocation. She sits on the finance committees of SAE’s operating companies.",
  },
  {
    name: "Engr. Tunde Balogun",
    role: "Executive Director, Operations",
    bio: "Balogun trained as a mechanical engineer and spent his early career in station maintenance and commissioning. He later managed a multi-plant generation portfolio, with responsibility for outage planning, performance improvement and operating standards.",
    appointments: "Serves as Chief Operating Officer and Managing Director & CEO of Atlantic Generation Company Limited. He brings operating reports to the Board’s Technical & Safety Committee.",
  },
  {
    name: "Anwar Alhassan",
    role: "Non-Executive Director",
    bio: "Alhassan is Group Chief Executive Officer of Danhassan & Co., where he has led investments in infrastructure, power and industrial businesses. Over more than two decades, his work has covered project development, acquisitions and the management of long-term industrial investments across Africa.",
    appointments: "Represents Danhassan & Co. on the SAE Board and contributes to strategy and capital allocation discussions. His group responsibilities include oversight of investments in energy and infrastructure.",
  },
  {
    name: "Ibrahim Danjuma",
    role: "Non-Executive Director",
    bio: "Danjuma built his career in natural gas supply and industrial logistics. After leading commercial operations for a regional gas distributor, he joined Danhassan & Co. as Director of Industrial Operations, overseeing fuel supply arrangements and commercial partnerships across the group’s industrial businesses.",
    appointments: "A former Danhassan executive, he now serves as a Non-Executive Director of SAE and sits on its Strategy Committee. His experience informs the Board’s review of fuel markets, supply contracts and commercial risk.",
  },
  {
    name: "Dr. Amina Sule",
    role: "Independent Non-Executive Director",
    bio: "Dr. Sule is a corporate lawyer and governance adviser with experience in utility regulation, public infrastructure and company law. She previously served as general counsel to an infrastructure institution and advised boards on regulatory and governance matters.",
    appointments: "Chairs SAE’s Audit & Risk Committee. Her other governance work includes independent board advisory appointments in financial services and infrastructure.",
  },
  {
    name: "Kwame Mensah",
    role: "Independent Non-Executive Director",
    bio: "Mensah is a power systems engineer with a career in transmission planning and network operations. He previously directed grid development for a regional utility, overseeing substation expansion and the integration of new generation capacity.",
    appointments: "Chairs SAE’s Technical & Safety Committee and advises on grid reliability, engineering standards and operational safety. He has served on the board of a regional engineering institute.",
  },
  {
    name: "Chika Nwosu",
    role: "Independent Non-Executive Director",
    bio: "Nwosu has worked in environmental management and community relations across energy and infrastructure projects. She previously led sustainability programmes for a regional infrastructure developer, including environmental assessments and engagement with host communities.",
    appointments: "Chairs SAE’s Sustainability & Community Committee. Her previous appointments include advisory board work on watershed management and community development.",
  },
];

export const saeExecutives = [
  {
    name: "Engr. Dr. Obi Maduka",
    role: "Group Managing Director & CEO",
    bio: "Maduka began in power station engineering before moving into plant management and generation expansion. He now leads SAE’s strategy and operating portfolio, working with the leadership teams of its generation, transmission, distribution and renewables businesses.",
  },
  {
    name: "Adaeze Okonkwo",
    role: "Chief Financial Officer",
    bio: "Okonkwo built her career in infrastructure lending and power project finance. Before joining SAE she led treasury and financing for an independent producer. She now oversees financial reporting, capital planning and funding for the group’s operating companies.",
  },
  {
    name: "Engr. Tunde Balogun",
    role: "Chief Operating Officer",
    bio: "Balogun trained as a mechanical engineer and worked in station maintenance and commissioning before managing a multi-plant generation portfolio. He oversees fleet performance and operating standards and serves as Managing Director & CEO of Atlantic Generation Company Limited.",
  },
  {
    name: "David Osei",
    role: "Chief Commercial Officer",
    bio: "Osei worked in utility commercial operations and industrial energy sales before joining SAE. He leads commercial relationships with grid and industrial customers, including power purchase agreements and fuel supply arrangements.",
  },
  {
    name: "Engr. Zainab Idris",
    role: "Head of Renewables & Storage",
    bio: "Idris began in electrical engineering and moved into renewable project development. She now leads SAE Renewables, overseeing its solar, wind and storage pipeline from early feasibility through delivery.",
  },
  {
    name: "Amara Eke",
    role: "Chief Sustainability & HSE Officer",
    bio: "Eke has worked in environmental management and safety across power and infrastructure projects. She oversees site safety, environmental monitoring and engagement with communities around SAE’s operating assets.",
  },
  {
    name: "Fatima Bello",
    role: "Chief People Officer",
    bio: "Bello developed her career in workforce planning and organisational development for industrial businesses. At SAE she leads people strategy, technical apprenticeships and succession planning across the operating companies.",
  },
  {
    name: "Rotimi Adebayo",
    role: "General Counsel & Company Secretary",
    bio: "Adebayo previously advised infrastructure businesses on commercial contracts and regulatory matters. He now leads SAE’s legal and company secretarial functions, supporting the Board on governance and the operating companies on licensing and agreements.",
  },
];
