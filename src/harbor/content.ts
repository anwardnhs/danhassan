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
    heroImage: "abuja-courtyard",
    galleryImage: "lobby",
    secondaryImage: "garden-suite",
    tagline: "Low-rise grounds close to the diplomatic quarter.",
    summary:
      "Stay close to Abuja’s ministries and diplomatic quarter, with room to slow down when the day is done. Harbor Abuja has 120 rooms and suites, garden grounds, a club lounge and a private event wing.",
    editorial: [
      "Start the morning with breakfast in the club lounge or a walk around the lawn. After meetings, the spa, gym and quiet pool offer an easy change of pace. The separate event entrance keeps receptions apart from the guest arrival.",
      "Nnamdi Azikiwe International Airport is usually about 40 minutes away by car. The concierge can arrange a transfer before you arrive.",
    ],
    facts: [
      ["Rooms", "120 rooms & suites"],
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
    id: "enugu",
    collection: "stay",
    filter: "city",
    name: "Harbor Enugu",
    subtitle: "Ogui Hills",
    place: "Enugu, Nigeria",
    type: "Highland city hotel",
    heroImage: "abuja-new",
    galleryImage: "abuja-new",
    secondaryImage: "garden-suite",
    tagline: "A hillside hotel in the heart of southeastern Nigeria.",
    summary:
      "Harbor Enugu has 104 rooms and suites overlooking landscaped grounds, with conference facilities and a garden terrace at the foot of the hills.",
    editorial: [
      "Come for meetings in Enugu or a weekend in the hills. The hotel’s terracotta stone wings open onto a landscaped arrival court, and the terrace is a welcome place for dinner after a day in the city.",
      "A separate events wing provides space for conferences and celebrations. The concierge can arrange a car for visits to the city or a trip to Akanu Ibiam International Airport.",
    ],
    facts: [
      ["Rooms", "104 rooms & suites"],
      ["Setting", "Enugu hillside gardens"],
      ["Events", "Conference rooms & reception terrace"],
      ["Transfers", "Akanu Ibiam Airport by car"],
    ],
    highlights: [
      "Guest rooms overlooking the gardens and hills",
      "Conference rooms with a separate events entrance",
      "Outdoor dining terrace and landscaped courtyard",
      "Pool, fitness room and lounge",
    ],
    rooms: [
      { name: "Hillside King", size: "42 sq m", view: "Garden & hills", description: "A spacious king room with a desk, warm stone finishes and a shaded balcony." },
      { name: "Enugu Suite", size: "82 sq m", view: "Hillside gardens", description: "A separate sitting room and generous dining area for longer stays or private meetings." },
    ],
    dining: [
      { name: "The Terrace", style: "Eastern Nigerian & grill", description: "Local soups, grilled fish and seasonal produce served beside the garden court." },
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
      "Make Westlands your base for work or a few days in Nairobi. Harbor Nairobi has 96 rooms and suites, garden-facing lounges and an easy route to Karura Forest, the business district and Wilson Airport.",
    editorial: [
      "Open the doors from the ground-floor lounge and step straight into the garden. Four meeting rooms look over the lawn, and the concierge can arrange a park visit or a transfer to Wilson Airport. Day rooms and luggage storage help with late departures.",
    ],
    facts: [
      ["Rooms", "96 rooms & suites"],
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
      "Harbor Luanda puts 140 rooms and suites beside Luanda Bay, close to the Marginal and the city centre. Swim between meetings, take dinner overlooking the water, or stay in for a weekend by the pool.",
    editorial: [
      "The bay is part of the stay here. Many rooms look out to the water, the pool terrace sits just above the promenade, and the lobby opens onto a shaded garden. The Marginal and central business district are a short drive away.",
      "For work trips, the hotel has private meeting rooms and a business lounge. For longer stays, the concierge can arrange airport transfers and help plan time along the waterfront.",
    ],
    facts: [
      ["Rooms", "140 rooms & suites"],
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
      "Harbor Accra puts you in Cantonments, about ten minutes from Kotoka International Airport and close to Osu. Its 76 rooms and suites, shaded courtyard and rooftop pool make a comfortable base between city plans.",
    editorial: [
      "Take breakfast in the courtyard, then head out to Osu or the coast road. Back at the hotel, the rooftop pool and bar look across the trees of Cantonments. The airport is about ten minutes away by car.",
    ],
    facts: [
      ["District", "Cantonments"],
      ["Airport", "10 minutes to Kotoka"],
      ["Rooms", "76 rooms & lofts"],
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
      "Harbor Cairo’s 120 rooms and suites put you in Garden City, close to the Nile corniche and central Cairo. Come back from the museums and ministries to a pale-stone courtyard, rooftop terrace and late-opening library lounge.",
    editorial: [
      "Start the day in the courtyard and take your time over breakfast. At sunset, the rooftop terrace is ready for dinner; the library stays open when you would rather return later. Ask the concierge to arrange a car to the museums or Giza.",
    ],
    facts: [
      ["Rooms", "120 rooms & suites"],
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
      "Harbor Addis Ababa has 88 rooms and suites on the Bole diplomatic corridor, with the Entoto ridge on the horizon. It is a practical base for African Union visits, business in the capital and a quieter evening by the garden terrace.",
    editorial: [
      "At 2,350 metres, evenings can turn cool, so the hearth lounge is a welcome place to settle in. The terrace faces Entoto, and a separate conference floor gives delegations room to meet without taking over the guest spaces.",
    ],
    facts: [
      ["Rooms", "88 rooms & suites"],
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
      "Harbor Kigali is our flagship hotel in Rwanda, with 84 rooms and suites on the Nyarutarama ridge. Stay ten minutes from the Kigali Convention Centre, wake to green valley views and take the road west to our Lake Kivu resort for a few slower days.",
    editorial: [
      "The hotel steps down the hillside in low stone terraces, with valley-facing rooms and a pool along the slope. After a day at the convention centre, return for dinner on the terrace. If you have time, continue west to Lake Kivu for a lakeside stay.",
    ],
    facts: [
      ["Rooms", "84 rooms & suites"],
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
    tagline: "110 rooms arranged around ochre walls and olive trees.",
    summary:
      "Harbor Marrakech is our 110-room flagship in the Palmeraie. Spend the day between the courtyard, pool and hammam, then look toward the Atlas from the upper terrace. The Medina is about twenty minutes away by car.",
    editorial: [
      "Choose a quiet morning in the planted courtyard or head into the Medina. Back at the hotel, the hammam and pool make an easy afternoon, and the restaurants and event salon are there for evenings spent close to home.",
      "Menara Airport and the Medina are each around twenty minutes away by car, depending on traffic. On clear winter days, the High Atlas comes into view from the upper terraces.",
    ],
    facts: [
      ["Rooms", "110 rooms & suites"],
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
      "Take a few days by the water at Harbor Lake Kivu Resort. Its 32 villas step down the eastern shore to a private pier, with a pool, hillside paths and boat trips across the bay.",
    editorial: [
      "Mornings begin quietly on the eastern shore. Swim before breakfast, walk the coffee plots above the bay or take the resort launch onto the lake. Kigali is the natural city stop to pair with a few nights here.",
    ],
    facts: [
      ["Setting", "Eastern shoreline"],
      ["Accommodation", "32 lakeside villas"],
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
    subtitle: "Kokrobite",
    place: "Kokrobite, Ghana",
    type: "Beach resort",
    heroImage: "atlantic-new",
    galleryImage: "atlantic-new",
    secondaryImage: "garden-suite",
    tagline: "Low-rise villas between the palms and the surf.",
    summary:
      "On the coast at Kokrobite, west of Accra, choose a garden villa for the shade or an oceanfront villa for the Atlantic at your door. Each has its own plunge pool, with the beach grill and open-air spa close by.",
    editorial: [
      "Start the day with a swim, take lunch at the beach grill, then leave the afternoon open. The 38 villas sit among palms along a quiet stretch of coast, so a few days here can feel properly unhurried.",
      "Bring the family, book two villas together, or come for a long weekend with nothing much to plan.",
    ],
    facts: [
      ["Setting", "Direct Atlantic beach"],
      ["Villas", "38 garden & oceanfront villas"],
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
    id: "tunis-residences",
    collection: "live",
    filter: "residential",
    name: "HH Residences Tunis",
    subtitle: "La Marsa",
    place: "La Marsa, Tunis, Tunisia",
    type: "Residential community",
    heroImage: "tunis",
    galleryImage: "tunis",
    secondaryImage: "tunis",
    tagline: "Courtyard living by the Mediterranean.",
    summary:
      "Settle into a bright courtyard home in La Marsa, with shaded balconies, landscaped grounds and the Mediterranean close by.",
    editorial: [
      "Homes open onto planted courtyards and shaded terraces, with room to sit outside through the warmer months. The low-rise buildings keep the estate feeling residential, while a shared pool and garden paths give neighbours space to spend time outdoors.",
      "An on-site team looks after the shared grounds and day-to-day property care, so residents can make the most of life in La Marsa.",
    ],
    facts: [
      ["Location", "La Marsa, Tunis"],
      ["Type", "Courtyard residences"],
      ["Setting", "Mediterranean coast"],
      ["Care", "On-site estate team"],
    ],
    highlights: [
      "Low-rise homes arranged around planted courtyards",
      "Shaded balconies and outdoor sitting areas",
      "Shared pool and landscaped gardens",
      "Resident paths and managed common spaces",
      "On-site support for day-to-day property care",
    ],
  },
  {
    id: "johannesburg-residences",
    collection: "live",
    filter: "residential",
    name: "HH Residences Johannesburg",
    subtitle: "Johannesburg",
    place: "Johannesburg, South Africa",
    type: "Residential estate",
    heroImage: "johannesburg",
    galleryImage: "johannesburg-grounds",
    secondaryImage: "johannesburg-grounds",
    tagline: "Apartments, family homes and room to breathe.",
    summary:
      "A residential estate with apartment buildings, spacious family homes, connected streets and generous green space.",
    editorial: [
      "Choose an apartment, a terrace duplex or a detached family home, including larger six-bedroom layouts. The mix gives households room to grow while keeping parks, play lawns and shared facilities within an easy walk.",
      "Tree-lined roads connect the neighbourhood, and an estate team looks after shared grounds, access and day-to-day resident support.",
    ],
    facts: [
      ["Location", "Johannesburg, South Africa"],
      ["Homes", "Apartments, duplexes & bungalows"],
      ["Grounds", "Parks, lawns & walking paths"],
      ["Care", "Managed residential estate"],
    ],
    highlights: [
      "Mid-rise apartment residences",
      "Terrace duplexes and detached family homes",
      "Spacious six-bedroom bungalow options",
      "Connected internal roads and pedestrian paths",
      "Recreation lawns, parks and shared facilities",
      "Estate management for common areas and resident needs",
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
    bio: "As board chair, Alhaji Abdullahi Alhassan guides the company’s long-term direction and governance. He oversees the board’s work on strategy, accountability and durable growth across hospitality and real estate.",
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
      { name: "Efe Osemwota", role: "CEO, Harbor Hotels & Resorts", bio: "Efe built his career in hotel operations, leading openings and property teams across West and East Africa. He now runs Harbor’s hotel portfolio, from preparing a new property for its first guests to keeping service, rooms and facilities on track every day." },
      { name: "Amara Okafor", role: "CEO, HH Properties", bio: "Amara came up through residential development and community management, leading home handovers and resident services across several estates. As CEO of HH Properties, she oversees the real estate businesses, including HH Residences and HH Commercial, from development and leasing through to the management of occupied homes and workplaces." },
      { name: "Sani Bello", role: "CEO, HH Commercial", bio: "Sani spent a decade in commercial leasing and tenant delivery, working with businesses choosing office and retail space and staying close through fit-out and opening. At Harbor, he leads leasing and the building services that help tenants get on with work." },
    ],
  },
  {
    title: "Group executive committee",
    members: [
      { name: "Nkiru Okoye", role: "Chief Financial Officer", bio: "Nkiru held finance roles in infrastructure before moving into group treasury, where she worked on project funding, cash planning and financial controls. At Harbor, she leads finance across hotels, residences and commercial assets, and keeps investment plans tied to what each project can support." },
      { name: "David Mensah", role: "Chief Operating Officer", bio: "David’s earlier work was in facilities and infrastructure services. He managed engineering, maintenance and supplier teams across occupied sites. At Harbor, he brings those disciplines together across hotels, homes and offices." },
      { name: "Zainab Bello", role: "Chief Investment Officer", bio: "Zainab worked in investment analysis, reviewing acquisitions, development proposals and the performance of existing assets. She now leads Harbor’s investment decisions, comparing the cost of a project with the income it can earn and the work required to operate it well." },
      { name: "Tunde Akinola", role: "Chief Development & Design Officer", bio: "An architect by training, Tunde led design coordination and construction delivery on major development projects. He now guides Harbor developments from early site studies through design, build and handover, working with operating teams before plans are fixed so the finished buildings work in practice." },
    ],
  },
  {
    title: "Regional operations",
    members: [
      { name: "Halima Yusuf", role: "SVP, Regional Operations · West Africa", bio: "Halima moved into regional leadership after running multi-site facilities operations in Lagos and Abuja. She now works with Harbor teams across Lagos, Abuja, Accra, Kano and Luanda, helping local leaders solve staffing, maintenance and opening issues." },
      { name: "Aline Uwase", role: "SVP, Regional Operations · East Africa", bio: "Aline has worked across hotel openings and residential operations in Rwanda and Kenya. Before Harbor, she led site teams for an East African property operator. She now supports Harbor’s Kigali, Lake Kivu, Nairobi and Addis Ababa teams on readiness, service and the practical details of running each address." },
      { name: "Salma El Idrissi", role: "SVP, Regional Operations · North Africa", bio: "Salma spent several years leading hotel operations in Casablanca and Marrakech. At Harbor, she works with both city teams on staffing, opening plans and the guest issues that need a local decision." },
      { name: "Thandiwe Mokoena", role: "SVP, Regional Operations · Southern Africa", bio: "Thandiwe began in property operations in Johannesburg and later helped open and run hotels in the Western Cape. She now leads Harbor’s Southern Africa operations, preparing Cape Town teams and coordinating the work that happens before and after opening." },
    ],
  },
  {
    title: "Functional leadership",
    members: [
      { name: "Kojo Frimpong", role: "Head of Guest Experience", bio: "Kojo learned hotel operations at the front desk before moving into guest relations and service recovery at a large city hotel. At Harbor, he works with property managers and concierge teams on arrivals, room requests and recurring feedback, then follows up to see whether the fix reached the guest." },
      { name: "Chika Eze", role: "Head of Residential Services", bio: "Chika managed resident services across occupied developments, handling move-ins, service requests and estate teams. She now coordinates Harbor’s residential support, with a focus on clear follow-up and keeping shared spaces in good order." },
      { name: "Seyi Balogun", role: "Head of Leasing & Tenant Relations", bio: "Seyi worked in leasing across retail and office properties. He helps Harbor businesses find suitable space, works through lease and fit-out questions, and stays involved as tenants prepare to open." },
      { name: "Abena Boateng", role: "SVP, People & Culture", bio: "Abena led people operations across infrastructure and consumer businesses, where hiring needs ranged from technical site roles to head-office teams. At Harbor, she oversees recruitment, leadership development and the support managers need to build steady teams across different properties." },
      { name: "Farai Moyo", role: "SVP, Harbor & Hedge REIT", bio: "Farai started in investment analysis, then moved into portfolio reporting across income-producing assets. He now leads Harbor & Hedge REIT planning, working with asset teams on occupancy, income and upcoming capital needs, and turning those results into clear updates for investors." },
    ],
  },
];

