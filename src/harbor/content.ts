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
      "Come to The Harbor Palace for a lagoon-side stay without leaving Victoria Island. There are 240 rooms and suites, a private jetty, a 25-metre pool and space for celebrations of up to 450 guests.",
    editorial: [
      "Arrive by car or come across the lagoon by boat. Spend the afternoon by the pool, then take dinner at The Veranda while ferries cross the channel. For a celebration or a week of meetings, five salons and the ballroom are close at hand.",
      "Upper-floor suites look out over the water, while courtyard rooms face the pool garden. The Bar at the Jetty is an easy place to pause for coffee or a drink at sunset.",
    ],
    facts: [
      ["Rooms", "240 rooms & suites"],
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
      "Stay close to Abuja’s ministries and diplomatic quarter, with room to slow down when the day is done. Harbor Abuja has 176 rooms and suites, garden grounds, a club lounge and a private event wing.",
    editorial: [
      "Start the morning with breakfast in the club lounge or a walk around the lawn. After meetings, the spa, gym and quiet pool offer an easy change of pace. The separate event entrance keeps receptions apart from the guest arrival.",
      "Nnamdi Azikiwe International Airport is usually about 40 minutes away by car. The concierge can arrange a transfer before you arrive.",
    ],
    facts: [
      ["Rooms", "176 rooms & suites"],
      ["District", "Maitama edge"],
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
    heroImage: "nairobi",
    galleryImage: "lobby",
    secondaryImage: "suite",
    tagline: "High-altitude light and open garden terraces.",
    summary:
      "Make Westlands your base for work or a few days in Nairobi. Harbor Nairobi has 168 rooms, garden-facing lounges and an easy route to Karura Forest, the business district and Wilson Airport.",
    editorial: [
      "Open the doors from the ground-floor lounge and step straight into the garden. Four meeting rooms look over the lawn, and the concierge can arrange a park visit or a transfer to Wilson Airport. Day rooms and luggage storage help with late departures.",
    ],
    facts: [
      ["Rooms", "168 rooms & suites"],
      ["District", "Westlands"],
      ["Nearby", "Karura Forest & city centre"],
      ["Airport", "Wilson Airport transfers"],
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
    id: "luanda",
    collection: "stay",
    filter: "city",
    name: "Harbor Luanda",
    subtitle: "Luanda Bay",
    place: "Luanda, Angola",
    type: "Waterfront hotel",
    heroImage: "luanda",
    galleryImage: "luanda",
    secondaryImage: "suite",
    tagline: "A bayfront address on the Luanda waterfront.",
    summary:
      "Harbor Luanda puts 198 rooms and suites beside Luanda Bay, close to the Marginal and the city centre. Swim between meetings, take dinner overlooking the water, or stay in for a weekend by the pool.",
    editorial: [
      "The bay is part of the stay here. Many rooms look out to the water, the pool terrace sits just above the promenade, and the lobby opens onto a shaded garden. The Marginal and central business district are a short drive away.",
      "For work trips, the hotel has private meeting rooms and a business lounge. For longer stays, the concierge can arrange airport transfers and help plan time along the waterfront.",
    ],
    facts: [
      ["Rooms", "198 rooms & suites"],
      ["Setting", "Luanda Bay waterfront"],
      ["Meetings", "Private rooms & business lounge"],
      ["At the hotel", "Pool terrace & bay-view dining"],
    ],
    highlights: [
      "Bay-facing rooms and upper-floor suites",
      "Outdoor pool terrace beside the waterfront",
      "Private meeting rooms for business stays",
      "Shaded garden and open lobby lounge",
      "Easy access to the Marginal and city centre",
    ],
    rooms: [
      {
        name: "Bay Room",
        size: "44 sq m",
        view: "Luanda Bay",
        description:
          "A generous sitting area, wide windows and a quiet place to unwind after the city.",
      },
      {
        name: "Marginal Suite",
        size: "86 sq m",
        view: "Waterfront and city",
        description:
          "Separate lounge and bedroom, with room to work or host a relaxed dinner.",
      },
    ],
    dining: [
      {
        name: "Baía",
        style: "Angolan coast & grill",
        description:
          "Fresh fish, charcoal-grilled prawns and Angolan dishes served on the terrace above the bay.",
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
      "Harbor Accra puts you in Cantonments, about ten minutes from Kotoka International Airport and close to Osu. Its 112 rooms, shaded courtyard and rooftop pool make a comfortable base between city plans.",
    editorial: [
      "Take breakfast in the courtyard, then head out to Osu or the coast road. Back at the hotel, the rooftop pool and bar look across the trees of Cantonments. The airport is about ten minutes away by car.",
    ],
    facts: [
      ["District", "Cantonments"],
      ["Airport", "10 minutes to Kotoka"],
      ["Rooms", "112 rooms & lofts"],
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
      "Harbor Cairo’s 156 rooms put you in Garden City, close to the Nile corniche and central Cairo. Come back from the museums and ministries to a pale-stone courtyard, rooftop terrace and late-opening library lounge.",
    editorial: [
      "Start the day in the courtyard and take your time over breakfast. At sunset, the rooftop terrace is ready for dinner; the library stays open when you would rather return later. Ask the concierge to arrange a car to the museums or Giza.",
    ],
    facts: [
      ["Rooms", "156 rooms & suites"],
      ["Quarter", "Garden City, near the Nile"],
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
      "Harbor Addis Ababa has 126 rooms on the Bole diplomatic corridor, with the Entoto ridge on the horizon. It is a practical base for African Union visits, business in the capital and a quieter evening by the garden terrace.",
    editorial: [
      "At 2,350 metres, evenings can turn cool, so the hearth lounge is a welcome place to settle in. The terrace faces Entoto, and a separate conference floor gives delegations room to meet without taking over the guest spaces.",
    ],
    facts: [
      ["Rooms", "126 rooms & suites"],
      ["District", "Bole diplomatic corridor"],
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
    type: "Flagship Rwanda hotel",
    heroImage: "kigali",
    galleryImage: "garden-suite",
    secondaryImage: "garden-suite",
    tagline: "Set on a quiet ridge across the city.",
    summary:
      "Harbor Kigali is our flagship hotel in Rwanda, with 144 rooms on the Nyarutarama ridge. Stay ten minutes from the Kigali Convention Centre, wake to green valley views and take the road west to our Lake Kivu resort for a few slower days.",
    editorial: [
      "The hotel steps down the hillside in low stone terraces, with valley-facing rooms and a pool along the slope. After a day at the convention centre, return for dinner on the terrace. If you have time, continue west to Lake Kivu for a lakeside stay.",
    ],
    facts: [
      ["Rooms", "144 rooms & suites"],
      ["Location", "Nyarutarama ridge"],
      ["Convention centre", "10 minutes by car"],
      ["Nearby stay", "Harbor Lake Kivu Resort"],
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
      "Harbor Marrakech is our 180-room flagship in the Palmeraie. Spend the day between the courtyard, pool and hammam, then look toward the Atlas from the upper terrace. The Medina is about twenty minutes away by car.",
    editorial: [
      "Choose a quiet morning in the planted courtyard or head into the Medina. Back at the hotel, the hammam and pool make an easy afternoon, and the restaurants and event salon are there for evenings spent close to home.",
      "Menara Airport and the Medina are each around twenty minutes away by car, depending on traffic. On clear winter days, the High Atlas comes into view from the upper terraces.",
    ],
    facts: [
      ["Rooms", "180 rooms & suites"],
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
      "Take a few days by the water at Harbor Lake Kivu Resort. Its 64 villas step down the eastern shore to a private pier, with a pool, hillside paths and boat trips across the bay.",
    editorial: [
      "Mornings begin quietly on the eastern shore. Swim before breakfast, walk the coffee plots above the bay or take the resort launch onto the lake. Kigali is the natural city stop to pair with a few nights here.",
    ],
    facts: [
      ["Setting", "Eastern shoreline"],
      ["Accommodation", "64 lakeside villas"],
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
    id: "cape-town",
    collection: "stay",
    filter: "resort",
    name: "Harbor Cape Town",
    subtitle: "Cape Town",
    place: "Cape Town, South Africa",
    type: "Flagship hotel",
    heroImage: "cape-town",
    galleryImage: "cape-town",
    secondaryImage: "cape-town",
    tagline: "A landmark stay with room to breathe.",
    summary:
      "Settle into Harbor Cape Town, a 235-room flagship with gardens, pools and space to slow down between the mountain and the Atlantic.",
    editorial: [
      "The estate gives you room to choose the pace of the day: take a swim, walk the gardens, or find a quiet terrace with Table Mountain in view. When you are ready to head out, the city and coast are both within easy reach.",
      "Come for a long weekend or make the hotel your base for a longer Cape Town stay. Our concierge can help plan the days around what you want to see.",
    ],
    facts: [
      ["Rooms", "235 rooms & suites"],
      ["Setting", "Cape Town, between mountain and sea"],
      ["Grounds", "Landscaped estate gardens"],
      ["At the hotel", "Pools, wellness & event spaces"],
    ],
    highlights: [
      "235 rooms and suites across the flagship estate",
      "Broad gardens and outdoor spaces to explore",
      "Pool terraces with mountain and coastal views",
      "Wellness spaces for a slower afternoon",
      "A generous base for exploring Cape Town",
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
      "Choose a garden villa for the shade or an oceanfront villa for the Atlantic at your door. Each has its own plunge pool, with the beach grill and open-air spa close by.",
    editorial: [
      "Start the day with a swim, take lunch at the beach grill, then leave the afternoon open. The 92 villas sit among palms along a quiet stretch of coast, so a few days here can feel properly unhurried.",
      "Bring the family, book two villas together, or come for a long weekend with nothing much to plan.",
    ],
    facts: [
      ["Setting", "Direct Atlantic beach"],
      ["Villas", "92 garden & oceanfront villas"],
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
      "Make Casablanca home with a private apartment, a planted courtyard outside and an estate team to take care of the day-to-day details.",
    editorial: [
      "Come home to a proper kitchen, room to settle in and a deep balcony for a slower morning. The planted courts offer a quieter place to sit, while the estate team looks after the shared spaces and building care.",
      "It is an easy fit for a longer stay in Casablanca, with secure parking and concierge support close at hand.",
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
    id: "ikoyi-residences",
    collection: "live",
    filter: "residential",
    name: "HH Residences Ikoyi",
    subtitle: "Ikoyi",
    place: "Ikoyi, Lagos",
    type: "Private residence",
    heroImage: "ikoyi",
    galleryImage: "ikoyi",
    secondaryImage: "ikoyi",
    tagline: "A five-bedroom home with room to spread out.",
    summary:
      "Settle into a spacious five-bedroom duplex in Ikoyi, with generous family living areas, shaded terraces and a private garden and pool.",
    editorial: [
      "There is space here for everyone to find their own corner, and enough room to come together at the end of the day. Broad roof overhangs shade the terraces, while the garden and pool make outdoor time part of home.",
      "An on-site estate team looks after the shared grounds and day-to-day upkeep, so you can spend more time enjoying the house.",
    ],
    facts: [
      ["Location", "Ikoyi, Lagos"],
      ["Home", "Five-bedroom duplex"],
      ["Outside", "Private garden & pool"],
      ["Architecture", "Contemporary tropical, flat-roof design"],
    ],
    highlights: [
      "Five spacious bedrooms for family and guests",
      "Open living areas with garden views",
      "Shaded terraces beneath broad flat roofs",
      "Private garden and swimming pool",
      "Estate support for day-to-day upkeep",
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
      "Settle into a townhouse or serviced apartment in Abuja, with space to make your own and an on-site team handling security, utilities and upkeep.",
    editorial: [
      "Choose a townhouse for more room to spread out, or a serviced apartment for an easier weekday routine. Shaded streets and shared lawns give the estate room to breathe; reliable power, treated water and 24-hour security are managed on site.",
      "For residents, that means less time coordinating repairs and services, and more time feeling at home.",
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
      "Give your team a Lagos address with flexible office floors, cafés and everyday services at street level, and a facilities team on site when work needs to keep moving.",
    editorial: [
      "Bring your team into bright, adaptable floor plates, with room to plan the space around the way you work. At lunch, cafés and shaded plazas are just downstairs; building support, power and cooling are managed on site so your people can get on with the day.",
      "Ask the leasing team about available space and arrange a visit to see how a floor could work for your business.",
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
  {
    id: "harbor-center-kano",
    collection: "live",
    filter: "commercial",
    name: "Harbor Center Kano",
    subtitle: "Kano",
    place: "Kano State, Nigeria",
    type: "Mixed-use commercial plaza",
    heroImage: "harbor-center-kano",
    galleryImage: "harbor-center-kano",
    secondaryImage: "harbor-center-kano",
    tagline: "A place to shop, work and meet in Kano.",
    summary:
      "Harbor Center brings shops, offices and places to eat together in one shaded Kano address, with a landscaped courtyard at its heart.",
    editorial: [
      "Come in for the shops, stay for a coffee, or make the offices your base for the working day. Shaded walkways and a planted courtyard make it comfortable to move between the different parts of the plaza.",
      "If you are looking for retail or office space, contact our team to ask what is available and arrange a visit.",
    ],
    facts: [
      ["Location", "Kano State, Nigeria"],
      ["Use", "Retail, offices & dining"],
      ["Shared space", "Shaded courtyard & walkways"],
      ["Enquiries", "Leasing & commercial visits"],
    ],
    highlights: [
      "Retail and everyday services at street level",
      "Flexible office space above the plaza",
      "Shaded pedestrian walkways",
      "Landscaped courtyard for breaks and informal meetings",
      "On-site support for tenants and visitors",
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
    "Choose the right ground",
    "We look for places people already need to reach, with room for homes, stays and work to fit naturally into the neighborhood.",
  ],
  [
    "02",
    "Plan for daily life",
    "Shade, walkways, arrival points and shared spaces are worked out early, so the finished place feels easy to use in the local climate.",
  ],
  [
    "03",
    "Build with care",
    "Our teams stay close to the design and construction, checking the details that affect comfort, access and long-term upkeep.",
  ],
  [
    "04",
    "Be there after opening",
    "The people who run the hotel, home or office stay involved after handover, so guests and residents know who to call.",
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
    bio: "Arc. Folake Williams spent many years with Danhassan & Co. and led its real estate division before that business was carved out to form Harbor & Hedge. As Managing Director & CEO, she oversees the company’s hotel, residential and commercial businesses, from development and investment decisions to the teams responsible for each property.",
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

export const harborExecutiveGroups = [
  {
    title: "Business leaders",
    members: [
      { name: "Efe Osemwota", role: "CEO, Harbor Hotels & Resorts", bio: "Efe came to Harbor from Danhassan Hospitality, where he led hotel operations and opening teams. He now oversees Harbor’s city hotels and resorts, from staffing and room standards to guest feedback and the service decisions made on a busy day." },
      { name: "Amara Okafor", role: "CEO, HH Residences", bio: "Before Harbor, Amara headed residential asset management at Danhassan, working across handovers, resident services and estate teams. She now leads HH Residences, including the support residents receive after moving in and the upkeep of each community’s shared spaces." },
      { name: "Sani Bello", role: "CEO, HH Commercial", bio: "Sani previously led commercial leasing for Danhassan, working with office and retail tenants from lease discussions through fit-out. At Harbor, he oversees the commercial portfolio and the building services tenants depend on once they move in." },
    ],
  },
  {
    title: "Group executive committee",
    members: [
      { name: "Nkiru Okoye", role: "Chief Financial Officer", bio: "Nkiru joined Harbor after serving as finance director for Danhassan’s property businesses. She oversees budgets, reporting and cash planning, and tracks project spend alongside property performance so leadership can see commitments and operating results clearly." },
      { name: "David Mensah", role: "Chief Operating Officer", bio: "David’s background is in multi-property hotel and estate operations; at Danhassan he coordinated regional teams across hospitality and real estate. At Harbor, he works across hotels, residences and commercial buildings on staffing, maintenance and the operating issues that need a decision across teams." },
      { name: "Zainab Bello", role: "Chief Investment Officer", bio: "Zainab previously worked in property investment and portfolio planning at Danhassan. She now assesses Harbor’s opportunities and recommends where to commit capital, weighing feasibility, expected income, development risk and the performance of existing assets." },
      { name: "Tunde Akinola", role: "Chief Development & Design Officer", bio: "An architect by training, Tunde led design management for Danhassan development projects before joining Harbor. He now takes projects from site planning through design and construction, working with architects, contractors and operating teams to make buildings practical to run after handover." },
    ],
  },
  {
    title: "Regional operations",
    members: [
      { name: "Halima Yusuf", role: "SVP, Regional Operations · West Africa", bio: "Halima moved into the regional role after managing hotels in Lagos and Abuja for Danhassan Hospitality. She now supports the teams in Lagos, Abuja, Accra and Kano, working through opening plans, staffing gaps and guest or tenant issues with local leads." },
      { name: "Aline Uwase", role: "SVP, Regional Operations · East Africa", bio: "Aline previously managed hotel operations in Kigali and helped prepare new properties for opening. At Harbor, she supports teams in Kigali, Nairobi and Addis Ababa on staffing, property readiness and the service or maintenance issues that need regional help." },
      { name: "Salma El Idrissi", role: "SVP, Regional Operations · North Africa", bio: "Salma built her hotel career in Casablanca and Marrakech, including senior operations roles with Danhassan Hospitality. She now works with Harbor’s teams in both cities on staffing, opening readiness and guest service." },
      { name: "Thandiwe Mokoena", role: "SVP, Regional Operations · Southern Africa", bio: "Thandiwe worked on hotel openings and regional operations in South Africa before joining Harbor. She leads operating preparation for Harbor Cape Town, coordinating staffing, service routines and the practical details that need to be ready before opening." },
    ],
  },
  {
    title: "Functional leadership",
    members: [
      { name: "Kojo Frimpong", role: "Head of Guest Experience", bio: "Kojo started in hotel front office and later managed guest relations for Danhassan Hospitality. He now works with Harbor’s hotel managers and concierge teams on arrivals, room requests and service recovery, and brings recurring guest feedback back to the properties." },
      { name: "Chika Eze", role: "Head of Residential Services", bio: "Chika was an estate manager in Danhassan’s residential division before moving into the group role. At Harbor, she coordinates resident support and estate teams, with responsibility for service requests, shared-area upkeep and follow-through on repairs." },
      { name: "Seyi Balogun", role: "Head of Leasing & Tenant Relations", bio: "Seyi previously managed leasing for Danhassan’s office and retail properties. He now works with prospective Harbor tenants on space selection and lease discussions, then stays involved through fit-out and opening." },
      { name: "Abena Boateng", role: "SVP, People & Culture", bio: "Abena led people and culture for Danhassan’s operating businesses before joining Harbor. She oversees recruitment, staff development and people policies, and works with business leaders on hiring plans and the support managers need for their teams." },
      { name: "Farai Moyo", role: "SVP, Harbor & Hedge REIT", bio: "Farai previously worked in property portfolio management and investor reporting at Danhassan. He now leads the REIT’s portfolio planning, tracking occupancy, income and capital needs with asset teams and explaining how those results connect to long-term plans." },
    ],
  },
];

