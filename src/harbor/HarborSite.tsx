import { useEffect, useRef, useState, type AnchorHTMLAttributes, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, Heart, Images, Mail, MapPin, Menu, Pause, Play, RotateCcw, X, ZoomIn, ZoomOut } from "lucide-react";
import {
  developmentStages,
  harborBoard,
  harborExecutiveGroups,
  harborMedia,
  harborProperties,
  liveProperties,
  stayProperties,
  type HarborProperty,
} from "./content";
import "./harbor.css";
import UniverseRibbon from "../components/UniverseRibbon";

const isHarborDomain = window.location.hostname === "harborhedge.vercel.app";
const base = isHarborDomain ? "" : "/harbor";
const href = (path = "") => (path ? `${base}/${path.replace(/^\//, "")}` : base || "/");
const danhassanUrl =
  window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? `${window.location.origin}/portfolio#property`
    : "https://danhassan.vercel.app/portfolio#property";

const navItems = [
  ["stay", "Stay"],
  ["live", "Live & Work"],
  ["developments", "Develop"],
  ["investments", "Invest"],
];

function Brand() {
  return (
    <a className="hh-brand" href={href()} aria-label="Harbor & Hedge home">
      <svg className="hh-brand-crest" viewBox="8 12 84 83" fill="currentColor" aria-hidden="true">
        <path d="M12 29 30 17v29l20-13v20L30 66v18L12 72z" />
        <path d="m53 16 18 11v31l17-11v22L53 91V59l-15 10V49l15-10z" />
      </svg>
      <span className="hh-brand-text">
        <strong>Harbor &amp; Hedge</strong>
  
      </span>
    </a>
  );
}

function Img({
  name,
  alt,
  priority = false,
}: {
  name: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <img
      src={harborMedia.src(name)}
      srcSet={harborMedia.srcSet(name)}
      sizes="(max-width: 760px) 100vw, 65vw"
      alt={alt}
      loading={priority ? undefined : "lazy"}
    />
  );
}

function PropertyCard({
  property,
  onNav,
}: {
  property: HarborProperty;
  onNav: (to: string) => void;
}) {
  const target = `property/${property.id}`;
  return (
    <article className="hh-card hh-overlay-card">
      <a className="hh-card-media" href={href(target)} onClick={e => { e.preventDefault(); onNav(target); }}>
        <Img name={property.heroImage} alt={property.name}/>
        <div className="hh-card-shade"/>
        <div className="hh-card-overlay">
          <p>{property.place}</p><h3>{property.name}</h3>
          <span>View property <ArrowUpRight size={15}/></span>
        </div>
      </a>
      <SavePropertyButton property={property}/>
    </article>
  );
}

const SAVED_PROPERTIES_KEY = "hh-saved-properties";
const SAVED_PROPERTIES_EVENT = "hh-saved-properties-change";
const getPreference = (key: string, fallback: string) => {
  try { return window.localStorage.getItem(key) || fallback; } catch { return fallback; }
};

function readSavedProperties(): string[] {
  try {
    const stored = window.localStorage.getItem(SAVED_PROPERTIES_KEY);
    const value: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === "string") : [];
  } catch { return []; }
}

function toggleSavedProperty(id: string) {
  const current = readSavedProperties();
  const next = current.includes(id) ? current.filter(item => item !== id) : [...current, id];
  try {
    window.localStorage.setItem(SAVED_PROPERTIES_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event(SAVED_PROPERTIES_EVENT));
  } catch { /* Keep the page usable if browser storage is unavailable. */ }
}

function useSavedProperty(id?: string) {
  const [saved, setSaved] = useState(() => id ? readSavedProperties().includes(id) : false);
  useEffect(() => {
    const sync = () => setSaved(id ? readSavedProperties().includes(id) : false);
    window.addEventListener(SAVED_PROPERTIES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(SAVED_PROPERTIES_EVENT, sync); window.removeEventListener("storage", sync); };
  }, [id]);
  return saved;
}

function SavedShortlist({ onNav }: { onNav: (to: string) => void }) {
  const savedIds = useSavedPropertyList();
  const saved = harborProperties.filter(property => savedIds.includes(property.id));
  if (!saved.length) return null;
  return <section className="hh-wrap hh-saved-shortlist"><p className="hh-eyebrow">Your shortlist</p><h2>Places you’ve saved</h2><div className="hh-directory-grid">{saved.map(property => <PropertyCard key={property.id} property={property} onNav={onNav}/>)}</div></section>;
}

function SavePropertyButton({ property, className = "" }: { property: HarborProperty; className?: string }) {
  const saved = useSavedProperty(property.id);
  return <button className={`hh-save-toggle ${className} ${saved ? "is-saved" : ""}`} type="button" aria-pressed={saved} aria-label={saved ? `Remove ${property.name} from shortlist` : `Save ${property.name} to shortlist`} title={saved ? "Remove from shortlist" : "Save to shortlist"} onClick={() => toggleSavedProperty(property.id)}><Heart size={18} fill={saved ? "currentColor" : "none"}/></button>;
}

function useSavedPropertyList() {
  const [saved, setSaved] = useState(readSavedProperties);
  useEffect(() => {
    const sync = () => setSaved(readSavedProperties());
    window.addEventListener(SAVED_PROPERTIES_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(SAVED_PROPERTIES_EVENT, sync); window.removeEventListener("storage", sync); };
  }, []);
  return saved;
}

function NavLink({
  to,
  children,
  className = "",
  current,
  onNav,
  ...anchorProps
}: Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "onClick"> & {
  to: string;
  children: ReactNode;
  current?: boolean;
  onNav: (to: string) => void;
}) {
  return (
    <a
      {...anchorProps}
      className={className}
      href={href(to)}
      aria-current={current ? "page" : undefined}
      onClick={(e) => {
        e.preventDefault();
        onNav(to);
      }}
    >
      {children}
    </a>
  );
}

function PropertyHero({ onNav }: { onNav: (to: string) => void }) {
  const slides = harborProperties;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setIndex(i => (i + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [playing, slides.length]);
  const select = (i: number) => { setIndex((i + slides.length) % slides.length); setPlaying(false); };
  const active = slides[index];
  return (
    <section
      className="hh-hero hh-showcase"
      aria-label="Property collection"
      tabIndex={-1}
      onKeyDown={event => {
        if (event.key === "ArrowLeft") select(index - 1);
        if (event.key === "ArrowRight") select(index + 1);
      }}
    >
      <div className="hh-slide-images" aria-hidden="true">
        {slides.map((p, i) => <img key={p.id} className={i === index ? "active" : ""}
          src={harborMedia.src(p.heroImage)} srcSet={harborMedia.srcSet(p.heroImage)}
          sizes="100vw" alt="" loading={i === 0 ? "eager" : "lazy"} />)}
      </div>
      <div className="hh-hero-shade" />
      <div className="hh-wrap hh-showcase-inner">
        <div className="hh-showcase-copy">
          <h1>Find a place<br /><em>to feel at home.</em></h1>
          <NavLink className="hh-btn hh-btn-light" to="stay" onNav={onNav}>Find your stay <ArrowUpRight size={16} /></NavLink>
        </div>
        <div className="hh-slide-controls">
          <div className="hh-slide-location">
            <span>{String(index + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}</span>
            <strong>{active.name}</strong><small><MapPin size={13} /> {active.place}</small>
          </div>
          <div className="hh-slide-buttons">
            <button aria-label="Previous property" onClick={() => select(index - 1)}><ArrowLeft size={18} /></button>
            <button aria-label={playing ? "Pause slideshow" : "Play slideshow"} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
            <button aria-label="Next property" onClick={() => select(index + 1)}><ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

const services = [
  { title: "Hotels & resorts", image: "abuja-new", label: "Hospitality", route: "stay", action: "Explore hotels",
    copy: "Choose a city base for work or a few nights away, or take the slower route to the coast and lake." },
  { title: "Residential properties", image: "estate-new", label: "Residential", route: "live", action: "Explore properties",
    copy: "Find a home in Ikoyi, Abuja or Casablanca, with an on-site team to look after the shared spaces and everyday details." },
  { title: "Commercial real estate", image: "commercial-new", label: "Workspaces", route: "property/commercial", action: "Explore commercial",
    copy: "Bring your business to bright, flexible offices with cafés, shaded plazas and building support close by." },
  { title: "Land & development", image: "development", label: "Development", route: "developments", action: "Explore developments",
    copy: "We choose sites for the lives and businesses they can support, then take each project from first plans to opening day." },
  { title: "Real estate investment", image: "mixed-use", label: "Investment", route: "investments", action: "Explore the REIT",
    copy: "See the hotels, homes and workspaces behind Harbor & Hedge’s long-term property portfolio." }
];

function HarborServices({ onNav }: { onNav: (to: string) => void }) {
  const [selected, setSelected] = useState(0);
  const section = useRef<HTMLElement>(null);
  const manual = useRef(false);
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = section.current;
      if (!el || reduced.matches || window.innerWidth < 900) return;
      const rect = el.getBoundingClientRect();
      const travel = el.offsetHeight - window.innerHeight;
      if (rect.top > 0 || rect.bottom < window.innerHeight) { manual.current = false; return; }
      if (manual.current || travel <= 0) return;
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      setSelected(Math.min(services.length - 1, Math.floor(progress * services.length)));
    };
    const scroll = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => { window.removeEventListener("scroll", scroll); window.removeEventListener("resize", scroll); window.cancelAnimationFrame(frame); };
  }, []);
  return (
    <section className="hh-services-showcase" ref={section}>
      <div className="hh-services-stage">
        <div className="hh-wrap">
          <div className="hh-showcase-heading"><h2>Choose what brings you here.</h2></div>
          <div className="hh-services-carousel" role="group" aria-label="Explore Harbor and Hedge">
            {services.map((item, i) => <button key={item.title} type="button" className={"hh-carousel-card " + (selected === i ? "active" : "")}
              aria-pressed={selected === i} onClick={() => { manual.current = true; setSelected(i); onNav(item.route); }}>
              <Img name={item.image} alt="" />
              <span className="hh-carousel-shade" />
              <span className="hh-carousel-content"><span className="hh-carousel-link">{item.action} <ArrowUpRight size={16}/></span></span>
            </button>)}
          </div>
        </div>
      </div>
    </section>
  );
}

function FacilitiesEditorial({ onNav }: { onNav: (to: string) => void }) {
  return <section className="hh-facilities-editorial"><div className="hh-wrap hh-facilities-inner">
    <h2>Someone is there<br/><em>when it matters.</em></h2>
    <p>Our teams handle the work behind a comfortable stay and a well-run building: a room made ready, a lift that works, a garden cared for and help when plans change.</p>
    <NavLink className="hh-link" to="contact?category=Facilities+Management" onNav={onNav}>Talk with our property team <ArrowUpRight size={15}/></NavLink>
  </div></section>;
}

function Home({ onNav }: { onNav: (to: string) => void }) {
  const today = new Date().toISOString().split("T")[0];
  return (
    <>
      <PropertyHero onNav={onNav} />
      <section className="hh-wrap hh-home-booking">
        <form className="hh-booking-bar" onSubmit={e => { e.preventDefault(); const d=new FormData(e.currentTarget); const checkin=String(d.get("checkin")); const checkout=String(d.get("checkout")); if (checkout < checkin) { const departure=e.currentTarget.elements.namedItem("checkout") as HTMLInputElement; departure.setCustomValidity("Check-out must be on or after check-in."); departure.reportValidity(); return; } onNav(`contact?property=${d.get("property")}&category=Stays+%26+Suites&checkin=${checkin}&checkout=${checkout}&guests=${d.get("guests")}`); }}>
          <label>Destination<select name="property">{stayProperties.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <label>Check-in<input type="date" name="checkin" required min={today} onChange={e => { const checkout=e.currentTarget.form?.elements.namedItem("checkout") as HTMLInputElement | null; if (checkout) { checkout.min=e.currentTarget.value; checkout.setCustomValidity(""); } }}/></label><label>Check-out<input type="date" name="checkout" required min={today} onChange={e => e.currentTarget.setCustomValidity("")}/></label>
          <label>Guests<select name="guests"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
          <button type="submit">Check availability <ArrowUpRight size={15}/></button>
        </form>
      </section>
      <section className="hh-wrap hh-region-row"><p className="hh-eyebrow">Find your destination</p><div>{[["West Africa","stay?region=west"],["East Africa","stay?region=east"],["North Africa","stay?region=north"],["Southern Africa","stay?region=south"]].map(([label,path])=><NavLink key={label} to={path} onNav={onNav}>{label}<ArrowUpRight size={16}/></NavLink>)}</div></section>

      <HarborServices onNav={onNav} />

      <FacilitiesEditorial onNav={onNav} />

      <section className="hh-residence-story" aria-labelledby="hh-residence-title">
        <div className="hh-wrap">
          <div className="hh-story-frame">
            <Img name="family-residence" alt="A family relaxing in a waterfront residence lounge" />
            <div className="hh-story-shade" />
            <div className="hh-story-copy">
              <p className="hh-eyebrow hh-eyebrow-light">HH Residences</p>
              <h2 id="hh-residence-title">Residences for considered living.</h2>
              <p>Managed homes in Ikoyi, Abuja, Casablanca, Tunis and Johannesburg, supported by established estate teams and integrated resident services.</p>
              <NavLink className="hh-btn hh-btn-light" to="live" onNav={onNav}>Find a home <ArrowUpRight size={16} /></NavLink>
            </div>
          </div>
        </div>
      </section>


    </>
  );
}

function Stay({ onNav, search = "" }: { onNav: (to: string) => void; search?: string }) {
  const [filter, setFilter] = useState<"all" | "city" | "resort">("all");
  const [region, setRegion] = useState(() => new URLSearchParams(search).get("region") || "all");
  const [query, setQuery] = useState("");
  const today = new Date().toISOString().split("T")[0];
  const regionOf = (place: string) => /South Africa|Angola/.test(place) ? "south" : /Morocco|Egypt/.test(place) ? "north" : /Rwanda|Ethiopia|Kenya/.test(place) ? "east" : "west";
  const visible = stayProperties.filter(p => (filter === "all" || p.filter === filter) && (region === "all" || regionOf(p.place) === region) && [p.name, p.place, p.subtitle, p.type].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  return <div className="hh-directory">
    <section className="hh-directory-hero">
      <Img name="palace-estate" alt="The Harbor Palace on Lagos Lagoon" priority />
      <div className="hh-group-overlay"/>
      <div className="hh-wrap"><p className="hh-eyebrow hh-eyebrow-light">Find your next stay</p><h1>Hotels &amp; resorts</h1>
        </div>
    </section>
    <div className="hh-wrap hh-directory-body">
      <form className="hh-booking-bar" onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); const checkin=String(data.get("arrival")); const checkout=String(data.get("departure")); if (checkout < checkin) { const departure=e.currentTarget.elements.namedItem("departure") as HTMLInputElement; departure.setCustomValidity("Departure must be on or after arrival."); departure.reportValidity(); return; } const params = new URLSearchParams({ property: String(data.get("property")), category: "Stays & Suites", checkin, checkout, guests: String(data.get("guests")) }); onNav(`contact?${params.toString()}`); }}>
        <label>Destination<select name="property">{stayProperties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label>Arrival<input type="date" name="arrival" required min={today} onChange={e => { const departure=e.currentTarget.form?.elements.namedItem("departure") as HTMLInputElement | null; if (departure) { departure.min=e.currentTarget.value; departure.setCustomValidity(""); } }}/></label><label>Departure<input type="date" name="departure" required min={today} onChange={e => e.currentTarget.setCustomValidity("")}/></label>
        <label>Guests<select name="guests"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
        <button type="submit">Check availability <ArrowUpRight size={15}/></button>
      </form>
      <div className="hh-directory-toolbar"><h2>Pick a place to stay <small>{visible.length}</small></h2>
        <div className="hh-filter-pills" role="group" aria-label="Filter destinations">
          {([["all","All"],["city","City hotels"],["resort","Resorts"]] as const).map(([id,label]) =>
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
          {([ ["west","West Africa"],["east","East Africa"],["north","North Africa"],["south","Southern Africa"] ] as const).map(([id,label]) => <button key={id} type="button" aria-pressed={region === id} onClick={() => setRegion(region === id ? "all" : id)}>{label}</button>)}
        </div>
        <input className="hh-stay-search" aria-label="Search hotels" placeholder="Find a hotel or city" value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      <section className="hh-stay-offers"><p className="hh-eyebrow">Make more of your trip</p><h2>Stay a little longer.</h2><p>Need a longer booking, a private gathering or help planning Kigali and Lake Kivu together? Our concierge can help shape the stay.</p><NavLink className="hh-link" to="contact?category=Experiences+%26+offers" onNav={onNav}>Plan it with our concierge <ArrowUpRight size={15}/></NavLink></section>
      {visible.length ? <div className="hh-directory-grid">{visible.map(p => <PropertyCard key={p.id} property={p} onNav={onNav}/>)}</div> : <div className="hh-empty-state" role="status"><p>No stays match those filters.</p><button type="button" onClick={() => { setQuery(""); setFilter("all"); setRegion("all"); }}>Show all stays</button></div>}
      <SavedShortlist onNav={onNav}/>
    </div>
  </div>;
}

function Live({ onNav }: { onNav: (to: string) => void }) {
  const [filter, setFilter] = useState("All");
  const visible = liveProperties.filter(p => filter === "All" || (filter === "Residential" ? p.filter === "residential" : p.filter === "commercial"));
  return <div className="hh-wrap hh-editorial-page">
    <section className="hh-editorial-intro"><div><h1>Homes &amp; <em>offices.</em></h1></div>
      <p>Looking for a home or a place to work? Explore residences in Ikoyi, Abuja, Casablanca, Tunis and Johannesburg, or offices in Lagos and Kano, then arrange a visit with the local team.</p></section>
    <div className="hh-filter-pills hh-live-filters">{["All","Residential","Commercial"].map(label=><button key={label} type="button" aria-pressed={filter===label} onClick={()=>setFilter(label)}>{label}</button>)}</div>
    <div className="hh-property-rows">{visible.map((p,i) =>
      <article className="hh-property-row" key={p.id}>
        <NavLink to={"property/"+p.id} onNav={onNav} className="hh-row-image"><Img name={p.heroImage} alt={p.name}/></NavLink>
        <div><p className="hh-eyebrow">0{i+1} · {p.place}</p><h2>{p.name}</h2><p>{p.summary}</p>
          <div className="hh-property-row-actions">
            <SavePropertyButton property={p} className="hh-row-save" />
            <NavLink className="hh-row-action-link" to={"property/"+p.id} onNav={onNav}>View property <ArrowUpRight size={15}/></NavLink>
            <NavLink className="hh-row-action-link hh-row-action-primary" to={`contact?property=${p.id}&category=Viewing+request`} onNav={onNav}>Schedule a viewing <ArrowUpRight size={15}/></NavLink>
          </div>
        </div>
      </article>)}</div>
    <SavedShortlist onNav={onNav}/>
  </div>;
}

function Developments({ onNav }: { onNav: (to: string) => void }) {
  return <div className="hh-development-page">
    <section className="hh-development-hero"><Img name="estate-new" alt="Landscaped residential development" priority/>
      <div className="hh-group-overlay"/><div className="hh-wrap hh-development-title"><h1>Built to<br/><em>be kept.</em></h1></div>
    </section>
    <section className="hh-wrap hh-process"><div><p className="hh-eyebrow">Have a site in mind?</p><h2>Let’s talk about what it could become.</h2>
      <NavLink className="hh-link" to="contact?category=Development+%26+Land" onNav={onNav}>Talk with our development team <ArrowUpRight size={15}/></NavLink></div>
      <div className="hh-process-steps">{developmentStages.map(([num,title,copy]) => <details key={num} open={num === "01" ? true : undefined}>
        <summary><span>{num}</span>{title}</summary><p>{copy}</p>
      </details>)}</div>
    </section>
  </div>;
}

function Investments({ onNav }: { onNav: (to: string) => void }) {
  return <div className="hh-invest-page">
    <section className="hh-wrap hh-invest-intro"><div><p className="hh-eyebrow">Investment platform</p><h1>Harbor &amp; Hedge REIT</h1>
      <p>Explore the property behind the portfolio, and speak with our team about the REIT and its investment approach.</p>
      <NavLink className="hh-btn" to="contact?category=REIT+%26+Institutional" onNav={onNav}>Investor enquiries <ArrowUpRight size={16}/></NavLink></div>
      <Img name="commercial-new" alt="HH Commercial District offices" priority/>
    </section>
    <section className="hh-wrap hh-invest-areas"><h2>What the portfolio holds</h2>
      <div>{[["Hotels & resorts","Places to stay, from city hotels to the shores of Lake Kivu and the Atlantic.","stay"],["Workspaces","Offices in Lagos and Kano with flexible floors, everyday services and on-site facilities support.","property/commercial"],["Homes","Residential communities in Ikoyi, Abuja, Casablanca, Tunis and Johannesburg, cared for by local teams.","property/residences"]].map(([title,copy,route],i) =>
        <article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p><NavLink className="hh-link" to={route} onNav={onNav}>See the properties <ArrowUpRight size={15}/></NavLink></article>)}</div>
    </section>
  </div>;
}

const hotelSpaces: Record<string, { image: string; label: string }> = {
  restaurant: { image: "interior-restaurant", label: "Restaurant" },
  lobby: { image: "interior-lobby", label: "Lobby & reception" },
  terrace: { image: "interior-terrace", label: "Dining terrace" },
  suite: { image: "interior-suite", label: "Suite lounge" },
  boardroom: { image: "interior-boardroom", label: "Boardroom" },
  spa: { image: "interior-spa", label: "Spa pool" },
  bar: { image: "interior-bar", label: "Evening bar" },
  ballroom: { image: "interior-ballroom", label: "Ballroom" },
  corridor: { image: "interior-corridor", label: "Guest floor corridor" },
  classicLobby: { image: "lobby", label: "Lobby lounge" },
  waterfrontSuite: { image: "suite", label: "Waterfront suite" },
  gardenRoom: { image: "garden-suite", label: "Garden room" },
  palaceSuite: { image: "palace-suite", label: "Duplex suite" },
  resortSpa: { image: "resort-spa", label: "Open-air spa" },
  resortBeachDining: { image: "resort-beach-dining", label: "Beachfront dining" },
  resortOceanSuite: { image: "resort-ocean-suite", label: "Oceanfront villa" },
  resortLakeLounge: { image: "resort-lake-lounge", label: "Lakeside villa lounge" },
  resortLakeLobby: { image: "resort-lake-lobby", label: "Lake Kivu arrival lounge" },
};

const hotelSpaceSelections: Record<string, string[]> = {
  lagos: ["palaceSuite", "restaurant", "ballroom", "classicLobby", "bar"],
  abuja: ["boardroom", "classicLobby", "gardenRoom", "spa", "corridor"],
  enugu: ["terrace", "gardenRoom", "ballroom", "classicLobby", "restaurant"],
  nairobi: ["gardenRoom", "corridor", "boardroom", "restaurant", "classicLobby"],
  luanda: ["waterfrontSuite", "lobby", "terrace", "restaurant", "boardroom"],
  accra: ["classicLobby", "terrace", "gardenRoom", "bar", "restaurant"],
  cairo: ["spa", "palaceSuite", "lobby", "restaurant", "corridor"],
  "addis-ababa": ["boardroom", "restaurant", "classicLobby", "gardenRoom"],
  kigali: ["gardenRoom", "terrace", "waterfrontSuite", "spa", "lobby"],
  marrakech: ["spa", "restaurant", "terrace", "palaceSuite", "bar"],
  kivu: ["resortLakeLounge", "resortLakeLobby", "resortSpa", "gardenRoom", "restaurant"],
  "cape-town": ["lobby", "waterfrontSuite", "restaurant", "spa", "ballroom"],
  atlantic: ["resortBeachDining", "resortOceanSuite", "resortSpa", "terrace", "bar"],
};

function getPropertySpaces(property: HarborProperty) {
  return hotelSpaceSelections[property.id]?.map((key, index) => ({
    ...hotelSpaces[key], feature: index === 0,
  }));
}

type GalleryItem = {
  image: string;
  label: string;
  category: "Exterior" | "Interior";
  feature?: boolean;
};

function getPropertyGallery(property: HarborProperty): GalleryItem[] {
  const seen = new Set<string>();
  const items: GalleryItem[] = [];
  const push = (image: string, label: string, category: "Exterior" | "Interior") => {
    if (!image || seen.has(image)) return;
    seen.add(image);
    items.push({ image, label, category });
  };
  push(property.heroImage, property.id === "lagos" ? "From the lagoon" : "Aerial view", "Exterior");
  push(property.galleryImage, property.collection === "live" ? "Grounds & architecture" : "Arrival & grounds", "Exterior");
  const spaces = hotelSpaceSelections[property.id]?.map((key) => hotelSpaces[key]) || [];
  spaces.forEach((space) => {
    if (space) push(space.image, space.label, "Interior");
  });
  if (!spaces.length && property.secondaryImage) {
    push(property.secondaryImage, "Interior view", "Interior");
  }
  return items.map((item, index) => ({ ...item, feature: index === 0 }));
}

function PropertyGalleryDialog({
  property,
  items,
  selected,
  onSelect,
  onClose,
}: {
  property: HarborProperty;
  items: GalleryItem[];
  selected: number | null;
  onSelect: (index: number) => void;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const dragRef = useRef<{ active: boolean; x: number; y: number; ox: number; oy: number }>({
    active: false,
    x: 0,
    y: 0,
    ox: 0,
    oy: 0,
  });

  useEffect(() => {
    if (selected !== null) {
      if (!dialog.current?.open) dialog.current?.showModal();
    } else if (dialog.current?.open) {
      dialog.current.close();
    }
  }, [selected]);

  useEffect(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  }, [selected]);

  const clampZoom = (next: number) => {
    const clamped = Math.min(2.6, Math.max(1, Number(next.toFixed(2))));
    if (clamped === 1) setPan({ x: 0, y: 0 });
    return clamped;
  };

  const step = (delta: number) => {
    if (selected === null) return;
    onSelect((selected + delta + items.length) % items.length);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { active: true, x: event.clientX, y: event.clientY, ox: pan.x, oy: pan.y };
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const limit = (zoom - 1) * 320;
    const nx = Math.max(-limit, Math.min(limit, dragRef.current.ox + (event.clientX - dragRef.current.x)));
    const ny = Math.max(-limit, Math.min(limit, dragRef.current.oy + (event.clientY - dragRef.current.y)));
    setPan({ x: nx, y: ny });
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  const active = selected !== null ? items[selected] : null;

  return (
    <dialog
      ref={dialog}
      className="hh-space-dialog hh-gallery-dialog"
      aria-label={`${property.name} photo viewer`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
        if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
        if (event.key === "+" || event.key === "=") { event.preventDefault(); setZoom((z) => clampZoom(z + 0.4)); }
        if (event.key === "-") { event.preventDefault(); setZoom((z) => clampZoom(z - 0.4)); }
        if (event.key === "0") { event.preventDefault(); setZoom(1); setPan({ x: 0, y: 0 }); }
      }}
    >
      {active && selected !== null && (
        <div className="hh-gallery-viewer">
          <div className="hh-gallery-topbar">
            <div className="hh-gallery-caption">
              <small>{active.category} · {selected + 1} / {items.length}</small>
              <strong>{property.name} - {active.label}</strong>
            </div>
            <div className="hh-gallery-tools">
              <button type="button" onClick={() => setZoom((z) => clampZoom(z - 0.4))} disabled={zoom <= 1} aria-label="Zoom out"><ZoomOut size={18} /></button>
              <span className="hh-zoom-readout">{Math.round(zoom * 100)}%</span>
              <button type="button" onClick={() => setZoom((z) => clampZoom(z + 0.4))} disabled={zoom >= 2.6} aria-label="Zoom in"><ZoomIn size={18} /></button>
              {zoom > 1 && <button type="button" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }} aria-label="Reset view"><RotateCcw size={17} /></button>}
              <button type="button" className="hh-gallery-close" onClick={onClose} aria-label="Close gallery"><X size={21} /></button>
            </div>
          </div>

          <div
            className={`hh-gallery-stage${zoom > 1 ? " is-zoomed" : ""}`}
            onDoubleClick={() => setZoom((z) => (z > 1 ? clampZoom(1) : clampZoom(2)))}
            onWheel={(event) => {
              if (!event.ctrlKey && Math.abs(event.deltaY) < 4) return;
              event.preventDefault();
              setZoom((z) => clampZoom(z + (event.deltaY < 0 ? 0.2 : -0.2)));
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <img
              src={harborMedia.src(active.image)}
              srcSet={harborMedia.srcSet(active.image)}
              sizes="100vw"
              alt={`${property.name} ${active.label.toLowerCase()}`}
              draggable={false}
              style={{ transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})` }}
            />
            {items.length > 1 && <>
              <button type="button" className="hh-gallery-nav hh-gallery-prev" onClick={() => step(-1)} aria-label="Previous image"><ArrowLeft size={22} /></button>
              <button type="button" className="hh-gallery-nav hh-gallery-next" onClick={() => step(1)} aria-label="Next image"><ArrowRight size={22} /></button>
            </>}
            <p className="hh-gallery-hint">{zoom > 1 ? "Drag to look around · Double-click to reset" : "Double-click or use + to zoom and look around"}</p>
          </div>

          {items.length > 1 && (
            <div className="hh-gallery-thumbs" role="group" aria-label="Select photo">
              {items.map((item, index) => (
                <button
                  key={`${item.image}-${index}`}
                  type="button"
                  className={index === selected ? "active" : ""}
                  aria-current={index === selected ? "true" : undefined}
                  aria-label={`View ${item.label}`}
                  onClick={() => onSelect(index)}
                >
                  <img src={harborMedia.src(item.image)} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}

function PropertySpaces({
  property,
  items,
  onOpen,
}: {
  property: HarborProperty;
  items: GalleryItem[];
  onOpen: (index: number) => void;
}) {
  const [filter, setFilter] = useState<"All" | "Exterior" | "Interior">("All");
  const hasBoth = items.some((item) => item.category === "Exterior") && items.some((item) => item.category === "Interior");
  const visible = items
    .map((item, originalIndex) => ({ ...item, originalIndex }))
    .filter((item) => filter === "All" || item.category === filter);

  return <section className="hh-wrap hh-space-section" aria-label={`${property.name} gallery`}>
    <div className="hh-space-heading hh-gallery-heading">
      <div>
        <h2>{property.collection === "resort" ? "The resort & its interiors" : property.collection === "live" ? "The property & its interiors" : "The hotel & its interiors"}</h2>
      </div>
      {hasBoth && (
        <div className="hh-filter-pills" role="group" aria-label="Filter photos">
          {(["All", "Exterior", "Interior"] as const).map((cat) => (
            <button key={cat} type="button" aria-pressed={filter === cat} onClick={() => setFilter(cat)}>{cat}</button>
          ))}
        </div>
      )}
    </div>
    <div className="hh-space-grid">{visible.map((space, index) =>
      <button type="button" className={`hh-space-tile${index === 0 ? " hh-space-feature" : ""}`} key={`${space.image}-${space.originalIndex}`} onClick={() => onOpen(space.originalIndex)} aria-label={`Inspect ${space.label} full screen`}>
        <Img name={space.image} alt={`${property.name} ${space.label.toLowerCase()}`}/><span>{space.label}<ArrowUpRight size={16}/></span>
      </button>)}</div>
  </section>;
}

function PropertyDetail({
  id,
  onNav,
}: {
  id: string;
  onNav: (to: string) => void;
}) {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const property = harborProperties.find((p) => p.id === id);
  if (!property) return <NotFound onNav={onNav} />;
  const galleryItems = getPropertyGallery(property);
  const propertySet =
    property.collection === "stay" || property.collection === "resort"
      ? stayProperties
      : liveProperties;
  const propertyIndex = propertySet.findIndex((p) => p.id === property.id);
  const previousProperty = propertySet[(propertyIndex - 1 + propertySet.length) % propertySet.length];
  const nextProperty = propertySet[(propertyIndex + 1) % propertySet.length];

  return (
    <>
      <section
        className="hh-detail-cover"
        tabIndex={-1}
        onKeyDown={event => {
          if (event.key === "ArrowLeft") onNav(`property/${previousProperty.id}`);
          if (event.key === "ArrowRight") onNav(`property/${nextProperty.id}`);
        }}
      >
        <Img name={property.heroImage} alt={property.name} priority/><div className="hh-group-overlay"/>
        {propertySet.length > 1 && <>
          <NavLink className="hh-detail-nav hh-detail-nav-prev" aria-label={`Previous property: ${previousProperty.name}`} title={`Previous: ${previousProperty.name}`} to={`property/${previousProperty.id}`} onNav={onNav}><ArrowLeft size={26} strokeWidth={1.7}/><span>{previousProperty.name}</span></NavLink>
          <NavLink className="hh-detail-nav hh-detail-nav-next" aria-label={`Next property: ${nextProperty.name}`} title={`Next: ${nextProperty.name}`} to={`property/${nextProperty.id}`} onNav={onNav}><span>{nextProperty.name}</span><ArrowRight size={26} strokeWidth={1.7}/></NavLink>
        </>}
        <div className="hh-wrap hh-detail-cover-inner">
          <p className="hh-eyebrow hh-eyebrow-light">{property.place}</p>
          <h1>{property.name}</h1>
        </div>
        <button type="button" className="hh-hero-gallery-btn" onClick={() => setGalleryIndex(0)} aria-label={`View all ${galleryItems.length} photos of ${property.name}`}>
          <Images size={15} aria-hidden="true" />
          <span>View gallery ({galleryItems.length})</span>
        </button>
      </section>
      <section className="hh-wrap hh-detail-overview">
        <div><p className="hh-eyebrow">{property.type}</p><h2>{property.subtitle}</h2>
          <div className="hh-detail-actions">
          <NavLink className="hh-btn" to={`contact?property=${property.id}&category=${property.collection === "live" ? "Residential+%26+Commercial+Leasing" : "Stays+%26+Suites"}`} onNav={onNav}>{property.collection === "live" ? "Ask about this property" : "Plan your stay"} <ArrowUpRight size={15}/></NavLink>
          <SavePropertyButton property={property} className="hh-detail-save" />
          </div>
          </div>
        <div><p className="hh-detail-summary">{property.summary}</p>
        </div>
      </section>

      {!getPropertySpaces(property) && <section className="hh-split hh-property-editorial">
        <div className="hh-split-media"><Img name={property.galleryImage} alt={`${property.name} and its surroundings`} /></div>
        <div className="hh-split-copy"><p className="hh-eyebrow">{property.collection === "live" ? "Life here" : "Your stay"}</p><h2>{property.collection !== "live" ? `Stay in ${property.subtitle}.` : property.filter === "commercial" ? `A place to work in ${property.subtitle}.` : `A home in ${property.place.split(",")[0]}.`}</h2><p>{property.editorial[0]}</p></div>
      </section>}
      <PropertySpaces key={property.id} property={property} items={galleryItems} onOpen={setGalleryIndex} />
      <PropertyGalleryDialog
        property={property}
        items={galleryItems}
        selected={galleryIndex}
        onSelect={setGalleryIndex}
        onClose={() => setGalleryIndex(null)}
      />
      {!getPropertySpaces(property) && <section className="hh-wrap hh-property-details">
        <div className="hh-property-facts">
          <div><p className="hh-eyebrow">At a glance</p><div className="hh-facts-grid">{property.facts.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div></div>
          <div><p className="hh-eyebrow">What you’ll find here</p><ul className="hh-highlight-list">{property.highlights.map(item => <li key={item}>{item}</li>)}</ul></div>
        </div>
      </section>}

      {getPropertySpaces(property) && property.rooms?.length ? <section className="hh-wrap hh-property-rooms">
        <div className="hh-property-section-head"><h2>Rooms &amp; suites</h2>
          <NavLink className="hh-link" to={`contact?property=${property.id}&category=Stays+%26+Suites`} onNav={onNav}>Contact the property <ArrowUpRight size={15}/></NavLink>
        </div>
      </section> : property.rooms?.length ? <section className="hh-wrap hh-property-rooms">
        <div className="hh-property-section-head"><div><p className="hh-eyebrow">Accommodation</p><h2>Choose the room that suits your stay.</h2></div>
          <NavLink className="hh-link" to={`contact?property=${property.id}&category=Stays+%26+Suites`} onNav={onNav}>Ask the property team <ArrowUpRight size={15}/></NavLink></div>
        <div className="hh-room-grid">{property.rooms.map(room => <article className="hh-room-card" key={room.name}><p className="hh-room-meta">{room.size} <span>·</span> {room.view}</p><h3>{room.name}</h3><p>{room.description}</p><NavLink className="hh-link" to={`contact?property=${property.id}&category=Stays+%26+Suites&room=${encodeURIComponent(room.name)}`} onNav={onNav}>Ask about this room <ArrowUpRight size={15}/></NavLink></article>)}</div>
      </section> : null}

      {!getPropertySpaces(property) && property.dining?.length ? <section className="hh-wrap hh-property-dining"><div className="hh-property-section-head"><div><p className="hh-eyebrow">Dining</p><h2>When you’d like to eat in.</h2></div></div>
        <div className="hh-dining-grid">{property.dining.map(venue => <article className="hh-dining-card" key={venue.name}><p className="hh-eyebrow">{venue.style}</p><h3>{venue.name}</h3><p>{venue.description}</p></article>)}</div>
      </section> : null}

      {(property.collection === "stay" || property.collection === "resort") && <>
                <section className="hh-wrap hh-related"><p className="hh-eyebrow">While you’re here</p><h2>Make it a longer trip</h2><div>{stayProperties.filter(p => p.id !== property.id && (property.place.includes("Rwanda") ? ["kivu","kigali"].includes(p.id) : property.place.includes("Nigeria") ? ["abuja","lagos"].includes(p.id) : p.collection === "resort")).slice(0,2).map(p => <PropertyCard key={p.id} property={p} onNav={onNav}/>)}</div></section>
      </>}
    </>
  );
}

function About({ onNav }: { onNav: (to: string) => void }) {
  return (
    <div className="hh-group-page">
      <section className="hh-group-hero">
        <Img name="palace-arrival" alt="The Harbor Palace arrival courtyard" priority />
        <div className="hh-group-overlay" />
        <div className="hh-wrap hh-about-hero-copy">
          <h1>Harbor &amp; Hedge</h1>
          <NavLink className="hh-image-action" to="leadership" onNav={onNav}>Leadership &amp; governance <ArrowUpRight size={17}/></NavLink>
        </div>
      </section>
      <section className="hh-wrap hh-group-story">
        <div><p className="hh-eyebrow">A Danhassan &amp; Co. company</p><h2>From first plans<br/>to the welcome at the door.</h2></div>
        <div className="hh-about-story-copy"><p>Harbor &amp; Hedge Limited is a hospitality and real estate company operating across Africa. Formed in 2021 from Danhassan &amp; Co.’s real estate division, it develops, owns and operates hotels and resorts, residential communities, commercial property and mixed-use destinations.</p>
          <p>Its businesses include Harbor Hotels &amp; Resorts, HH Residences, HH Commercial and HH Properties. Harbor &amp; Hedge REIT is the company’s investment platform for selected income-producing assets.</p>
          <NavLink className="hh-link" to="leadership" onNav={onNav}>Meet the people behind it <ArrowUpRight size={15} /></NavLink>
        </div>
      </section>
      <section className="hh-wrap hh-group-links">
        {[["Hospitality","stay","lobby"],["Real estate","live","estate-new"],["Leadership","leadership","palace-suite"]].map(([label, route, image]) =>
          <NavLink key={route} to={route} onNav={onNav} className="hh-group-tile">
            <Img name={image} alt="" /><span>{label}<ArrowUpRight size={18}/></span>
          </NavLink>)}
      </section>
    </div>
  );
}

function Leadership() {
  const [activeTab, setActiveTab] = useState<"executive" | "board">("executive");
  const [bioPerson, setBioPerson] = useState<{ name: string; role: string; bio: string; image?: string } | null>(null);
  return (
    <div className="hh-wrap hh-leadership-page">
      <section className="hh-leadership-heading">
        <p className="hh-eyebrow">Harbor &amp; Hedge</p><h1>Leadership &amp; governance</h1>
      </section>
      <div className="hh-leadership-tabs" role="tablist" aria-label="Leadership directory">
        <button id="hh-tab-executive" type="button" role="tab" aria-selected={activeTab === "executive"} aria-controls="hh-panel-executive" onClick={() => setActiveTab("executive")}>Executive team</button>
        <button id="hh-tab-board" type="button" role="tab" aria-selected={activeTab === "board"} aria-controls="hh-panel-board" onClick={() => setActiveTab("board")}>Board of directors</button>
      </div>
      {activeTab === "executive" ? <section id="hh-panel-executive" role="tabpanel" aria-labelledby="hh-tab-executive" className="hh-executive-panel">
        <section className="hh-ceo-profile">
          <div className="hh-ceo-photo"><img src={harborMedia.folakePortrait} alt="Arc. Folake Williams" /></div>
          <div className="hh-ceo-text"><p className="hh-eyebrow">Executive leadership</p><h2>Arc. Folake Williams</h2>
            <p className="hh-role">Managing Director &amp; CEO</p>
            <button className="hh-link hh-bio-link" type="button" onClick={() => {
              const folake = harborBoard.find(member => member.name === "Arc. Folake Williams");
              if (folake) setBioPerson(folake);
            }}>Read full bio <ArrowUpRight size={14}/></button>
          </div>
        </section>
        <section className="hh-executive-team">
          {harborExecutiveGroups.map(group => <section className="hh-executive-group" key={group.title}><h3>{group.title}</h3><div className={`hh-executive-grid hh-executive-grid--${group.members.length === 4 ? "four" : "three"}`}>{group.members.map(member => <button type="button" className="hh-person-card" key={member.name} onClick={() => setBioPerson(member)}><span className="hh-eyebrow">{member.role}</span><h4>{member.name}</h4><span className="hh-link hh-bio-link">Read bio <ArrowUpRight size={13}/></span></button>)}</div></section>)}
        </section>
      </section> : <section id="hh-panel-board" role="tabpanel" aria-labelledby="hh-tab-board" className="hh-board-section">
        <div className="hh-board-grid">{harborBoard.map(member => <button type="button" className="hh-person-card hh-board-card" key={member.name} onClick={() => setBioPerson(member)}>
          {member.image && <span className="hh-person-photo"><img src={member.image} alt={member.name} loading="lazy" /></span>}
          <span className="hh-eyebrow">{member.role}</span><h3>{member.name}</h3>
          <span className="hh-link hh-bio-link">Read bio <ArrowUpRight size={13}/></span>
        </button>)}</div>
      </section>}
      {bioPerson && <BiographyDialog person={bioPerson} onClose={() => setBioPerson(null)} />}
    </div>
  );
}

function BiographyDialog({ person, onClose }: { person: { name: string; role: string; bio: string; image?: string }; onClose: () => void }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);
  return createPortal(<div className="hh-bio-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}>
    <section className="hh-bio-dialog" role="dialog" aria-modal="true" aria-labelledby="hh-bio-name">
      <button className="hh-bio-close" type="button" aria-label="Close biography" onClick={onClose}><X size={19}/></button>
      {person.image && <div className="hh-bio-photo"><img src={person.image} alt={person.name} /></div>}<p className="hh-eyebrow">{person.role}</p><h2 id="hh-bio-name">{person.name}</h2><p>{person.bio}</p>
    </section>
  </div>, document.body);
}

function normalizeHarborEnquiryCategory(category: string) {
  const normalized = category.trim().toLowerCase();
  if (normalized.includes("reit") || normalized.includes("develop")) return "REIT & Development";
  if (normalized.includes("residential") || normalized.includes("leasing") || normalized.includes("viewing") || normalized.includes("facilities")) return "Residential & Commercial Leasing";
  if (normalized.includes("event") || normalized.includes("wedding")) return "Events & Weddings";
  return "Stays & Suites";
}

function Contact({ search }: { search: string }) {
  const params = new URLSearchParams(search);
  const initialProperty = params.get("property") || "lagos";
  const initialCategory = params.get("category") || "Stays & Suites";
  const initialGuests = params.get("guests") || "";
  const initialRoom = params.get("room") || "";
  const [status, setStatus] = useState("");
  const [reference, setReference] = useState("");
  const [submittedSummary, setSubmittedSummary] = useState("");
  const categories = ["Stays & Suites","Events & Weddings","Residential & Commercial Leasing","REIT & Development"];
  const [desk, setDesk] = useState(() => normalizeHarborEnquiryCategory(initialCategory));

  const propName =
    harborProperties.find((p) => p.id === initialProperty)?.name ||
    "Harbor & Hedge";
  const [selectedProperty, setSelectedProperty] = useState(propName);

  useEffect(() => {
    setDesk(normalizeHarborEnquiryCategory(initialCategory));
    setSelectedProperty(propName);
  }, [initialCategory, propName]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const ref = `HH-${Date.now().toString(36).toUpperCase()}`;
    const specialRequests = data.getAll("specialRequests").join(", ") || "None selected";
    const eventDetails = desk === "Events & Weddings" ? `\nEvent date: ${data.get("eventDate")}\nEvent guests: ${data.get("eventGuests")}\nRoom setup: ${data.get("roomSetup")}` : "";
    const language = getPreference("hh-reply-language", "English");
    const currency = getPreference("hh-quote-currency", "USD");
    const summary = `Reference: ${ref}\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nProperty: ${data.get("property")}\nDesk: ${data.get("category")}\nArrival: ${params.get("checkin") || "Not specified"}\nDeparture: ${params.get("checkout") || "Not specified"}\nGuests: ${data.get("guests") || initialGuests || "Not specified"}\nRoom: ${initialRoom || "Not specified"}\nSpecial requests: ${specialRequests}${eventDetails}\nReply language: ${language}\nQuote currency: ${currency}\n\n${data.get("message")}`;
    setReference(ref); setSubmittedSummary(summary); setStatus("Your enquiry is ready. Save a copy or email our concierge.");
  };

  return (
    <div className="hh-wrap">
      <section className="hh-page-intro">
        <p className="hh-eyebrow">Concierge &amp; Enquiries</p>
        <h1>
          Enquiries
        </h1>
        <p>Tell us what you’re planning and we’ll put you in touch with the right team.</p>
      </section>
      <div className="hh-contact-layout">
        <div className="hh-enquiry-tabs" role="group" aria-label="Choose enquiry desk">{categories.map(category=><button key={category} type="button" aria-pressed={desk===category} onClick={()=>setDesk(category)}>{category}</button>)}</div>
        <aside style={{ display: "grid", gap: 28, alignContent: "start" }}>
          <div>
            <p className="hh-eyebrow" style={{ marginBottom: 8 }}>
              Flagship address
            </p>
            <p style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
              <MapPin size={18} style={{ marginTop: 3, flexShrink: 0 }} />
              <span>
                The Harbor Palace, Victoria Island
                <br />
                Lagos, Nigeria
              </span>
            </p>
          </div>
          <div>
            <p className="hh-eyebrow" style={{ marginBottom: 8 }}>
              Concierge &amp; leasing
            </p>
            <a
              href="mailto:concierge@harborhedge.com"
              style={{ display: "inline-flex", gap: 8, alignItems: "center" }}
            >
              <Mail size={16} /> concierge@harborhedge.com
            </a>
          </div>
          <div>
            <p className="hh-eyebrow" style={{ marginBottom: 8 }}>
              Parent group
            </p>
            <a className="hh-link" href={danhassanUrl}>
              Danhassan &amp; Co. <ArrowUpRight size={14} />
            </a>
          </div>
        </aside>

        <form className="hh-contact-form" onSubmit={handleSubmit}>
          <div className="hh-form-row">
            <label>
              Full name
              <input name="name" required autoComplete="name" />
            </label>
            <label>
              Email address
              <input name="email" type="email" required autoComplete="email" />
            </label>
          </div>
          <div className="hh-form-row">
            <label>
              Property
              <select name="property" value={selectedProperty} onChange={e => setSelectedProperty(e.target.value)}>
                {harborProperties.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Enquiry type
              <select name="category" value={desk} onChange={e=>setDesk(e.target.value)}>{categories.map(category=><option key={category}>{category}</option>)}</select>
            </label>
          </div>
          {desk === "Events & Weddings" && <div className="hh-form-row hh-event-fields">
            <label>Event date<input name="eventDate" type="date" required/></label>
            <label>Guests expected<input name="eventGuests" type="number" min="1" placeholder="e.g. 120" required/></label>
            <label>Room setup<select name="roomSetup" required defaultValue=""><option value="" disabled>Choose a setup</option><option>Boardroom</option><option>Banquet</option><option>Lawn</option></select></label>
          </div>}
          {desk === "Stays & Suites" && <fieldset className="hh-request-options"><legend>Any requests for your stay?</legend>{["Airport transfer","Early check-in","Late check-out","Accessible room","Family / cot"].map(request => <label key={request}><input type="checkbox" name="specialRequests" value={request}/><span>{request}</span></label>)}</fieldset>}
          <label>
            Your message
            <textarea
              name="message"
              rows={5}
              required
              defaultValue={
                [initialRoom && `I would like to request ${initialRoom} at ${propName}.`, initialGuests && `Guests: ${initialGuests}.`].filter(Boolean).join(" ")
              }
            />
          </label>
          <div>
            <button type="submit" className="hh-btn">
              Prepare enquiry <ArrowUpRight size={15} />
            </button>
          </div>
          {status && (
            <div className="hh-confirmation" role="status"><h2>Enquiry prepared</h2><p>{status}</p><p><strong>{reference}</strong></p><a className="hh-link" href={`mailto:concierge@harborhedge.com?subject=${encodeURIComponent(reference)}&body=${encodeURIComponent(submittedSummary)}`}>Email concierge <ArrowUpRight size={15}/></a><button type="button" onClick={()=>{const blob=new Blob([submittedSummary],{type:"text/plain"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=`${reference}.txt`;a.click();URL.revokeObjectURL(url);}}>Download enquiry <ArrowUpRight size={15}/></button></div>
          )}
        </form>
      </div>
    </div>
  );
}

function NotFound({ onNav }: { onNav: (to: string) => void }) {
  return (
    <section className="hh-wrap hh-section">
      <p className="hh-eyebrow">404</p>
      <h1 style={{ margin: "14px 0 18px" }}>Page not found.</h1>
      <p style={{ color: "var(--hh-muted)", marginBottom: 24 }}>
        The destination or page you requested is unavailable.
      </p>
      <NavLink className="hh-link" to="" onNav={onNav}>
        Return home <ArrowUpRight size={15} />
      </NavLink>
    </section>
  );
}

function InformationPage({ page }: { page: "faq" | "terms" | "privacy" }) {
  const title = page === "faq" ? "Frequently asked questions" : page === "terms" ? "Terms of use" : "Privacy notice";
  const faqs = [
    ["When can I check in and out?", "Standard check-in is from 3 pm and check-out is by 12 pm. Please contact your hotel to request an early arrival or late departure."],
    ["Can you arrange an airport transfer?", "Yes. Contact the concierge with your arrival details and destination. Transfer availability and charges vary by property."],
    ["Are children welcome?", "Children are welcome. Ask the property about family rooms, cots and facilities before travelling."],
    ["Can I bring a pet?", "Pet arrangements vary by property. Please contact the hotel before making your plans."],
    ["How do I request a room or make a booking?", "Use the Book link to send your dates and guest details to the concierge. A team member will follow up to confirm availability and rates."],
    ["Can I change or cancel a reservation?", "Cancellation and change terms depend on the rate and property. Your confirmation from the hotel will include the applicable terms."],
  ];
  return <section className="hh-wrap hh-info-page"><p className="hh-eyebrow">Harbor &amp; Hedge</p><h1>{title}</h1>
    {page === "faq" ? <div className="hh-faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div> :
      <div className="hh-policy-copy">{page === "terms" ? <><h2>Using this website</h2><p>This website provides general information about Harbor &amp; Hedge properties, services and enquiries. Details, facilities, rates and availability may vary by property and can change. A reservation is confirmed only when the property sends written confirmation.</p><h2>Enquiries and bookings</h2><p>Submitting an enquiry does not guarantee a reservation. Property-specific booking, payment, cancellation and house rules apply and will be shared during confirmation.</p><h2>Website content</h2><p>Website text, design and images are provided for information and may not be reused without permission. Links to other websites are provided for convenience.</p><h2>Contact</h2><p>Questions about these terms can be sent to concierge@harborhedge.com.</p></> : <><h2>Information you provide</h2><p>When you send an enquiry or join our mailing list, we may receive your name, contact details, travel preferences and the information you include in your message.</p><h2>How we use it</h2><p>We use enquiry details to respond to requests and coordinate with the relevant property. Mailing-list details are used to send Harbor &amp; Hedge updates when you sign up.</p><h2>Sharing and retention</h2><p>We share relevant enquiry details with the property or team needed to respond. We retain information for as long as needed to handle the request and meet applicable record-keeping requirements.</p><h2>Your choices</h2><p>You may ask us to update or remove your mailing-list details, or ask questions about personal information, by contacting concierge@harborhedge.com.</p></>}</div>}
  </section>;
}

export default function HarborSite() {
  const [loc, setLoc] = useState(
    () => window.location.pathname + window.location.search,
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const [rawPath, rawSearch = ""] = loc.split("?");
  const cleanPath = rawPath.replace(/^\/harbor\/?/, "").replace(/\/$/, "");
  const [section, detail] = cleanPath.split("/");
  const hasImageHero = section === "stay" || section === "developments" || section === "about" || section === "property";

  useEffect(() => {
    const onPop = () => {
      setLoc(window.location.pathname + window.location.search);
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("popstate", onPop);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const onPointerDown = (event: PointerEvent) => {
      const header = document.querySelector(".hh-header");
      if (header && event.target instanceof Node && !header.contains(event.target)) setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const titles: Record<string, string> = {
      "": "Harbor & Hedge | Hotels, Residences & Estates",
      stay: "Stay | Harbor & Hedge",
      live: "Live & Work | Harbor & Hedge",
      developments: "Developments | Harbor & Hedge",
      investments: "Investments | Harbor & Hedge",
      about: "The Group | Harbor & Hedge",
      leadership: "Leadership | Harbor & Hedge",
      contact: "Concierge & Contact | Harbor & Hedge",
      faq: "FAQ | Harbor & Hedge",
      terms: "Terms | Harbor & Hedge",
      privacy: "Privacy | Harbor & Hedge",
    };
    const descriptions: Record<string, string> = {
      "": "Explore Harbor & Hedge hotels, resorts, residences and commercial property across Africa. Find a stay, home or workspace and contact our team.",
      stay: "Browse Harbor & Hedge hotels and resorts across Africa, from city stays to coastal and lakeside escapes. Choose a destination and ask our team about your stay.",
      live: "Explore residential homes and commercial property by Harbor & Hedge, including homes, offices and retail spaces available to enquire about.",
      developments: "Explore Harbor & Hedge developments, from residential communities to hotels and commercial destinations across Africa.",
      investments: "Learn about Harbor & Hedge’s property investment approach across hospitality, residential and commercial real estate.",
      about: "Meet Harbor & Hedge, an African hospitality and real estate company developing and operating hotels, residences and workspaces.",
      leadership: "Meet the Harbor & Hedge board and executive team responsible for the company’s hotels, residences and commercial properties.",
      contact: "Contact Harbor & Hedge about hotel stays, events, residences, commercial leasing, investments or developments.",
      faq: "Find answers about Harbor & Hedge stays, check-in, airport transfers, family arrangements and reservations.",
      terms: "Read the terms for using the Harbor & Hedge website and making enquiries about our properties.",
      privacy: "Read how Harbor & Hedge handles information shared through enquiries and mailing-list sign-ups.",
    };
    const prop =
      section === "property" && detail
        ? harborProperties.find((p) => p.id === detail)
        : undefined;
    const title = prop ? `${prop.name} | Harbor & Hedge` : titles[section] || "Harbor & Hedge";
    const description = prop?.summary || descriptions[section] || descriptions[""];
    const image = `https://harborhedge.vercel.app${prop ? harborMedia.src(prop.heroImage) : "/harbor-assets/lagos-1920.jpg"}`;
    const canonical = `https://harborhedge.vercel.app${section ? `/${cleanPath}` : "/"}`;
    document.title = title;

    const setMeta = (key: string, value: string, property = false) => {
      const attribute = property ? "property" : "name";
      let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.content = value;
    };
    setMeta("description", description);
    setMeta("theme-color", "#dfcbb6");
    setMeta("og:type", "website", true);
    setMeta("og:site_name", "Harbor & Hedge", true);
    setMeta("og:title", title, true);
    setMeta("og:description", description, true);
    setMeta("og:url", canonical, true);
    setMeta("og:image", image, true);
    setMeta("og:image:alt", `${prop?.name || "Harbor & Hedge"} property image`, true);
    setMeta("og:locale", "en_US", true);
    setMeta("robots", "index,follow");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", title);
    setMeta("twitter:description", description);
    setMeta("twitter:image", image);
    let canonicalTag = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.rel = "canonical";
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = canonical;
    const favicon = document.getElementById("site-favicon") as HTMLLinkElement | null;
    if (favicon) { favicon.href = "/harbor-favicon.svg"; favicon.type = "image/svg+xml"; }
    const shortcut = document.getElementById("site-shortcut-icon") as HTMLLinkElement | null;
    if (shortcut) shortcut.href = "/harbor-favicon.svg";
    const appleIcon = document.getElementById("site-apple-icon") as HTMLLinkElement | null;
    if (appleIcon) appleIcon.href = "/harbor-favicon.svg";
  }, [section, detail]);

  const navigate = (to: string) => {
    const url = href(to);
    window.history.pushState({}, "", url);
    setLoc(url);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  let content: ReactNode = <NotFound onNav={navigate} />;
  if (!section) content = <Home onNav={navigate} />;
  else if (section === "stay") content = <Stay onNav={navigate} search={rawSearch} />;
  else if (section === "live") content = <Live onNav={navigate} />;
  else if (section === "developments")
    content = <Developments onNav={navigate} />;
  else if (section === "investments")
    content = <Investments onNav={navigate} />;
  else if (section === "property" && detail)
    content = <PropertyDetail id={detail} onNav={navigate} />;
  else if (section === "about") content = <About onNav={navigate} />;
  else if (section === "leadership") content = <Leadership />;
  else if (section === "contact") content = <Contact search={`?${rawSearch}`} />;
  else if (section === "faq" || section === "terms" || section === "privacy") content = <InformationPage page={section} />;

  return (
    <div className={`harbor-site ${!section ? "hh-home" : "hh-inner"} ${hasImageHero ? "hh-image-hero-page" : ""}`}>
      <UniverseRibbon current="harbor" />
      <header className={`hh-header ${scrolled ? "hh-header-scrolled" : ""}`}>
        <div className="hh-wrap">
          <Brand />
          <nav
            id="hh-primary-navigation"
            className={`hh-nav ${menuOpen ? "open" : ""}`}
            aria-label="Harbor & Hedge navigation"
          >
            {navItems.map(([id, label]) => (
              <NavLink
                key={id}
                to={id}
                current={section === id}
                onNav={navigate}
              >
                {label}
              </NavLink>
            ))}
            <NavLink
              className="hh-nav-cta"
              to="stay"
              onNav={navigate}
            >
              Book <ArrowUpRight size={15} aria-hidden="true" />
            </NavLink>
          </nav>
          <button
            type="button"
            className="hh-menu-btn"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="hh-primary-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main key={cleanPath} className="hh-page-content">{content}</main>

      <footer className="hh-footer hh-footer-new">
        <div className="hh-wrap">
          <NewsletterSignup />
          <div className="hh-footer-main">
            <div className="hh-footer-identity"><Brand /><p>Hotels, homes and places to work.</p>
              <NavLink className="hh-footer-contact" to="contact" onNav={navigate}>Contact &amp; enquiries <ArrowUpRight size={16}/></NavLink>
            </div>
            <nav aria-label="Explore Harbor" className="hh-footer-col"><p className="hh-footer-title">Explore</p>
              <NavLink to="stay" onNav={navigate}>Hotels &amp; resorts</NavLink>
              <NavLink to="live" onNav={navigate}>Residences &amp; offices</NavLink>
              <NavLink to="developments" onNav={navigate}>Land &amp; development</NavLink>
              <NavLink to="investments" onNav={navigate}>Real estate investment</NavLink>
            </nav>
            <nav aria-label="Company" className="hh-footer-col"><p className="hh-footer-title">Company</p>
              <NavLink to="about" onNav={navigate}>About the group</NavLink>
              <NavLink to="leadership" onNav={navigate}>Leadership</NavLink>
              <a href={danhassanUrl}>Danhassan &amp; Co. <ArrowUpRight size={13}/></a>
            </nav>
            <div className="hh-footer-col"><p className="hh-footer-title">Concierge</p>
              <p>The Harbor Palace<br/>Lagos, Nigeria</p>
              <a href="mailto:concierge@harborhedge.com">concierge@harborhedge.com</a>
            </div>
            <nav aria-label="Guest information and policies" className="hh-footer-col"><p className="hh-footer-title">Information</p>
              <NavLink to="faq" onNav={navigate}>Frequently asked questions</NavLink>
              <NavLink to="terms" onNav={navigate}>Terms of use</NavLink>
              <NavLink to="privacy" onNav={navigate}>Privacy notice</NavLink>
            </nav>
          </div>
          <div className="hh-footer-bottom">
            <p>© {new Date().getFullYear()} Harbor &amp; Hedge Limited</p>
            <GuestPreferences />
            <button type="button" onClick={() => window.scrollTo({top: 0, behavior: "smooth"})}>Back to top ↑</button>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NewsletterSignup() {
  const [submitted, setSubmitted] = useState(false);
  return <form className="hh-newsletter" onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
    <div><p className="hh-footer-title">A note from Harbor</p><p>New places to stay, seasonal offers and news from our properties. Sent occasionally.</p></div>
    {submitted ? <p role="status">Thank you. You’re on the list.</p> : <><label className="hh-sr-only" htmlFor="hh-news-email">Email address</label><input id="hh-news-email" type="email" placeholder="Your email address" required/><button type="submit">Sign up <ArrowUpRight size={15}/></button></>}
  </form>;
}

function GuestPreferences() {
  const [language, setLanguage] = useState(() => getPreference("hh-reply-language", "English"));
  const [currency, setCurrency] = useState(() => getPreference("hh-quote-currency", "USD"));
  const updateLanguage = (value: string) => { setLanguage(value); try { window.localStorage.setItem("hh-reply-language", value); } catch {} };
  const updateCurrency = (value: string) => { setCurrency(value); try { window.localStorage.setItem("hh-quote-currency", value); } catch {} };
  return <div className="hh-guest-preferences" aria-label="Enquiry preferences">
    <label>Reply language<select value={language} onChange={e => updateLanguage(e.target.value)}><option>English</option><option>French</option></select></label>
    <label>Quote currency<select value={currency} onChange={e => updateCurrency(e.target.value)}>{["USD","NGN","GHS","KES","RWF","ETB","EGP","MAD","ZAR","EUR"].map(code => <option key={code}>{code}</option>)}</select></label>
  </div>;
}
