import folakePortrait from "../images/folake.png";

export type HarborProperty = {
  id: string;
  collection: "stay" | "resort" | "live";
  filter: "city" | "resort" | "residential" | "commercial";
  name: string;
  subtitle: string;
  place: string;
  type: string;
  heroImage: string;
  galleryImage: string;
  secondaryImage: string;
  tagline: string;
  summary: string;
  editorial: string[];
  facts: [string, string][];
  highlights: string[];
  rooms?: {
    name: string;
    size: string;
    view: string;
    description: string;
  }[];
  dining?: {
    name: string;
    style: string;
    description: string;
  }[];
};

export const harborMedia = {
  folakePortrait,
  src: (name: string) => `/harbor-assets/${name}-1920.jpg`,
  srcSet: (name: string) =>
    `/harbor-assets/${name}-960.jpg 960w, /harbor-assets/${name}-1920.jpg 1920w`,
};

export const harborProperties: HarborProperty[] = [
  {
    id: "lagos",
    collection: "stay",
    filter: "resort",
    name: "The Harbor Palace",
    subtitle: "Lagos Lagoon",
    place: "Lagos, Nigeria",
    type: "Waterfront hotel",
    heroImage: "palace-estate",
    galleryImage: "palace-arrival",
    secondaryImage: "palace-suite",
    tagline: "On the lagoon, steps from Victoria Island.",
    summary:
      "Lagos’s flagship Harbor address: private jetty arrival, lagoon-facing suites and long dining rooms overlooking the water.",
    editorial: [
      "The Harbor Palace sits directly on the Lagos Lagoon, tucked behind a walled arrival court off Victoria Island. Boats moor at the private jetty; inside, high ceilings and stone floors keep the heat and traffic of the city out.",
      "Rooms face either the water or the inner pool garden. Most guests arrive for a week of meetings and stay for the weekend.",
    ],
    facts: [
      ["Address", "Victoria Island waterfront"],
      ["Arrival", "Private jetty & porte-cochère"],
      ["Events", "Ballroom & five salons"],
      ["Pool", "25-metre lagoon-edge lap pool"],
    ],
    highlights: [
      "Private boat jetty on the Lagos Lagoon",
      "Lagoon-facing balconies across all upper suites",
      "Dedicated diplomatic entrance and floor",
      "25-metre outdoor lap pool and treatment rooms",
      "Grand ballroom for up to 450 seated guests",
      "Ten minutes to Ikoyi and the business district",
    ],
    rooms: [
      {
        name: "Courtyard King",
        size: "52 sq m",
        view: "Pool garden",
        description:
          "Corner daylight, deep soaking tub and a shaded balcony facing the palms.",
      },
      {
        name: "Lagoon Suite",
        size: "96 sq m",
        view: "Lagos Lagoon",
        description:
          "Separate sitting room, dining table for four and wide glazing over the channel.",
      },
      {
        name: "The Palace Residence",
        size: "185 sq m",
        view: "Corner waterfront",
        description:
          "Two bedrooms, full kitchen, private study and butler service for extended stays.",
      },
    ],
    dining: [
      {
        name: "The Veranda",
        style: "All-day dining",
        description:
          "Day-boat fish, open-fire grills and breakfast served on the lagoon edge from 6:30 am.",
      },
      {
        name: "The Bar at the Jetty",
        style: "Afternoon & evening",
        description:
          "Espresso and pastry through midday; classic cocktails at dusk as ferries cross the water.",
      },
    ],
  },
  {
    id: "abuja",
    collection: "stay",
    filter: "city",
    name: "Harbor Abuja",
    subtitle: "Capital Gardens",
    place: "Abuja, Nigeria",
    type: "City hotel",
    heroImage: "abuja-new",
    galleryImage: "lobby",
    secondaryImage: "garden-suite",
    tagline: "Low-rise grounds close to the diplomatic quarter.",
    summary:
      "Set back in walled gardens near the ministries and embassies, built for state visits, board retreats and private dinners.",
    editorial: [
      "Abuja moves to a slower calendar than Lagos, and the hotel matches it. Wide eaves shade every corridor, and the main lawn doubles as a reception terrace once the sun drops.",
      "Security is discreet, meeting rooms sit off a separate driveway, and the pool stays quiet in the mornings.",
    ],
    facts: [
      ["District", "Maitama edge"],
      ["Rooms", "Deluxe rooms & suites"],
      ["Events", "Private wing & main lawn"],
      ["Transfers", "Chauffeured airport cars"],
    ],
    highlights: [
      "Separate entrance for summits and private events",
      "Club lounge with breakfast and evening drinks",
      "Walking loop through mature hillside gardens",
      "Private dining room for up to 24 guests",
      "Spa suites, sauna and 24-hour gym",
      "Forty minutes to Nnamdi Azikiwe Airport",
    ],
    rooms: [
      {
        name: "Garden Deluxe",
        size: "48 sq m",
        view: "South lawn",
        description:
          "Generous work table, walk-in dressing area and limestone bath.",
      },
      {
        name: "Capital Suite",
        size: "88 sq m",
        view: "Abuja hills",
        description:
          "Corner living room built for informal meetings, with full club access.",
      },
    ],
    dining: [
      {
        name: "The Grill Room",
        style: "Wood-fire & cellar",
        description:
          "Dry-aged cuts, suya-spiced lamb and a focused wine list beside the reflecting pool.",
      },
    ],
  },
  {
    id: "nairobi",
    collection: "stay",
    filter: "city",
    name: "Harbor Nairobi",
    subtitle: "Westlands",
    place: "Nairobi, Kenya",
    type: "City hotel",
    heroImage: "abuja",
    galleryImage: "lobby",
    secondaryImage: "suite",
    tagline: "High-altitude light and open garden terraces.",
    summary:
      "A garden hotel on the leafy side of Nairobi, set up for regional business travel and first nights before safari.",
    editorial: [
      "At 1,800 metres, Nairobi earns its outdoor rooms. Every ground-floor salon opens straight onto the lawn, and fireplaces are lit on cool July evenings.",
      "The concierge handles both boardroom logistics and dawn transfers to Wilson Airport.",
    ],
    facts: [
      ["Location", "Westlands garden precinct"],
      ["Climate", "Indoor-outdoor terraces"],
      ["Safari desk", "Wilson Airport transfers"],
      ["Dining", "All-day garden kitchen"],
    ],
    highlights: [
      "Heated outdoor lap pool for cool mornings",
      "Luggage storage and day-rooms for late flights",
      "Four daylight meeting rooms opening to the lawn",
      "Kenyan single-origin coffee bar",
      "Private transfers to Nairobi National Park",
    ],
    rooms: [
      {
        name: "Lawn Room",
        size: "46 sq m",
        view: "Inner gardens",
        description:
          "Timber floors, wool rugs and French doors to a narrow morning balcony.",
      },
      {
        name: "Rift Terrace Suite",
        size: "90 sq m",
        view: "Westlands canopy",
        description:
          "Separate lounge, guest powder room and wide terrace for evening drinks.",
      },
    ],
    dining: [
      {
        name: "Conservatory",
        style: "Seasonal Kenyan",
        description:
          "Rift Valley produce, highland teas and open-grill lunches under glass.",
      },
    ],
  },
  {
    id: "accra",
    collection: "stay",
    filter: "city",
    name: "Harbor Accra",
    subtitle: "Cantonments",
    place: "Accra, Ghana",
    type: "City hotel",
    heroImage: "accra",
    galleryImage: "lobby",
    secondaryImage: "suite",
    tagline: "Low-slung, breezy and ten minutes from the airport.",
    summary:
      "A smaller city hotel in Cantonments with shuttered verandas, local art on the walls and a courtyard that runs late into the night.",
    editorial: [
      "Accra’s best rooms stay open to the breeze. Louvered doors fold back onto deep verandas, and the central courtyard moves easily from morning coffee to dinner under string lights.",
      "Gallery Row, Osu and Kotoka International are all within a short drive.",
    ],
    facts: [
      ["District", "Cantonments"],
      ["Airport", "10 minutes to Kotoka"],
      ["Scale", "Boutique rooms & lofts"],
      ["Rooftop", "Pool & evening bar"],
    ],
    highlights: [
      "Shuttered verandas catching the coastal breeze",
      "Rotating works by Accra-based painters and weavers",
      "Rooftop bar overlooking the embassy canopy",
      "Two intimate boardrooms with garden access",
      "Late checkout for overnight European departures",
    ],
    rooms: [
      {
        name: "Veranda Room",
        size: "45 sq m",
        view: "Courtyard trees",
        description:
          "Crisp cotton linen, teak shelving and wide louvered doors to the balcony.",
      },
      {
        name: "Cantonments Loft",
        size: "84 sq m",
        view: "Treetops",
        description:
          "Double-height sitting room, reading desk and freestanding tub.",
      },
    ],
    dining: [
      {
        name: "No. 4 Courtyard",
        style: "Coastal Ghanaian",
        description:
          "Grilled red snapper, plantain and chilled cocktails beneath mango trees.",
      },
    ],
  },
  {
    id: "cairo",
    collection: "stay",
    filter: "city",
    name: "Harbor Cairo",
    subtitle: "Garden City",
    place: "Cairo, Egypt",
    type: "City hotel",
    heroImage: "cairo",
    galleryImage: "lobby",
    secondaryImage: "lobby",
    tagline: "Pale limestone, cool shade and late Cairo evenings.",
    summary:
      "A measured city hotel off the Nile cornice, built around thick stone walls, high shutters and a roof terrace.",
    editorial: [
      "Cairo rewards shade and proportion. Thick limestone walls hold the midday cool while tall windows open to evening air off the river.",
      "Breakfast runs late, dinners start later, and the library lounge stays open past midnight.",
    ],
    facts: [
      ["Quarter", "Near the Nile cornice"],
      ["Architecture", "Pale limestone courtyard"],
      ["Dining", "Terrace & late-night lounge"],
      ["Meetings", "Boardrooms & salon"],
    ],
    highlights: [
      "Shaded central court with shallow water basin",
      "Rooftop terrace for sunset drinks and dinner",
      "Private cars for museum and Giza departures",
      "Hammam suites and cold plunge pool",
    ],
    rooms: [
      {
        name: "Corniche Suite",
        size: "82 sq m",
        view: "Courtyard & city",
        description:
          "High ceilings, tiled bath and a quiet parlour away from street noise.",
      },
    ],
  },
  {
    id: "addis-ababa",
    collection: "stay",
    filter: "city",
    name: "Harbor Addis Ababa",
    subtitle: "Entoto Foothills",
    place: "Addis Ababa, Ethiopia",
    type: "Highland hotel",
    heroImage: "addis",
    galleryImage: "garden-suite",
    secondaryImage: "lobby",
    tagline: "Above the city, looking toward Entoto.",
    summary:
      "A highland address shaped for diplomatic summits, regional agency stays and crisp mountain mornings.",
    editorial: [
      "At 2,350 metres, light in Addis Ababa is sharp and the evenings turn cool. Stone hearths anchor the lobby, and the garden terrace catches the first sun over the Entoto ridge.",
      "Built close to the diplomatic corridors with quiet, self-contained meeting floors.",
    ],
    facts: [
      ["Elevation", "2,350 m foothills"],
      ["District", "Diplomatic corridor"],
      ["Dining", "Roastery & dining room"],
      ["Events", "Summit-ready floor"],
    ],
    highlights: [
      "Traditional coffee service roasted daily on site",
      "Hearth lounge for cool highland evenings",
      "Direct access to diplomatic and UN precincts",
      "Private dining terrace facing Entoto",
    ],
    rooms: [
      {
        name: "Highland Suite",
        size: "80 sq m",
        view: "Entoto ridge",
        description:
          "Woven wool textiles, heated stone bath and a separate sitting room.",
      },
    ],
  },
  {
    id: "kigali",
    collection: "stay",
    filter: "city",
    name: "Harbor Kigali",
    subtitle: "Nyarutarama",
    place: "Kigali, Rwanda",
    type: "Hillside hotel",
    heroImage: "kigali",
    galleryImage: "garden-suite",
    secondaryImage: "garden-suite",
    tagline: "Set on a quiet ridge across the city.",
    summary:
      "Terraced hillside rooms looking out over Kigali’s green valleys, ten minutes from the convention centre.",
    editorial: [
      "Kigali is a city of long views. The hotel steps down the ridge in low stone terraces so every room looks across the valley lights at night.",
      "Many guests pass through for two nights before heading west to Lake Kivu or north to the volcanoes.",
    ],
    facts: [
      ["Location", "Nyarutarama ridge"],
      ["Scale", "Terraced suites & pool"],
      ["Access", "10 min to convention centre"],
      ["Pairing", "Twin stays with Lake Kivu"],
    ],
    highlights: [
      "Valley-view pool perched along the lower terrace",
      "Direct road link to Harbor Lake Kivu Resort",
      "Open-air breakfast deck facing east",
      "Quiet library lounge for working stays",
    ],
    rooms: [
      {
        name: "Ridge Suite",
        size: "78 sq m",
        view: "Kigali valley",
        description:
          "Corner balcony, volcanic-stone accents and full evening turndown.",
      },
    ],
  },
  {
    id: "marrakech",
    collection: "stay",
    filter: "city",
    name: "Harbor Marrakech",
    subtitle: "Atlas Foothills",
    place: "Marrakech, Morocco",
    type: "Flagship hotel",
    heroImage: "marrakech",
    galleryImage: "lobby",
    secondaryImage: "palace-suite",
    tagline: "180 rooms arranged around ochre walls and olive trees.",
    summary:
      "Our North African flagship: deep arcades, a broad reflecting court and clear winter views of the High Atlas.",
    editorial: [
      "Harbor Marrakech is built at generous scale without losing stillness. A sequence of planted courts breaks the property into smaller gardens, each quiet enough to read in.",
      "Evenings gather around the long pool terrace as the peaks turn pink.",
    ],
    facts: [
      ["Scale", "180 rooms & suites"],
      ["Setting", "Atlas foothills"],
      ["Wellness", "Traditional hammam & pool"],
      ["Events", "Courtyard & grand salon"],
    ],
    highlights: [
      "Central garden court lined with mature olive trees",
      "Full marble hammam and heated indoor-outdoor pool",
      "Three dining rooms from wood-fire grill to tea salon",
      "Twenty minutes to the Medina and Menara Airport",
    ],
    rooms: [
      {
        name: "Atlas Suite",
        size: "88 sq m",
        view: "Olive court & peaks",
        description:
          "Carved plasterwork, zellige bath and a shaded loggia looking south.",
      },
    ],
  },
  {
    id: "kivu",
    collection: "resort",
    filter: "resort",
    name: "Harbor Lake Kivu Resort",
    subtitle: "Lake Kivu",
    place: "Lake Kivu, Rwanda",
    type: "Lakeside resort",
    heroImage: "kivu",
    galleryImage: "garden-suite",
    secondaryImage: "garden-suite",
    tagline: "Hillside villas dropping straight to the water.",
    summary:
      "A low-density lakeside resort with terraced villas, a shoreline pool and morning boat trips across the bay.",
    editorial: [
      "Lake Kivu is calm at dawn and deep blue by noon. Villas follow the natural slope down to the pier, separated by coffee bushes and native trees.",
      "Days are simple: swim, walk the shoreline trail, take the wooden launch out before sunset.",
    ],
    facts: [
      ["Setting", "Eastern shoreline"],
      ["Accommodation", "Terraced lakeside villas"],
      ["Water", "Pier, kayaks & boat launch"],
      ["Arrival", "Road or helicopter pad"],
    ],
    highlights: [
      "Private lakeside pier with wooden launch",
      "Infinity pool aligned to the bay",
      "Hillside walking trails through coffee plots",
      "Outdoor firepit dining beside the water",
    ],
    rooms: [
      {
        name: "Lakeshore Villa",
        size: "105 sq m",
        view: "Lake Kivu",
        description:
          "Timber deck above the reeds, soaking tub and open fireplace.",
      },
    ],
  },
  {
    id: "atlantic",
    collection: "resort",
    filter: "resort",
    name: "Harbor Atlantic Resort",
    subtitle: "West African Coast",
    place: "West African Coast",
    type: "Beach resort",
    heroImage: "atlantic-new",
    galleryImage: "atlantic-new",
    secondaryImage: "garden-suite",
    tagline: "Low-rise villas between the palms and the surf.",
    summary:
      "A coastal resort built for long weekends and family weeks: wide sand, open-air pavilions and private plunge pools.",
    editorial: [
      "Nothing rises above the tree line. Timber boardwalks cross from villa gardens straight onto empty beach, and salt air carries through every room.",
      "Come for a three-day reset or book a pair of oceanfront villas for a family week.",
    ],
    facts: [
      ["Setting", "Direct Atlantic beach"],
      ["Villas", "Garden & oceanfront"],
      ["Dining", "Beach grill & bar"],
      ["Wellness", "Open-air spa pavilion"],
    ],
    highlights: [
      "Private plunge pools in every villa garden",
      "Ocean-facing infinity pool and beach club",
      "Daily boat landings grilled over charcoal",
      "Early-morning yoga deck in the palms",
      "Boat charters along the quiet coast",
    ],
    rooms: [
      {
        name: "Garden Villa",
        size: "110 sq m",
        view: "Palm garden",
        description:
          "Walled courtyard, outdoor rain shower and shaded daybed by the plunge pool.",
      },
      {
        name: "Oceanfront Villa",
        size: "165 sq m",
        view: "Atlantic Ocean",
        description:
          "Front-row deck, outdoor dining table and a dedicated villa host.",
      },
    ],
    dining: [
      {
        name: "Salt & Drift",
        style: "Beach grill",
        description:
          "Whole grilled fish, citrus salads and cold drinks served barefoot on the deck.",
      },
    ],
  },
  {
    id: "casablanca-residences",
    collection: "live",
    filter: "residential",
    name: "HH Residences Casablanca",
    subtitle: "Private Living",
    place: "Casablanca, Morocco",
    type: "Residential community",
    heroImage: "casablanca",
    galleryImage: "residence-view",
    secondaryImage: "lobby",
    tagline: "Courtyard apartments with hotel-grade upkeep.",
    summary:
      "Low-rise private residences arranged around planted courts, underground parking and a dedicated estate team.",
    editorial: [
      "Apartments are sized like proper homes—deep balconies, quiet bedrooms set away from the street, and generous storage throughout.",
      "Shared gardens and facades are maintained by the same operations team that runs our hotels.",
    ],
    facts: [
      ["City", "Casablanca, Morocco"],
      ["Type", "Private apartments"],
      ["Grounds", "Planted inner courts"],
      ["Care", "In-house estate team"],
    ],
    highlights: [
      "Deep shaded balconies on every residence",
      "Secure underground parking and concierge",
      "Landscaped courtyard walking paths",
      "Long-term professional building care",
    ],
  },
  {
    id: "residences",
    collection: "live",
    filter: "residential",
    name: "HH Residences",
    subtitle: "Private Living",
    place: "Abuja, Nigeria",
    type: "Residential community",
    heroImage: "estate-new",
    galleryImage: "residence-view",
    secondaryImage: "lobby",
    tagline: "Quiet streets, proper shade, reliable utilities.",
    summary:
      "Gated townhouses and serviced apartments in Abuja with dedicated power, water and 24-hour estate management.",
    editorial: [
      "Good residential estates are judged five years after handover. Wide setbacks, mature trees and dependable utilities keep daily life straightforward for residents.",
      "Power, water treatment, security and landscaping are managed in-house.",
    ],
    facts: [
      ["City", "Abuja, Nigeria"],
      ["Type", "Townhouses & apartments"],
      ["Utilities", "Dedicated power & water"],
      ["Care", "24-hour estate desk"],
    ],
    highlights: [
      "Townhouses and generous multi-bedroom apartments",
      "Resident clubhouse, lawn and walking paths",
      "24-hour security and concierge desk",
      "Backup power, water treatment and fibre lines",
      "Long-term leasing and ownership options",
    ],
  },
  {
    id: "commercial",
    collection: "live",
    filter: "commercial",
    name: "HH Commercial District",
    subtitle: "Grade-A Workspaces",
    place: "Lagos, Nigeria",
    type: "Commercial district",
    heroImage: "commercial-new",
    galleryImage: "lobby",
    secondaryImage: "lagos",
    tagline: "Daylit offices with serious engineering underneath.",
    summary:
      "Grade-A office buildings, shaded plazas and ground-floor dining in Lagos, held for institutional occupiers.",
    editorial: [
      "Floor plates are wide, column-free and shaded against western sun. Ground floors open to cafés and everyday tenant services instead of dead parking walls.",
      "Resilient power, cooling and maintenance teams keep occupancy high across cycles.",
    ],
    facts: [
      ["City", "Lagos, Nigeria"],
      ["Class", "Grade-A office & retail"],
      ["Tenants", "Corporate & institutional"],
      ["Management", "In-house facilities"],
    ],
    highlights: [
      "Flexible column-free office floor plates",
      "Ground-floor cafés, dining and services",
      "High-speed lifts and structured parking",
      "Backup power, cooling and water plants",
      "Shaded civic plaza at street level",
    ],
  },
];

export const stayProperties = harborProperties.filter(
  (item) => item.collection === "stay" || item.collection === "resort",
);
export const liveProperties = harborProperties.filter(
  (item) => item.collection === "live",
);

export const harborPillars = [
  {
    number: "01",
    title: "Suites & Villas",
    copy: "Large rooms, private balconies and proper separation between sleep and living space.",
  },
  {
    number: "02",
    title: "Dining & Bars",
    copy: "Open-fire kitchens, morning coffee counters and long tables that stay busy late.",
  },
  {
    number: "03",
    title: "Private Events",
    copy: "Ballrooms, garden lawns and self-contained boardroom wings with separate arrivals.",
  },
  {
    number: "04",
    title: "Pools & Wellness",
    copy: "Outdoor lap pools, hammams and quiet treatment rooms open from early morning.",
  },
];

export const developmentStages = [
  [
    "01",
    "Site selection",
    "Acquiring waterfront, city-centre and coastal land we intend to own for decades.",
  ],
  [
    "02",
    "Architecture",
    "Working with architects who build for climate, natural shade and local stone.",
  ],
  [
    "03",
    "Delivery",
    "Direct oversight of engineering, procurement and commissioning across every build.",
  ],
  [
    "04",
    "Operations",
    "Running our own hotels, estates and offices long after opening day.",
  ],
];

export const harborBoard = [
  {
    name: "Alhaji Abdullahi Alhassan, CFR",
    role: "Chairman of the Board",
    bio: "As board chair, Alhaji Abdullahi Alhassan guides the company’s long-term direction and governance. He brings continuity from the Danhassan & Co. group and oversees the board’s work on strategy, accountability and durable growth across hospitality and real estate.",
  },
  {
    name: "Arc. Folake Williams",
    role: "Managing Director & CEO",
    bio: "A long-serving Danhassan & Co. executive, Arc. Folake Williams previously led the group’s real estate division before its carve-out to form Harbor & Hedge. She now oversees the portfolio across development, investment, hotel operations, residential management and commercial asset performance.",
  },
  {
    name: "Femi Ayodeji",
    role: "Non-Executive Director",
    bio: "Femi Ayodeji contributes group-level financial and capital-markets experience to the board. His focus includes financial resilience, capital allocation and clear reporting as Harbor & Hedge grows its property portfolio.",
  },
  {
    name: "Kabiru Mohammed",
    role: "Non-Executive Director",
    bio: "Kabiru Mohammed advises the board on property investment strategy and portfolio construction. He brings attention to asset quality, income durability and disciplined capital allocation across the company’s markets.",
  },
  {
    name: "Nadia Mensah",
    role: "Independent Director",
    bio: "Nadia Mensah brings extensive hospitality operations and guest-experience leadership. She advises on service standards, brand consistency and the operating practices that shape each hotel’s relationship with its guests.",
  },
  {
    name: "Dr. Chinedu Okafor",
    role: "Independent Director",
    bio: "Dr. Chinedu Okafor brings urban planning and architectural expertise to board discussions. His perspective supports thoughtful masterplanning, climate-responsive design and responsible stewardship of land and shared spaces.",
  },
];

