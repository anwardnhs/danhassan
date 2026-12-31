import folakePortrait from "../images/folake.png";
import aminaPortrait from "../images/amina.png";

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
  aminaPortrait,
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
      "The Harbor Palace is Harbor & Hedge’s 240-room flagship waterfront hotel in Lagos, combining premium accommodation, private marine access and major conference infrastructure in Victoria Island.",
    editorial: [
      "Purpose-built for diplomatic, corporate and high-profile private events, the hotel provides a grand ballroom, five event salons and a dedicated diplomatic entrance. Private jetty access offers an alternative arrival route for time-sensitive guest and executive programmes.",
      "Lagoon-facing suites, landscaped pool gardens and a 25-metre pool establish the property as a complete city destination, with Victoria Island and Ikoyi’s commercial districts within easy reach.",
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
      "Harbor Abuja is a landmark city hotel in the capital, bringing 120 rooms and suites, landscaped gardens and dedicated conference facilities to the Maitama and Central Business District axis.",
    editorial: [
      "Purpose-built for diplomatic, government and corporate travel, the hotel combines efficient meeting environments with considered guest amenities. A separate event entrance, private wing and landscaped lawn enable conferences and receptions to operate independently of the main arrival.",
      "Nnamdi Azikiwe International Airport is approximately forty minutes away by road. The concierge can coordinate executive airport transfers, in-hotel dining and private functions.",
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
      "Harbor Enugu is the region’s flagship hotel in the Coal City, bringing 104 rooms and suites, executive conference facilities and extensive landscaped grounds to the hills of southeastern Nigeria.",
    editorial: [
      "The property is positioned as a premium hub for corporate delegates, government engagements and regional events. Terracotta stone wings frame a landscaped arrival court, while meeting rooms and a separate event wing provide structured environments for conferences and formal celebrations.",
      "Guest rooms overlook the gardens and Enugu hillside, with dining and outdoor functions supported by the garden terrace. Akanu Ibiam International Airport is accessible by road through the concierge’s chauffeured transfer service.",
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
      "Harbor Nairobi is a 96-room executive hotel in Westlands, positioned for regional headquarters, diplomatic missions and short- to medium-term corporate stays in Kenya’s commercial capital.",
    editorial: [
      "Four daylight meeting rooms connect to landscaped grounds, providing a professional setting that remains close to the city centre and Wilson Airport. Garden-facing lounges, executive accommodation and 24-hour operational support make the hotel a practical base for delegations and senior-management travel.",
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
      "Harbor Luanda is a 140-room waterfront hotel in the city’s primary institutional and commercial district, with direct access to Luanda Bay, the Marginal and the central business district.",
    editorial: [
      "Designed for senior executive, diplomatic and investor travel, the hotel combines private meeting facilities with bay-view accommodation and a dedicated business lounge. The waterfront setting provides a restrained departure from the pace of the central city.",
      "The concierge coordinates airport and executive transfers, while the pool terrace and dining programme support both structured itineraries and extended stays.",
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
      "Harbor Accra is a 76-room boutique city hotel in Cantonments, positioned for corporate, diplomatic and institutional travel with direct access to Accra’s primary embassies, offices and social districts.",
    editorial: [
      "The property combines a secure residential setting with operational convenience. Kotoka International Airport is approximately ten minutes away, while boardrooms, a shaded courtyard and rooftop amenities support both private meetings and formal programmes.",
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
      "Harbor Cairo is a 120-room landmark hotel in Garden City, positioned beside the Nile for executive, diplomatic and institutional stays at the centre of Egypt’s capital.",
    editorial: [
      "Pale-stone architecture, formal boardrooms and a late-opening library lounge create a composed environment for business and high-level engagements. The rooftop terrace and central courtyard extend the hotel’s role beyond accommodation, providing private settings for dinners, receptions and strategic meetings.",
      "The hotel is within easy reach of the ministries, national museums and Nile institutions. The concierge can coordinate private transport for Giza, diplomatic appointments and cross-city programmes.",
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
      "Harbor Addis Ababa is an 88-room highland hotel on the Bole diplomatic corridor, serving African Union, government and international business delegations in Ethiopia’s capital.",
    editorial: [
      "The property combines summit-ready meeting facilities with an elevated guest environment overlooking Entoto. A separate conference floor enables formal delegations to operate independently, while the terrace, hearth lounge and in-house coffee programme provide appropriate settings for senior-level hospitality.",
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
      "Harbor Kigali is Harbor & Hedge’s flagship Rwanda hotel, with 84 rooms and suites on the Nyarutarama ridge and direct access to Kigali’s convention, diplomatic and commercial districts.",
    editorial: [
      "The hotel is purpose-positioned for conferences, regional headquarters and high-level visits. Valley-facing accommodation, a terrace dining programme and a pool integrated into the hillside landscape support an exacting standard of extended corporate and diplomatic stays.",
      "The Kigali Convention Centre is approximately ten minutes away by road. A coordinated route also connects the capital hotel with Harbor Lake Kivu Resort for meetings and retreats that combine Kigali with the lake region.",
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
      "Harbor Marrakech is a 110-room flagship hotel in the Palmeraie, bringing destination hospitality, formal event infrastructure and Atlas views to northern Marrakech.",
    editorial: [
      "A central olive court establishes a composed environment for executive retreats, private celebrations and international gatherings. The grand salon, boardroom facilities and multi-venue dining programme support both formal and leisure-led itineraries.",
      "Menara International Airport and the Medina are approximately twenty minutes away by road. The upper terraces provide clear views toward the High Atlas, reinforcing the hotel’s position as a landmark destination within the Palmeraie.",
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
      "Harbor Lake Kivu Resort is a 32-villa lakeside destination on Rwanda’s eastern shoreline, combining private waterfront accommodation, outdoor recreation and executive retreat facilities.",
    editorial: [
      "The resort is structured for considered leisure, small leadership retreats and private family programmes. Hillside villas extend toward a private pier, while a lake-edge pool, boat launch and walking routes through the coffee plots provide a range of recreational and wellness options.",
      "Kigali is the principal city gateway for international arrivals. The resort is also positioned as a complementary stay within a wider Rwanda itinerary that includes Harbor Kigali.",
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
      "Harbor Cape Town is a 235-room landmark hotel in South Africa’s coastal capital, bringing extensive gardens, pool facilities and major event infrastructure to a setting between mountain and Atlantic.",
    editorial: [
      "Designed for international business travel, extended stays and large-scale hospitality programmes, the estate offers broad meeting and event environments without losing the calm of a landscaped retreat.",
      "The hotel provides direct access to Cape Town’s commercial districts, vineyards and coastal attractions. The concierge coordinates executive transport, private excursions and regional itineraries.",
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
    name: "Harbor Kokrobite Resort",
    subtitle: "Kokrobite",
    place: "Kokrobite, Ghana",
    type: "Beach resort",
    heroImage: "atlantic-new",
    galleryImage: "atlantic-new",
    secondaryImage: "garden-suite",
    tagline: "Low-rise villas between the palms and the surf.",
    summary:
      "Harbor Kokrobite Resort is a 38-villa coastal retreat west of Accra, offering private garden and oceanfront accommodation with integrated wellness, dining and marine facilities.",
    editorial: [
      "The resort is planned for private family stays, small executive retreats and coastal leisure programmes. Every villa includes a private plunge pool, with shared facilities focused around the beach club, spa pavilion and Atlantic-facing pool.",
      "The Kokrobite setting provides a quieter alternative to central Accra while remaining within easy reach of the city. Airport transfers and charter arrangements can be coordinated through the concierge.",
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
      "HH Residences Casablanca is a managed residential community offering private apartments, landscaped courtyards and institutional-grade estate services in Casablanca.",
    editorial: [
      "The residences are designed for professionals and families seeking a secure, professionally managed address for medium- to long-term occupancy. Apartment layouts, building maintenance and shared-space management are handled by an integrated on-site team.",
    ],
    facts: [
      ["City", "Casablanca, Morocco"],
      ["Type", "Private apartments"],
      ["Grounds", "Planted inner courts"],
      ["Care", "In-house estate team"],
    ],
    highlights: [
      "Deep shaded balconies on every residence",
      "Secure underground parking",
      "Dedicated concierge",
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
      "HH Residences Ikoyi is a private five-bedroom duplex in Lagos’s prime residential district, combining substantial family accommodation with a private garden, pool and dedicated estate support.",
    editorial: [
      "The residence is positioned for senior executives and families requiring a full residential setting in Ikoyi. Broad living rooms, multiple bedrooms and shaded outdoor terraces support both private family life and formal hosting.",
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
    name: "HH Residences Abuja",
    subtitle: "Private Living",
    place: "Abuja, Nigeria",
    type: "Residential community",
    heroImage: "estate-new",
    galleryImage: "residence-view",
    secondaryImage: "lobby",
    tagline: "Quiet streets, proper shade, reliable utilities.",
    summary:
      "HH Residences Abuja is a professionally managed residential community offering townhouses and apartments with integrated security, utilities and property-management services.",
    editorial: [
      "The estate is structured for diplomatic, corporate and family residents requiring dependable infrastructure and responsive on-site management. Townhouse and apartment options accommodate both executive households and long-term leasing requirements.",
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
      "HH Residences Tunis is a low-rise residential community in La Marsa, combining Mediterranean living with landscaped courtyards and professionally managed common areas.",
    editorial: [
      "The residences are designed for families and long-term professionals seeking privacy, outdoor space and reliable estate management near the Tunisian coast.",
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
      "HH Residences Johannesburg is a managed residential estate offering apartments, duplexes and detached family homes within a connected, park-led neighbourhood.",
    editorial: [
      "The estate serves executive households and families seeking a complete residential environment with accessible recreation, managed security and professional property services.",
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
      "HH Commercial District is a Grade-A Lagos office environment providing flexible floor plates, structured parking and integrated building systems for corporate and institutional occupiers.",
    editorial: [
      "The district is designed around operational continuity. On-site facilities management, backup power, cooling and water systems support round-the-clock professional activity, while ground-floor cafés, retail and civic space create a complete workplace address.",
      "Column-free floor plates allow occupiers to configure efficient, scalable work environments. The leasing team can coordinate floor inspections and availability.",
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
      "Harbor Center Kano is a mixed-use commercial destination integrating retail, offices and hospitality within a professionally managed address in Kano State.",
    editorial: [
      "The development is planned to serve regional businesses, institutional tenants and everyday retail customers. Shaded pedestrian routes and a landscaped courtyard connect the commercial, office and dining components.",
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

export const harborBoard: { name: string; role: string; bio: string; image?: string }[] = [
  {
    name: "Mrs. Amina Bala, SAN",
    role: "Chair",
    image: aminaPortrait,
    bio: "Mrs Amina Bala, SAN, read law at Ahmadu Bello University and served as Attorney General of Kaduna State before returning to private practice. She is a Non-Executive Director of Danhassan & Co., a member of its Audit & Risk Committee, and Chair of Harbor & Hedge Limited.",
  },
  {
    name: "Arc. Folake Williams",
    role: "Managing Director & CEO",
    bio: "Arc. Folake Williams spent many years with Danhassan & Co. and led its real estate division before that business was carved out in 2021 to form Harbor & Hedge. As Managing Director & CEO, she oversees the company’s hotel, residential and commercial businesses, from development and investment decisions to the teams responsible for each property.",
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
      { name: "Amara Okafor", role: "CEO, HH Properties", bio: "Amara came up through residential development and community management, leading home handovers and resident services across several estates. As CEO of HH Properties, she oversees the group's residential business, including HH Residences, from development and leasing through to the management of occupied homes." },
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

