import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, MapPin, Menu, Pause, Play, X } from "lucide-react";
import {
  developmentStages,
  harborBoard,
  harborMedia,
  harborProperties,
  liveProperties,
  stayProperties,
  type HarborProperty,
} from "./content";
import "./harbor.css";

const base = "/harbor";
const href = (path = "") => (path ? `${base}/${path.replace(/^\//, "")}` : base);

const navItems = [
  ["stay", "Stay"],
  ["live", "Live"],
  ["developments", "Developments"],
  ["investments", "Investments"],
];

function Brand() {
  return (
    <a className="hh-brand" href={base} aria-label="Harbor & Hedge home">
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
      fetchPriority={priority ? "high" : undefined}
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
    </article>
  );
}

function NavLink({
  to,
  children,
  className = "",
  current,
  onNav,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  current?: boolean;
  onNav: (to: string) => void;
}) {
  return (
    <a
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
    <section className="hh-hero hh-showcase" aria-label="Property collection">
      <div className="hh-slide-images" aria-hidden="true">
        {slides.map((p, i) => <img key={p.id} className={i === index ? "active" : ""}
          src={harborMedia.src(p.heroImage)} srcSet={harborMedia.srcSet(p.heroImage)}
          sizes="100vw" alt="" loading={i === 0 ? "eager" : "lazy"} />)}
      </div>
      <div className="hh-hero-shade" />
      <div className="hh-wrap hh-showcase-inner">
        <div className="hh-showcase-copy">
          <h1>Hotels, residences<br /><em>&amp; resorts.</em></h1>
          <NavLink className="hh-btn hh-btn-light" to="stay" onNav={onNav}>Explore destinations <ArrowUpRight size={16} /></NavLink>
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
  { title: "Hotels & resorts", image: "lobby", label: "Hospitality", route: "stay", action: "Explore hotels",
    copy: "City hotels and coastal retreats with accommodation, dining, wellness and event spaces." },
  { title: "Residential properties", image: "estate-new", label: "Residential", route: "live", action: "Explore properties",
    copy: "Private homes and serviced residences, supported by professional estate management." },
  { title: "Commercial real estate", image: "commercial-new", label: "Workspaces", route: "property/commercial", action: "View commercial district",
    copy: "Office and retail destinations with flexible space and integrated facilities management." },
  { title: "Land & development", image: "estate-new", label: "Development", route: "developments", action: "Explore development",
    copy: "Site acquisition, masterplanning and delivery for residential and mixed-use destinations." },
  { title: "Real estate investment", image: "palace-estate", label: "Investment", route: "investments", action: "Explore the REIT",
    copy: "An investment platform focused on income-producing hospitality, residential and commercial assets." }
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
          <div className="hh-showcase-heading"><h2>Explore Harbor &amp; Hedge</h2></div>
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
    <h2>Good places are<br/><em>well cared for.</em></h2>
    <p>Our teams look after the details that make a property work, from building systems and grounds to the welcome at the door.</p>
    <NavLink className="hh-link" to="contact?category=Facilities+Management" onNav={onNav}>Facilities management enquiries <ArrowUpRight size={15}/></NavLink>
  </div></section>;
}

function Home({ onNav }: { onNav: (to: string) => void }) {
  return (
    <>
      <PropertyHero onNav={onNav} />
      <section className="hh-wrap hh-home-booking">
        <form className="hh-booking-bar" onSubmit={e => { e.preventDefault(); const d=new FormData(e.currentTarget); onNav(`contact?property=${d.get("property")}&category=Stays+%26+Suites&checkin=${d.get("checkin")}&checkout=${d.get("checkout")}&guests=${d.get("guests")}`); }}>
          <label>Destination<select name="property">{stayProperties.map(p=><option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
          <label>Check-in<input type="date" name="checkin" required/></label><label>Check-out<input type="date" name="checkout" required/></label>
          <label>Guests<select name="guests"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
          <button type="submit">Check availability <ArrowUpRight size={15}/></button>
        </form>
      </section>
      <section className="hh-wrap hh-region-row"><p className="hh-eyebrow">Find your destination</p><div>{[["West Africa","stay?region=west"],["East Africa","stay?region=east"],["North Africa","stay?region=north"]].map(([label,path])=><NavLink key={label} to={path} onNav={onNav}>{label}<ArrowUpRight size={16}/></NavLink>)}</div></section>

      <HarborServices onNav={onNav} />

      <FacilitiesEditorial onNav={onNav} />

      <section className="hh-residence-story" aria-labelledby="hh-residence-title">
        <div className="hh-wrap">
          <div className="hh-story-frame">
            <Img name="family-residence" alt="A family relaxing in a waterfront residence lounge" />
            <div className="hh-story-shade" />
            <div className="hh-story-copy">
              <p className="hh-eyebrow hh-eyebrow-light">HH Residences</p>
              <h2 id="hh-residence-title">Private homes, hotel care</h2>
              <p>Gated streets, mature shade and reliable utilities across Abuja and Casablanca.</p>
              <NavLink className="hh-btn hh-btn-light" to="live" onNav={onNav}>View residences <ArrowUpRight size={16} /></NavLink>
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
  const regionOf = (place: string) => /Morocco|Egypt/.test(place) ? "north" : /Rwanda|Ethiopia/.test(place) ? "east" : "west";
  const visible = stayProperties.filter(p => (filter === "all" || p.filter === filter) && (region === "all" || regionOf(p.place) === region) && p.name.toLowerCase().includes(query.toLowerCase()));
  return <div className="hh-directory">
    <section className="hh-directory-hero">
      <Img name="palace-estate" alt="The Harbor Palace on Lagos Lagoon" priority />
      <div className="hh-group-overlay"/>
      <div className="hh-wrap"><p className="hh-eyebrow hh-eyebrow-light">The collection</p><h1>Hotels &amp; resorts</h1>
        </div>
    </section>
    <div className="hh-wrap hh-directory-body">
      <form className="hh-booking-bar" onSubmit={e => { e.preventDefault(); const data = new FormData(e.currentTarget); onNav(`contact?property=${data.get("property")}&category=Stay+enquiry&guests=${data.get("guests")}`); }}>
        <label>Destination<select name="property">{stayProperties.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <label>Arrival<input type="date" name="arrival" required/></label><label>Departure<input type="date" name="departure" required/></label>
        <label>Guests<select name="guests"><option>1</option><option>2</option><option>3</option><option>4</option></select></label>
        <button type="submit">Check availability <ArrowUpRight size={15}/></button>
      </form>
      <div className="hh-directory-toolbar"><h2>Destinations <small>{visible.length}</small></h2>
        <div className="hh-filter-pills" role="group" aria-label="Filter destinations">
          {([["all","All"],["city","City hotels"],["resort","Resorts"]] as const).map(([id,label]) =>
            <button key={id} type="button" aria-pressed={filter === id} onClick={() => setFilter(id)}>{label}</button>)}
          {([ ["west","West Africa"],["east","East Africa"],["north","North Africa"] ] as const).map(([id,label]) => <button key={id} type="button" aria-pressed={region === id} onClick={() => setRegion(region === id ? "all" : id)}>{label}</button>)}
        </div>
        <input className="hh-stay-search" aria-label="Search hotels" placeholder="Find a hotel" value={query} onChange={e => setQuery(e.target.value)} />
      </div>
      <section className="hh-stay-offers"><p className="hh-eyebrow">A little longer</p><h2>Stay awhile.</h2><p>Ask about extended stays, private gatherings and pairing a Kigali visit with time at Lake Kivu.</p><NavLink className="hh-link" to="contact?category=Experiences+%26+offers" onNav={onNav}>Ask the concierge <ArrowUpRight size={15}/></NavLink></section>
      <div className="hh-directory-grid">{visible.map(p => <PropertyCard key={p.id} property={p} onNav={onNav}/>)}</div>
    </div>
  </div>;
}

function Live({ onNav }: { onNav: (to: string) => void }) {
  const [filter, setFilter] = useState("All");
  const visible = liveProperties.filter(p => filter === "All" || (filter === "Residential" ? p.filter === "residential" : p.filter === "commercial"));
  return <div className="hh-wrap hh-editorial-page">
    <section className="hh-editorial-intro"><div><h1>Homes &amp; <em>offices.</em></h1></div>
      <p>From Abuja homes to Casablanca courtyards and Lagos workspaces, our property teams stay close to the places they manage.</p></section>
    <div className="hh-filter-pills hh-live-filters">{["All","Residential","Commercial"].map(label=><button key={label} type="button" aria-pressed={filter===label} onClick={()=>setFilter(label)}>{label}</button>)}</div>
    <div className="hh-property-rows">{visible.map((p,i) =>
      <article className="hh-property-row" key={p.id}>
        <NavLink to={"property/"+p.id} onNav={onNav} className="hh-row-image"><Img name={p.heroImage} alt={p.name}/></NavLink>
        <div><p className="hh-eyebrow">0{i+1} · {p.place}</p><h2>{p.name}</h2><p>{p.summary}</p>
          <NavLink className="hh-link" to={"property/"+p.id} onNav={onNav}>View property <ArrowUpRight size={15}/></NavLink>
          <NavLink className="hh-link" to={`contact?property=${p.id}&category=Viewing+request`} onNav={onNav}>Schedule a viewing <ArrowUpRight size={15}/></NavLink></div>
      </article>)}</div>
  </div>;
}

function Developments({ onNav }: { onNav: (to: string) => void }) {
  return <div className="hh-development-page">
    <section className="hh-development-hero"><Img name="estate-new" alt="Landscaped residential development" priority/>
      <div className="hh-group-overlay"/><div className="hh-wrap hh-development-title"><h1>Built to<br/><em>be kept.</em></h1></div>
    </section>
    <section className="hh-wrap hh-process"><div><p className="hh-eyebrow">Developments</p><h2>From land to opening day</h2>
      <NavLink className="hh-link" to="contact?category=Development+%26+Land" onNav={onNav}>Development enquiries <ArrowUpRight size={15}/></NavLink></div>
      <div className="hh-process-steps">{developmentStages.map(([num,title,copy]) => <details key={num} open={num === "01" ? true : undefined}>
        <summary><span>{num}</span>{title}</summary><p>{copy}</p>
      </details>)}</div>
    </section>
  </div>;
}

function Investments({ onNav }: { onNav: (to: string) => void }) {
  return <div className="hh-invest-page">
    <section className="hh-wrap hh-invest-intro"><div><p className="hh-eyebrow">Investment platform</p><h1>Harbor &amp; Hedge REIT</h1>
      <p>Income-producing hospitality, residential and commercial real estate.</p>
      <NavLink className="hh-btn" to="contact?category=REIT+%26+Institutional" onNav={onNav}>Investor enquiries <ArrowUpRight size={16}/></NavLink></div>
      <Img name="commercial-new" alt="HH Commercial District offices" priority/>
    </section>
    <section className="hh-wrap hh-invest-areas"><h2>Investment focus</h2>
      <div>{[["Hospitality","Hotels and resorts with established operating teams.","stay"],["Commercial","Office and retail properties for institutional occupiers.","property/commercial"],["Residential","Managed communities and serviced apartments.","property/residences"]].map(([title,copy,route],i) =>
        <article key={title}><span>0{i+1}</span><h3>{title}</h3><p>{copy}</p><NavLink className="hh-link" to={route} onNav={onNav}>Explore <ArrowUpRight size={15}/></NavLink></article>)}</div>
    </section>
  </div>;
}

function PropertyDetail({
  id,
  onNav,
}: {
  id: string;
  onNav: (to: string) => void;
}) {
  const property = harborProperties.find((p) => p.id === id);
  if (!property) return <NotFound onNav={onNav} />;

  return (
    <>
      <section className="hh-detail-cover">
        <Img name={property.heroImage} alt={property.name} priority/><div className="hh-group-overlay"/>
        <div className="hh-wrap">
          <NavLink className="hh-detail-back" aria-label={(property.collection === "stay" || property.collection === "resort") ? "Back to destinations" : "Back to properties"} to={(property.collection === "stay" || property.collection === "resort") ? "stay" : "live"} onNav={onNav}><ArrowLeft size={30} strokeWidth={1.7}/></NavLink>
          <p className="hh-eyebrow hh-eyebrow-light">{property.place}</p><h1>{property.name}</h1>
        </div>
      </section>
      <section className="hh-wrap hh-detail-overview">
        <div><p className="hh-eyebrow">{property.type}</p><h2>{property.subtitle}</h2>
          <NavLink className="hh-btn" to={"contact?property="+property.id} onNav={onNav}>Enquire <ArrowUpRight size={15}/></NavLink></div>
        <div><p className="hh-detail-summary">{property.summary}</p>
          <dl className="hh-detail-specs">{property.facts.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        </div>
      </section>

      <section className="hh-split">
        <div className="hh-split-media">
          <Img name={property.galleryImage} alt={`${property.name} interiors`} />
        </div>
        <div className="hh-split-copy">
          <p className="hh-eyebrow">Highlights &amp; amenities</p>
          <h2>Facilities &amp; services.</h2>
          <ul className="hh-checklist">
            {property.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      {property.rooms && (
        <section className="hh-wrap hh-section">
          <div className="hh-head">
            <div>
              <p className="hh-eyebrow">Accommodation</p>
              <h2>
                Rooms, suites &amp; <em>villas.</em>
              </h2>
            </div>
          </div>
          <div className="hh-suites-grid">
            {property.rooms.map((room) => (
              <article className="hh-suite-card" key={room.name}>
                <p className="hh-suite-meta">
                  {room.size} · {room.view}
                </p>
                <h3>{room.name}</h3>
                <NavLink className="hh-link" to={`contact?property=${property.id}&category=Suite+request&room=${encodeURIComponent(room.name)}`} onNav={onNav}>Request this suite <ArrowUpRight size={15}/></NavLink>
              </article>
            ))}
          </div>
        </section>
      )}

      {property.dining && (
        <section className="hh-split hh-split-dark">
          <div className="hh-split-copy">
          <p className="hh-eyebrow hh-eyebrow-light">Dining</p>
            {property.dining.map((venue) => (
              <div key={venue.name} style={{ marginTop: 8 }}>
                <p className="hh-eyebrow hh-eyebrow-light">{venue.style}</p>
                <h3 style={{ margin: "6px 0 8px" }}>{venue.name}</h3>
                <p>{venue.description}</p>
              </div>
            ))}
          </div>
          <div className="hh-split-media">
            <Img name={property.secondaryImage} alt={`${property.name} suite`} />
          </div>
        </section>
      )}
      {(property.collection === "stay" || property.collection === "resort") && <>
        <section className="hh-wrap hh-guest-notes"><p className="hh-eyebrow">Before you arrive</p><h2>Guest information</h2>
          <div><p><strong>Check-in</strong><span>From 3:00 pm</span></p><p><strong>Check-out</strong><span>By 12:00 pm</span></p><p><strong>Airport transfers</strong><span>Ask our concierge to arrange a car.</span></p><p><strong>Families</strong><span>Children are welcome. Contact the property for family room options.</span></p></div>
        </section>
        <section className="hh-wrap hh-related"><p className="hh-eyebrow">Continue the journey</p><h2>Also discover</h2><div>{stayProperties.filter(p => p.id !== property.id && (property.place.includes("Rwanda") ? ["kivu","kigali"].includes(p.id) : property.place.includes("Nigeria") ? ["abuja","lagos"].includes(p.id) : p.collection === "resort")).slice(0,2).map(p => <PropertyCard key={p.id} property={p} onNav={onNav}/>)}</div></section>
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
        <div><p className="hh-eyebrow">A Danhassan &amp; Co. company</p><h2>Own it. Build it. Run it.</h2></div>
        <div><p>Harbor &amp; Hedge grew from Danhassan &amp; Co.’s real estate business. We now develop and operate hotels, residences and commercial property across several African markets.</p>
          <NavLink className="hh-link" to="leadership" onNav={onNav}>Meet the board <ArrowUpRight size={15} /></NavLink>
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
  const [selected, setSelected] = useState(0);
  const person = harborBoard[selected];
  return (
    <div className="hh-wrap hh-leadership-page">
      <section className="hh-leadership-heading">
        <p className="hh-eyebrow">Harbor &amp; Hedge</p><h1>Leadership &amp; governance</h1>
      </section>
      <section className="hh-ceo-profile">
        <div className="hh-ceo-photo"><img src={harborMedia.folakePortrait} alt="Arc. Folake Williams" /></div>
        <div><p className="hh-eyebrow">Executive leadership</p><h2>Arc. Folake Williams</h2>
          <p className="hh-role">Managing Director &amp; CEO</p>
          <p>A long-serving Danhassan &amp; Co. executive, Arc. Folake Williams previously led the group’s real estate division before its carve-out to form Harbor &amp; Hedge. As Managing Director and CEO, she oversees the portfolio from development and investment through hotel operations, residential management and commercial asset performance, aligning each property with the group’s long-term standards.</p>
        </div>
      </section>
      <section className="hh-board-section">
        <h2>Board of directors</h2>
        <div className="hh-board-layout">
          <div className="hh-board-list" role="group" aria-label="Select a director">
            {harborBoard.map((member, i) => <button key={member.name} type="button" aria-pressed={i === selected} onClick={() => setSelected(i)}>
              <span>{member.name}</span><ArrowRight size={16}/></button>)}
          </div>
          <article className="hh-board-bio" key={person.name}><p className="hh-eyebrow">{person.role}</p><h3>{person.name}</h3><p>{person.bio}</p></article>
        </div>
      </section>
    </div>
  );
}

function Contact({ search }: { search: string }) {
  const params = new URLSearchParams(search);
  const initialProperty = params.get("property") || "lagos";
  const initialCategory = params.get("category") || "Stays & Suites";
  const initialGuests = params.get("guests") || "";
  const initialRoom = params.get("room") || "";
  const [status, setStatus] = useState("");
  const [reference, setReference] = useState("");
  const [desk, setDesk] = useState(initialCategory);
  const [submittedSummary, setSubmittedSummary] = useState("");
  const categories = ["Stays & Suites","Events & Weddings","Residential & Commercial Leasing","REIT & Development"];

  const propName =
    harborProperties.find((p) => p.id === initialProperty)?.name ||
    "Harbor & Hedge";

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const ref = `HH-${Date.now().toString(36).toUpperCase()}`;
    const summary = `Reference: ${ref}\nName: ${data.get("name")}\nEmail: ${data.get("email")}\nProperty: ${data.get("property")}\nDesk: ${data.get("category")}\nArrival: ${params.get("checkin") || "Not specified"}\nDeparture: ${params.get("checkout") || "Not specified"}\nGuests: ${data.get("guests") || initialGuests || "Not specified"}\nRoom: ${initialRoom || "Not specified"}\n\n${data.get("message")}`;
    setReference(ref); setSubmittedSummary(summary); setStatus("Your enquiry is ready. Save a copy or email our concierge.");
  };

  return (
    <div className="hh-wrap">
      <section className="hh-page-intro">
        <p className="hh-eyebrow">Concierge &amp; Enquiries</p>
        <h1>
          Enquiries
        </h1>
        <p>
          Stays, private events, leasing and investor relations.
        </p>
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
            <a className="hh-link" href="/portfolio#property">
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
              <select name="property" defaultValue={propName}>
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
  return <main className="hh-wrap hh-info-page"><p className="hh-eyebrow">Harbor &amp; Hedge</p><h1>{title}</h1>
    {page === "faq" ? <div className="hh-faq-list">{faqs.map(([q,a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div> :
      <div className="hh-policy-copy">{page === "terms" ? <><h2>Using this website</h2><p>This website provides general information about Harbor &amp; Hedge properties, services and enquiries. Details, facilities, rates and availability may vary by property and can change. A reservation is confirmed only when the property sends written confirmation.</p><h2>Enquiries and bookings</h2><p>Submitting an enquiry does not guarantee a reservation. Property-specific booking, payment, cancellation and house rules apply and will be shared during confirmation.</p><h2>Website content</h2><p>Website text, design and images are provided for information and may not be reused without permission. Links to other websites are provided for convenience.</p><h2>Contact</h2><p>Questions about these terms can be sent to concierge@harborhedge.com.</p></> : <><h2>Information you provide</h2><p>When you send an enquiry or join our mailing list, we may receive your name, contact details, travel preferences and the information you include in your message.</p><h2>How we use it</h2><p>We use enquiry details to respond to requests and coordinate with the relevant property. Mailing-list details are used to send Harbor &amp; Hedge updates when you sign up.</p><h2>Sharing and retention</h2><p>We share relevant enquiry details with the property or team needed to respond. We retain information for as long as needed to handle the request and meet applicable record-keeping requirements.</p><h2>Your choices</h2><p>You may ask us to update or remove your mailing-list details, or ask questions about personal information, by contacting concierge@harborhedge.com.</p></>}</div>}
  </main>;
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

  useEffect(() => {
    const onPop = () => setLoc(window.location.pathname + window.location.search);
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
    const titles: Record<string, string> = {
      "": "Harbor & Hedge — Hotels, Residences & Estates",
      stay: "Stay | Harbor & Hedge",
      live: "Live | Harbor & Hedge",
      developments: "Developments | Harbor & Hedge",
      investments: "Investments | Harbor & Hedge",
      about: "The Group | Harbor & Hedge",
      leadership: "Leadership | Harbor & Hedge",
      contact: "Concierge & Contact | Harbor & Hedge",
      faq: "FAQ | Harbor & Hedge",
      terms: "Terms | Harbor & Hedge",
      privacy: "Privacy | Harbor & Hedge",
    };
    const prop =
      section === "property" && detail
        ? harborProperties.find((p) => p.id === detail)
        : undefined;
    document.title = prop
      ? `${prop.name} | Harbor & Hedge`
      : titles[section] || "Harbor & Hedge";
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
    <div className={`harbor-site ${!section ? "hh-home" : "hh-inner"}`}>
      <header className={`hh-header ${scrolled ? "hh-header-scrolled" : ""}`}>
        <div className="hh-wrap">
          <Brand />
          <nav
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
              current={section === "contact"}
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
            <div className="hh-footer-identity"><Brand /><p>Hospitality &amp; real estate</p>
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
              <a href="/portfolio#property">Danhassan &amp; Co. <ArrowUpRight size={13}/></a>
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
          <div className="hh-footer-bottom"><p>© {new Date().getFullYear()} Harbor &amp; Hedge Properties Limited</p>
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
    <div><p className="hh-footer-title">Notes from Harbor</p><p>Occasional news from our hotels and residences.</p></div>
    {submitted ? <p role="status">Thank you. You’re on the list.</p> : <><label className="hh-sr-only" htmlFor="hh-news-email">Email address</label><input id="hh-news-email" type="email" placeholder="Your email address" required/><button type="submit">Sign up <ArrowUpRight size={15}/></button></>}
  </form>;
}


