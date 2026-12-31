import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowUpRight,
  Menu,
  X,
  Plus,
  Minus,
  MapPin,
  Mail,
  ShieldCheck,
  Zap,
  Globe2,
} from "lucide-react";
import {
  saeMedia,
  saeTimeline,
  saeArticles,
  saeCommitments,
  saeBoard,
  saeExecutives,
} from "./content";
import "./sae.css";
import UniverseRibbon from "../components/UniverseRibbon";
import PowerNetwork from "./PowerNetwork";
import atlanticBrand from "../images/atlantic-generation-sae-brand.svg";
import satcoBrand from "../images/satco-sae-brand.svg";
import kanoBrand from "../images/kano-electric-sae-brand.svg";
import renewablesBrand from "../images/sae-renewables-sae-brand.svg";

const base = "/sae";
const href = (page = "") => (page ? `${base}/${page}` : base);

const navigation = [
  ["network", "Our network"],
  ["responsibility", "Responsibility"],
  ["leadership", "Leadership"],
];

const operatingCompanies = [
  { id: "atlantic-generation", name: "Atlantic Generation Company Limited", short: "Atlantic Generation", role: "Power generation", image: atlanticBrand, copy: "Operates thermal and hydroelectric generation facilities, supplying electricity to the grid and industrial customers." },
  { id: "satco", name: "South Atlantic Transmission Co. Ltd", short: "SATCo", role: "Transmission", image: satcoBrand, copy: "Connects generation to demand through high voltage transmission infrastructure and interconnection services." },
  { id: "kano-electric", name: "Kano Electric", short: "Kano Electric", role: "Distribution", image: kanoBrand, copy: "Manages electricity distribution and customer service across its regional network." },
  { id: "sae-renewables", name: "SAE Renewables", short: "SAE Renewables", role: "Renewable energy", image: renewablesBrand, copy: "Develops solar, wind and storage projects to expand the portfolio of renewable power." },
];

const companyProfiles = [
  {
    overview: "Atlantic Generation operates the generation fleet that supplies power to grid and industrial customers.",
    history: "Established in 2005 as SAE’s generation arm, Atlantic Generation began with the acquisition of an operating thermal station. A later hydro acquisition broadened its fleet and brought water management expertise into the business.",
    operations: "Today its teams oversee plant operations, planned maintenance and commercial supply. The fleet serves grid demand and industrial customers through a mix of thermal and hydroelectric assets.",
    leader: "Tunde Balogun",
    leaderRole: "Managing Director & CEO",
  },
  {
    overview: "SATCo connects generation facilities with the wider electricity system through its transmission network.",
    history: "Formed in 2008 to consolidate SAE’s transmission interests, SATCo grew through the acquisition of regional interconnection assets and the expansion of its substation network.",
    operations: "Its teams manage high voltage lines, substations and connections between generation and distribution. Network planning guides investment in reinforcement and new connections.",
    leader: "Chinedu Okafor",
    leaderRole: "Managing Director & CEO",
  },
  {
    overview: "Kano Electric brings electricity to homes, businesses and industrial customers across its regional distribution network.",
    history: "Kano Electric joined SAE in 2013 through the acquisition of a regional distribution business. Its integration brought customer service, metering and network operations under one management team.",
    operations: "The company serves communities and industrial customers across its network. Current priorities include improving metering coverage, maintaining feeders and making service enquiries easier to resolve.",
    leader: "Hauwa Ibrahim",
    leaderRole: "CEO",
  },
  {
    overview: "SAE Renewables develops renewable generation and storage projects to broaden the group’s energy portfolio.",
    history: "Launched in 2018, SAE Renewables grew from the group’s solar development programme. The acquisition of a local project developer in 2021 added project teams and a pipeline of solar opportunities.",
    operations: "Its portfolio covers solar, wind and storage development. The team works with network operators and customers to bring projects into service where they can meet demand.",
    leader: "Zainab Idris",
    leaderRole: "CEO",
  },
];

const pageTitles: Record<string, string> = {
  "": "Reliable power for what comes next",
  about: "Our business",
  network: "Our network",
  operations: "Our network",
  responsibility: "Responsibility & safety",
  leadership: "Leadership",
  investors: "Investor relations",
  perspectives: "Perspectives",
  contact: "Contact",
};

function CompanyCarousel() {
  const [selected, setSelected] = useState(0);
  const company = operatingCompanies[selected];
  const move = (direction: number) => setSelected(current => (current + direction + operatingCompanies.length) % operatingCompanies.length);
  return <div className="sae-company-carousel" aria-label="Explore operating companies">
    <div className="sae-carousel-art" key={company.id}><img src={company.image} alt="" /></div>
    <div className="sae-carousel-info" aria-live="polite">
      <p className="sae-kicker">{company.role}</p>
      <h3>{company.name}</h3>
      <p>{company.copy}</p>
      <a className="sae-carousel-link" href={`${href("network")}#${company.id}`}>View company <ArrowUpRight size={18} /></a>
    </div>
    <div className="sae-carousel-controls">
      <span>0{selected + 1} / 0{operatingCompanies.length}</span>
      <div>
        <button type="button" onClick={() => move(-1)} aria-label="Previous company">←</button>
        <button type="button" onClick={() => move(1)} aria-label="Next company">→</button>
      </div>
    </div>
  </div>;
}

function Brand() {
  return (
    <a className="sae-brand" href={base} aria-label="South Atlantic Energy home">
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <path
          d="M3 46 18 22c5-8 13-11 22-7-7 0-12 4-16 11L14 44c-2 3-5 4-8 4H2z"
          fill="currentColor"
        />
        <path
          d="m35 3 17 27c5 8 3 17-4 23 3-7 1-13-3-20L33 14c-2-4-1-8 2-11z"
          fill="currentColor"
        />
        <path
          d="M20 38c-1 7 3 12 11 12h17c5 0 8 2 11 7l3 5H34c-10 0-17-8-14-24z"
          fill="currentColor"
        />
      </svg>
      <span className="sae-brand-text"><strong>SAE</strong></span>
    </a>
  );
}

function Action({
  page,
  children,
  light = false,
}: {
  page: string;
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <a className={`sae-action ${light ? "sae-action-light" : ""}`} href={href(page)}>
      {children}
      <ArrowUpRight size={18} aria-hidden="true" />
    </a>
  );
}

function PageIntro({
  kicker,
  title,
  copy,
}: {
  kicker: string;
  title: string;
  copy: string;
}) {
  return (
    <section className="sae-page-intro sae-wrap">
      <p className="sae-kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="sae-lead">{copy}</p>
    </section>
  );
}

function ConnectBand() {
  return (
    <section className="sae-connect">
      <div className="sae-wrap sae-connect-inner">
        <div>
          <p className="sae-kicker">Partnerships &amp; off-take</p>
          <h2>
            Powering industry, grids,
            <br />
            and <em>long-term growth.</em>
          </h2>
        </div>
        <a className="sae-button" href={href("contact")}>
          Start a conversation <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

function Home() {
  const [transitionOpen, setTransitionOpen] = useState(false);

  return (
    <>
      <section className="sae-hero">
        <img
          className="sae-hero-media"
          src={saeMedia.gridHero}
          alt="High-voltage electricity transmission towers aligned across a dusk horizon"
        />
        <div className="sae-hero-scrim" />
        <svg className="sae-hero-grid-motion" viewBox="0 0 1200 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <path d="M-30 230 Q250 80 500 180 T1230 90" />
        </svg>
        <div className="sae-wrap sae-hero-body">
          <div>
            <h1>
              Reliable power for
              <br />
              what comes <em>next.</em>
            </h1>
          </div>
          <div className="sae-hero-aside">
            <p>
              We develop, own, and operate combined-cycle thermal, hydroelectric,
              solar, and transmission assets built for the industrial backbone of
              West Africa.
            </p>
            <div className="sae-hero-links">
              <a className="sae-button" href={href("network")}>
                Explore our network <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="introduction" className="sae-wrap sae-section sae-split">
        <div>
          <p className="sae-kicker">Our mandate</p>
          <h2 style={{ marginTop: 14 }}>
            Built for the grid we have.
            <br />
            Investing in the grid <em>Africa needs.</em>
          </h2>
        </div>
        <div className="sae-copy-stack">
          <p className="sae-lead">
            Economic progress is measured in uptime. When factories, hospitals,
            ports, and cities have steady power, everything else compounds.
          </p>
          <div>
            <Action page="about">Read our story</Action>
          </div>
        </div>
      </section>

      <section className="sae-section sae-section-paper">
        <div className="sae-wrap">
          <div className="sae-heading-row">
            <div>
              <p className="sae-kicker">Generation &amp; networks</p>
              <h2>
                A balanced, dispatchable
                <br />
                <em>energy portfolio.</em>
              </h2>
            </div>
            <Action page="network">Explore our network</Action>
          </div>

          <CompanyCarousel />

        </div>
      </section>

      <section className="sae-transition sae-wrap">
        <div className="sae-editorial-copy">
          <p className="sae-kicker">The energy transition</p>
          <h2>Progress with <em>reliability.</em></h2>
          <p>
            We bring solar and hydropower into a dependable energy mix, supported by efficient generation and stronger grid connections.
          </p>
          <button className="sae-transition-toggle" type="button" aria-expanded={transitionOpen} aria-controls="sae-transition-details" onClick={() => setTransitionOpen(!transitionOpen)}>
            {transitionOpen ? "View less" : "View more"} {transitionOpen ? <Minus size={17}/> : <Plus size={17}/>}
          </button>
          {transitionOpen && <div className="sae-pillars" id="sae-transition-details">
            <div>
              <strong>Lower heat rates</strong>
              <span>Combined-cycle efficiency reduces fuel burn per megawatt-hour.</span>
            </div>
            <div>
              <strong>Clean daytime load</strong>
              <span>Utility solar directly offsets peak midday thermal generation.</span>
            </div>
            <div>
              <strong>Watershed stewardship</strong>
              <span>Responsible reservoir and river-flow management at hydro stations.</span>
            </div>
            <div>
              <strong>Zero-harm safety</strong>
              <span>Stop-work authority and quarterly HSE audits across every site.</span>
            </div>
            <Action page="responsibility">
              Our responsibility framework
            </Action>
          </div>}
        </div>
      </section>

      <ConnectBand />
    </>
  );
}

function About() {
  return (
    <>
      <PageIntro
        kicker="Our business"
        title="Engineered for permanence. Backed by patient capital."
        copy="South Atlantic Energy Plc is a Danhassan & Co. company focused on dependable power generation, high-voltage grid connectivity, and the long-term energy transition."
      />
      <div className="sae-wrap">
        <div className="sae-wide-photo">
          <img
            src={saeMedia.hydroDam}
            alt="Hydroelectric dam and calm reservoir surrounded by forest hills"
          />
        </div>
      </div>

      <section className="sae-wrap sae-section sae-split">
        <div>
          <p className="sae-kicker">A Danhassan &amp; Co. company</p>
          <h2 style={{ marginTop: 14 }}>
            Industrial discipline
            <br />
            across <em>every cycle.</em>
          </h2>
        </div>
        <div className="sae-copy-stack">
          <p className="sae-lead">
            Electricity infrastructure demands a thirty-year horizon, not a
            quarterly outlook.
          </p>
          <p className="sae-muted">
            As the flagship power and energy company within the Danhassan &amp; Co.
            group, South Atlantic Energy benefits from permanent industrial
            ownership, strong balance-sheet backing, and deep execution synergy
            with sister company Ironwood Engineering Limited on substation and
            transmission EPC delivery.
          </p>
          <p className="sae-muted">
            Our operating philosophy is straightforward: keep existing turbines
            safe and available, invest in lower-carbon generation where the
            economics and grid allow, and honour every commitment made to
            off-takers, regulators, and host communities.
          </p>
          <div>
            <a className="sae-action" href="/portfolio#power">
              View on Danhassan &amp; Co. <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="sae-section sae-section-dark">
        <div className="sae-wrap">
          <div className="sae-heading-row">
            <div>
              <p className="sae-kicker sae-kicker-light">Milestones</p>
              <h2>
                Two decades of building
                <br />
                <em>energy infrastructure.</em>
              </h2>
            </div>
          </div>
          <ol className="sae-timeline">
            {saeTimeline.map(([year, title, copy]) => (
              <li key={year}>
                <span className="sae-timeline-year">{year}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sae-wrap sae-section">
        <div className="sae-principles">
          <article>
            <Zap size={24} color="#596F62" aria-hidden="true" />
            <h3>Uptime above all</h3>
            <p>
              Customers depend on steady frequency and voltage. Preventive
              maintenance and spare-parts readiness are non-negotiable.
            </p>
          </article>
          <article>
            <ShieldCheck size={24} color="#596F62" aria-hidden="true" />
            <h3>Zero-harm culture</h3>
            <p>
              Safety precedes schedule and output at every plant, switchyard,
              and construction corridor we operate.
            </p>
          </article>
          <article>
            <Globe2 size={24} color="#596F62" aria-hidden="true" />
            <h3>Measured transition</h3>
            <p>
              We scale hydro, solar, wind, and storage in step with grid
              readiness so reliability improves as emissions intensity falls.
            </p>
          </article>
        </div>
      </section>

      <ConnectBand />
    </>
  );
}

function Operations() {
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    const selectFromHash = () => {
      const index = operatingCompanies.findIndex(company => company.id === window.location.hash.slice(1));
      if (index >= 0) setSelected(index);
    };
    selectFromHash();
    window.addEventListener("hashchange", selectFromHash);
    return () => window.removeEventListener("hashchange", selectFromHash);
  }, []);
  return (
    <>
      <PageIntro
        kicker="Our network"
        title="Our operating companies."
        copy="Our businesses carry electricity from generation to the customers who depend on it."
      />
      <PowerNetwork />
      <section className="sae-wrap sae-company-directory" aria-label="Operating company profiles">
        <div className="sae-directory-list">
          {operatingCompanies.map((op, index) => (
            <button type="button" key={op.id} id={op.id} aria-pressed={selected === index}
              aria-controls="sae-company-profile" onClick={() => setSelected(index)}>
              <span className="sae-directory-index">0{index + 1}</span>
              <span><small>{op.role}</small><strong>{op.short}</strong></span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </button>
          ))}
        </div>
        <article className="sae-directory-profile" id="sae-company-profile" aria-live="polite">
          <div className="sae-directory-photo"><img src={operatingCompanies[selected].image} alt="" loading="lazy" /></div>
          <div className="sae-directory-content">
            <p className="sae-directory-kicker">Company profile · 0{selected + 1}</p>
            <h2>{operatingCompanies[selected].name}</h2>
            <p className="sae-directory-lead">{companyProfiles[selected].overview}</p>
            <div className="sae-directory-sections">
              <div><h3>Company history</h3><p>{companyProfiles[selected].history}</p></div>
              <div><h3>Operations</h3><p>{companyProfiles[selected].operations}</p></div>
            </div>
            <div className="sae-directory-leader"><span>Current leadership</span><strong>{companyProfiles[selected].leader}</strong><small>{companyProfiles[selected].leaderRole}</small></div>
          </div>
        </article>
      </section>
      <ConnectBand />
    </>
  );
}

function Investors() {
  return (
    <>
      <PageIntro kicker="Investor relations" title="For our shareholders." copy="Explore South Atlantic Energy’s business structure, governance and shareholder information." />
      <section className="sae-wrap sae-section sae-split">
        <div><h2>Investor information</h2></div>
        <div className="sae-copy-stack">
          <p className="sae-lead">South Atlantic Energy is a publicly listed power business with interests across generation, transmission, distribution and renewables.</p>
          <p>For information about company reporting, shareholder matters or investor enquiries, contact the company team.</p>
          <a className="sae-action" href="mailto:enquiries@southatlanticenergy.co?subject=Investor%20enquiry">Contact investor relations <ArrowUpRight size={18}/></a>
          <Action page="leadership">Board and leadership</Action>
          <Action page="network">Our network</Action>
        </div>
      </section>
    </>
  );
}

function Responsibility() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <>
      <PageIntro
        kicker="Responsibility & safety"
        title="Stewardship you can measure at the gate."
        copy="Operating power stations carries lasting obligations to our workforce, the watersheds and corridors we share, and the climate legacy we leave behind."
      />
      <div className="sae-wrap">
        <div className="sae-wide-photo">
          <img
            src={saeMedia.windDawn}
            alt="Wind turbines standing in open fields at sunrise"
          />
        </div>
      </div>
      <section className="sae-wrap sae-section sae-split">
        <div>
          <p className="sae-kicker">Commitments</p>
          <h2 style={{ marginTop: 14 }}>
            Clear standards.
            <br />
            <em>Accountable</em> execution.
          </h2>
          <p className="sae-muted" style={{ marginTop: 18 }}>
            Every site reports safety observations, emissions intensity, water
            use, and community engagement directly to the Board Sustainability
            &amp; Safety Committees.
          </p>
        </div>
        <div className="sae-accordion">
          {saeCommitments.map((item, index) => (
            <article key={item.title}>
              <button
                type="button"
                aria-expanded={open === index}
                aria-controls={`sae-policy-${index}`}
                onClick={() => setOpen(open === index ? null : index)}
              >
                <span>{item.title}</span>
                {open === index ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              <div
                id={`sae-policy-${index}`}
                hidden={open !== index}
                className="sae-accordion-panel"
              >
                <p style={{ marginBottom: 12, color: "#12212E", fontWeight: 500 }}>
                  {item.summary}
                </p>
                <p>{item.policy}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ConnectBand />
    </>
  );
}

function Leadership() {
  const [team, setTeam] = useState<"executives" | "board">("executives");
  const members = team === "executives" ? saeExecutives : saeBoard;

  return (
    <>
      <PageIntro
        kicker="Leadership"
        title="Engineers, operators, and long-term stewards."
        copy="South Atlantic Energy is led by experienced power-sector executives and overseen by an independent board committed to safety, reliability, and disciplined capital allocation."
      />
      <section className="sae-wrap sae-section sae-leadership-roster">
        <div className="sae-heading-row">
          <h2>{team === "executives" ? "Executive leadership." : "Board of directors."}</h2>
          <div className="sae-explorer-tabs" style={{ marginBottom: 0, border: 0, padding: 0 }}>
            <button
              type="button"
              className="sae-explorer-tab"
              aria-pressed={team === "executives"}
              onClick={() => setTeam("executives")}
            >
              Executive leadership
            </button>
            <button
              type="button"
              className="sae-explorer-tab"
              aria-pressed={team === "board"}
              onClick={() => setTeam("board")}
            >
              Board of directors
            </button>
          </div>
        </div>
        <div className="sae-roster-grid" aria-live="polite">
          {members.map((member, index) => (
            <article className="sae-roster-card" key={member.name}>
              <span className="sae-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div>
                <h3>{member.name}</h3>
                <p className="sae-roster-role">{member.role}</p>
                <details className="sae-bio">
                  <summary><span className="sae-bio-more">Read more</span><span className="sae-bio-less">Read less</span></summary>
                  <div className="sae-bio-content">
                    <h4>Career background</h4>
                    <p>{member.bio}</p>
                    {"appointments" in member && <>
                      <h4>Board responsibilities</h4>
                      <p>{String(member.appointments)}</p>
                    </>}
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ConnectBand />
    </>
  );
}

function Perspectives({ articleId }: { articleId?: string }) {
  const [filter, setFilter] = useState("All");

  if (articleId) {
    const article = saeArticles.find((item) => item.id === articleId);
    if (!article) return <NotFound />;
    return (
      <>
        <PageIntro
          kicker={`${article.category} · ${article.date}`}
          title={article.title}
          copy={article.intro}
        />
        <div className="sae-wrap">
          <div className="sae-wide-photo">
            <img src={article.image} alt={article.alt} />
          </div>
        </div>
        <article className="sae-wrap sae-article-body">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div style={{ paddingTop: 12 }}>
            <Action page="perspectives">All perspectives</Action>
          </div>
        </article>
        <ConnectBand />
      </>
    );
  }

  return (
    <>
      <PageIntro
        kicker="Perspectives"
        title="Field notes on power, grids, and transition."
        copy="Practical analysis from our engineers, plant managers, and commercial teams on building dependable electricity infrastructure in West Africa."
      />
      <section className="sae-wrap sae-section">
        <div className="sae-explorer-tabs" role="group" aria-label="Filter briefings">
          {["All", "Transition", "Grid", "Generation"].map((category) => (
            <button
              key={category}
              type="button"
              className="sae-explorer-tab"
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="sae-article-grid" aria-live="polite">
          {saeArticles
            .filter((item) => filter === "All" || item.category === filter)
            .map((article) => (
              <a
                className="sae-article-card"
                href={href(`perspectives/${article.id}`)}
                key={article.id}
              >
                <div className="sae-article-thumb">
                  <img src={article.image} alt={article.alt} loading="lazy" />
                </div>
                <div className="sae-article-meta">
                  <span>{article.category}</span>
                  <span>·</span>
                  <span>{article.date}</span>
                </div>
                <h3>{article.title}</h3>
                <p>{article.intro}</p>
                <span className="sae-article-link">
                  Read briefing <ArrowUpRight size={16} />
                </span>
              </a>
            ))}
        </div>
      </section>
      <ConnectBand />
    </>
  );
}

function Contact() {
  const [status, setStatus] = useState("");
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const topic = String(data.get("topic") || "General enquiry");
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nOrganisation: ${data.get("organisation")}\nTopic: ${topic}\n\n${data.get("message")}`;
    window.location.href = `mailto:enquiries@southatlanticenergy.co?subject=${encodeURIComponent(`${topic}: ${data.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setStatus(
      "Your email draft has been prepared. If no mail client opened, contact enquiries@southatlanticenergy.co directly.",
    );
  };

  return (
    <>
      <PageIntro
        kicker="Contact"
        title="Speak with our engineering & commercial teams."
        copy="Reach South Atlantic Energy regarding industrial power purchase agreements, substation interconnections, partnerships, or media enquiries."
      />
      <section className="sae-wrap sae-contact-grid">
        <aside className="sae-contact-aside">
          <div className="sae-contact-item">
            <strong>Headquarters</strong>
            <p style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
              <MapPin size={18} style={{ flexShrink: 0, marginTop: 4 }} aria-hidden="true" />
              <span>
                Energy House, Victoria Island
                <br />
                Lagos, Nigeria
              </span>
            </p>
          </div>
          <div className="sae-contact-item">
            <strong>Commercial &amp; general desk</strong>
            <a
              href="mailto:enquiries@southatlanticenergy.co"
              style={{ display: "inline-flex", gap: 8, alignItems: "center" }}
            >
              <Mail size={16} aria-hidden="true" />
              enquiries@southatlanticenergy.co
            </a>
          </div>
          <div className="sae-contact-item">
            <strong>Parent group</strong>
            <a href="/contact" className="sae-action">
              Danhassan &amp; Co. corporate desk <ArrowUpRight size={16} />
            </a>
          </div>
        </aside>
        <form className="sae-contact-form" onSubmit={handleSubmit}>
          <div className="sae-form-row">
            <label>
              Full name
              <input name="name" required autoComplete="name" maxLength={120} />
            </label>
            <label>
              Work email
              <input name="email" type="email" required autoComplete="email" maxLength={254} />
            </label>
          </div>
          <div className="sae-form-row">
            <label>
              Organisation
              <input name="organisation" autoComplete="organization" maxLength={160} />
            </label>
            <label>
              Enquiry topic
              <select name="topic" defaultValue="Industrial power & PPAs">
                <option>Industrial power &amp; PPAs</option>
                <option>Grid &amp; substations</option>
                <option>Renewable development</option>
                <option>Investor &amp; media relations</option>
                <option>General enquiry</option>
              </select>
            </label>
          </div>
          <label>
            Message
            <textarea name="message" required rows={5} maxLength={4000} />
          </label>
          <div>
            <button className="sae-button" type="submit">
              Prepare email enquiry <ArrowUpRight size={18} />
            </button>
          </div>
          {status && (
            <p role="status" style={{ fontSize: 13.5, color: "#4c5f5a" }}>
              {status}
            </p>
          )}
        </form>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="sae-wrap sae-section">
      <p className="sae-kicker">404</p>
      <h1 style={{ margin: "16px 0 18px" }}>Page not found.</h1>
      <p className="sae-lead sae-muted" style={{ marginBottom: 24 }}>
        The page you requested is unavailable on the South Atlantic Energy site.
      </p>
      <Action page="">Return to home</Action>
    </section>
  );
}

export default function SaeSite() {
  const path = window.location.pathname.replace(/^\/sae\/?/, "").replace(/\/$/, "");
  const [page, detail] = path.split("/");
  const validPage =
    Object.prototype.hasOwnProperty.call(pageTitles, page) &&
    path.split("/").length <= 2;

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const article =
      page === "perspectives" && detail
        ? saeArticles.find((item) => item.id === detail)
        : undefined;
    document.title = `${article?.title || pageTitles[page] || "Page"} | South Atlantic Energy`;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", "#1C3144");
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute(
        "content",
        "South Atlantic Energy Plc is a Danhassan & Co. company building and operating thermal, hydroelectric, solar, and transmission infrastructure across West Africa.",
      );
    document
      .querySelectorAll(
        'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]',
      )
      .forEach((el) => {
        el.setAttribute("href", "/sae-mark.svg");
        el.setAttribute("type", "image/svg+xml");
      });
  }, [page, detail]);

  let content: ReactNode = <NotFound />;
  if (validPage && !detail) {
    content = (
      {
        "": <Home />,
        about: <About />,
        network: <Operations />,
        operations: <Operations />,
        responsibility: <Responsibility />,
        leadership: <Leadership />,
        investors: <Investors />,
        perspectives: <Perspectives />,
        contact: <Contact />,
      } as Record<string, ReactNode>
    )[page];
  } else if (validPage && page === "perspectives" && detail) {
    content = <Perspectives articleId={detail} />;
  }

  return (
    <div className={`sae-site ${page === "" ? "sae-home" : "sae-inner"}`} id="sae-top">
      <a className="sae-skip" href="#sae-main">
        Skip to content
      </a>
      <UniverseRibbon current="sae" />
      <header className={`sae-header ${scrolled ? "sae-header-scrolled" : ""}`}>
        <div className="sae-wrap">
          <Brand />
          <button
            type="button"
            className="sae-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav className={`sae-nav ${menuOpen ? "open" : ""}`} aria-label="Main navigation">
            {navigation.map(([id, label]) => (
              <a
                key={id}
                href={href(id)}
                aria-current={page === id ? "page" : undefined}
              >
                {label}
              </a>
            ))}
            <a
              className="sae-nav-cta"
              href={href("contact")}
              aria-current={page === "contact" ? "page" : undefined}
            >
              Contact <ArrowUpRight size={15} />
            </a>
          </nav>
        </div>
      </header>

      <main id="sae-main">{content}</main>

      <footer className="sae-footer">
        <div className="sae-wrap">
          <div className="sae-footer-grid">
            <div className="sae-footer-col">
              <Brand />
              <p>
                Energy House, Victoria Island
                <br />
                Lagos, Nigeria
              </p>
              <a href="mailto:enquiries@southatlanticenergy.co">
                enquiries@southatlanticenergy.co
              </a>
            </div>
            <nav aria-label="Company links">
              <p className="sae-footer-col-title">Company</p>
              <a href={href("about")}>Our business</a>
              <a href={href("responsibility")}>Responsibility &amp; safety</a>
              <a href={href("leadership")}>Leadership</a>
              <a href={href("contact")}>Contact</a>
            </nav>
            <nav aria-label="Network links">
              <p className="sae-footer-col-title">Our network</p>
              {operatingCompanies.map((op) => (
                <a key={op.id} href={`${href("network")}#${op.id}`}>
                  {op.name}
                </a>
              ))}
            </nav>
            <nav aria-label="Investor links">
              <p className="sae-footer-col-title">Investors</p>
              <a href={href("investors")}>Investor relations</a>
              <a href="/portfolio#power">Danhassan &amp; Co. <ArrowUpRight size={14} /></a>
            </nav>
          </div>
          <div className="sae-footer-bottom">
            <p>
              © {new Date().getFullYear()} South Atlantic Energy Plc. A Danhassan
              &amp; Co. company.
            </p>
            <a href="#sae-top">
              Back to top <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

