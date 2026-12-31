import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Menu,
  X,
  Plus,
  Minus,
  MapPin,
  Mail,
} from "lucide-react";
import {
  rimBusinesses,
  rimHistory,
  rimArticles,
  rimBoard,
  rimExecutives,
} from "./content";
import { motion, useReducedMotion } from "framer-motion";
import CountUpText from "../components/CountUpText";
import heroImage from "../images/rim-ocean-hero.jpg";
import containerImage from "../images/rim-container-sky.jpg";
import { rimLeader } from "../data/leadership";
import { rimPeopleBackgrounds } from "./peopleBackgrounds";
import portImage from "../images/rim-port-cranes.jpg";
import peopleImage from "../images/people.jpg";
import "./rim.css";

const isRimDomain = window.location.hostname === "rimholdco.vercel.app";
const base = isRimDomain ? "" : "/rim";
const href = (page = "") => (page ? `${base}/${page}` : base || "/");
const danhassanHref = isRimDomain
  ? "https://danhassan.vercel.app/portfolio#rim"
  : "/portfolio#rim";
const NavigateContext = createContext<(url: string) => void>(() => {});
const navigation = [
  ["about", "The group"],
  ["portfolio", "Our portfolio"],
  ["leadership", "Our people"],
  ["perspectives", "Perspectives"],
  ["governance", "Governance"],
];
const titles: Record<string, string> = {
  "": "Investing in the way Africa moves",
  about: "The group",
  portfolio: "Our portfolio",
  leadership: "Our people",
  perspectives: "Perspectives",
  governance: "Ownership & governance",
  contact: "Let’s connect",
};

function Link({
  page = "",
  children,
  className = "",
}: {
  page?: string;
  children: ReactNode;
  className?: string;
}) {
  const navigate = useContext(NavigateContext);
  return (
    <a
      className={className}
      href={href(page)}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        navigate(href(page));
      }}
    >
      {children}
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
    <Link
      page={page}
      className={`rim-action ${light ? "rim-action-light" : ""}`}
    >
      {children}
      <ArrowUpRight size={20} aria-hidden="true" />
    </Link>
  );
}
function PageIntro({ title, copy }: { title: string; copy: string }) {
  const reducedMotion = useReducedMotion();
  return (
    <section className="rim-page-intro rim-wrap">
      <motion.h1
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        {title}
      </motion.h1>
      <p className="rim-intro-copy">{copy}</p>
    </section>
  );
}
function Connect() {
  return (
    <section className="rim-connect">
      <div className="rim-connect-shell">
        <div className="rim-connect-copy">
          <h2>
            Let’s build
            <br />
            what’s next.
          </h2>
          <p>
            A new partnership. A different perspective. An opportunity worth
            exploring.
          </p>
          <Action page="contact" light>
            Talk to our team
          </Action>
        </div>
        <div className="rim-connect-visual">
          <img
            src={containerImage}
            alt="Orange shipping containers against a deep blue sky"
            loading="lazy"
          />
          <span className="rim-connect-symbol" aria-hidden="true">
            <img src="/rim-mark.png" alt="" />
          </span>
        </div>
      </div>
    </section>
  );
}
function BusinessCards() {
  const [selected, setSelected] = useState(0);
  const business = rimBusinesses[selected];
  return (
    <div className="rim-company-showcase">
      <div className="rim-showcase-picker" role="group" aria-label="Select a company">
        {rimBusinesses.map((item, index) => (
          <button key={item.id} type="button" aria-pressed={selected === index} aria-controls="rim-showcase-panel" onClick={() => setSelected(index)}>
            <span>{String(index + 1).padStart(2, "0")}</span>{item.name}
          </button>
        ))}
      </div>
      <div className="rim-showcase-panel" id="rim-showcase-panel">
        <div className="rim-showcase-art"><img src={business.image} alt="" loading="lazy" /></div>
        <div className="rim-showcase-copy" aria-live="polite">
          <p className="rim-showcase-category">{business.category}</p>
          <h3>{business.name}</h3>
          <p>{business.summary}</p>
          <Link page={`portfolio/${business.id}`} className="rim-showcase-link">Explore company <ArrowUpRight size={18} /></Link>
        </div>
      </div>
      <div className="rim-showcase-controls">
        <span>{String(selected + 1).padStart(2, "0")} / 04</span>
        <div>
          <button type="button" aria-label="Previous company" onClick={() => setSelected((selected + rimBusinesses.length - 1) % rimBusinesses.length)}>←</button>
          <button type="button" aria-label="Next company" onClick={() => setSelected((selected + 1) % rimBusinesses.length)}>→</button>
        </div>
      </div>
    </div>
  );
}

const capabilityNotes: Record<string, string> = {
  "RIM Lines · Coastal and container shipping": "Coordinates coastal and container services around reliable sailing schedules and cargo handovers.",
  "RM Services · Terminals and ship agency": "Supports vessel calls, terminal coordination and the practical requirements of port operations.",
  "RM Logistics · Freight and inland distribution": "Connects freight forwarding with inland transport and distribution to customer locations.",
  "RIM Express · Parcel and last-mile services": "Handles smaller consignments and deliveries through the final stage of the journey.",
  "RIM Supermarkets · Everyday essentials": "Neighbourhood stores offer food, household goods and everyday essentials.",
  "RIM Cash & Carry · Business and wholesale": "Wholesale formats serve independent retailers and business customers buying in volume.",
  "RIM.com · Digital retail": "Digital ordering gives customers another way to access the retail network.",
  "Supplier development · Local sourcing": "Works with local suppliers on availability, quality and dependable delivery.",
  "Warehousing and distribution space": "Provides practical storage and distribution facilities close to trade networks.",
  "Commercial property management": "Oversees tenant relationships, maintenance and ongoing property operations.",
  "Facility planning and development": "Plans adaptable facilities around access, utilities and operating requirements.",
  "Long-term tenant partnerships": "Works with tenants to understand changing space requirements over time.",
  "Investment evaluation": "Reviews commercial fundamentals, cash generation and operating risks.",
  "Retail and distribution opportunities": "Assesses businesses that connect suppliers, retailers and customers.",
  "Capital allocation support": "Supports decisions on where capital can best serve long-term priorities.",
  "Portfolio development": "Works with portfolio businesses on opportunities for sustainable growth.",
};
function Home() {
  const reducedMotion = useReducedMotion();
  return (
    <>
      <section className="rim-hero">
        <img
          src={heroImage}
          alt="A container ship crossing deep blue water, seen from above"
        />
        <div className="rim-hero-wash" />
        <div className="rim-wrap rim-hero-content">
          <h1 aria-label="Investing in the way Africa moves.">
            {["Investing in", "the way Africa", "moves."].map((line, index) => (
              <span className="rim-title-line" key={line}>
                <motion.span
                  initial={reducedMotion ? false : { y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{
                    delay: index * 0.13,
                    duration: 0.85,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <div className="rim-hero-bottom">
            <p>
              Across trade, distribution, and everyday commerce.
              <br />
              We see the connections that create lasting value.
            </p>
            <Action page="portfolio" light>
              Discover our portfolio
            </Action>
          </div>
        </div>
        <a
          className="rim-hero-scroll"
          href="#rim-introduction"
          aria-label="Discover RIM Holdings"
        >
          <ArrowDown size={20} />
        </a>
      </section>
      <section className="rim-introduction rim-wrap" id="rim-introduction">
        <div className="rim-split">
          <h2>
            Where commerce
            <br />
            finds its <em>momentum.</em>
          </h2>
          <div>
            <p className="rim-large-copy">
              A practical understanding of the businesses that keep an economy
              moving.
            </p>
            <p>
              From the arrival of a vessel to the goods on a neighbourhood
              shelf, our portfolio follows the connections behind everyday life.
              We bring permanent capital, commercial judgement, and a long-term
              perspective to those connections.
            </p>
            <Action page="about">Get to know RIM</Action>
          </div>
        </div>
      </section>
      <section className="rim-portfolio-section">
        <div className="rim-wrap">
          <div className="rim-section-heading">
            <div>
              <h2>
                Different businesses.
                <br />
                Shared <em>possibility.</em>
              </h2>
            </div>
            <Action page="portfolio">Explore the companies</Action>
          </div>
          <BusinessCards />
        </div>
      </section>
      <section className="rim-editorial">
        <div className="rim-editorial-image">
          <img
            src={peopleImage}
            alt="Colleagues reviewing a business plan together"
            loading="lazy"
          />
        </div>
        <div className="rim-editorial-copy">
          <h2>
            Close to business.
            <br />
            Open to possibility.
          </h2>
          <p>
            We believe the strongest investment decisions begin with an
            understanding of the work. The routes, the facilities, the
            customers, and the people making it happen.
          </p>
          <Action page="leadership" light>
            Meet our people
          </Action>
        </div>
      </section>
      <section className="rim-wrap rim-section">
        <div className="rim-section-heading">
          <div>
            <h2>
              A view from <em>here.</em>
            </h2>
          </div>
          <Action page="perspectives">All perspectives</Action>
        </div>
        <div className="rim-stories">
          {rimArticles.map((article) => (
            <Link page={`perspectives/${article.id}`} key={article.id}>
              <div className="rim-story-image">
                <img src={article.image} alt="" loading="lazy" />
              </div>
              <h3>{article.title}</h3>
              <span className="rim-story-link">
                Read the perspective <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Connect />
    </>
  );
}
function About() {
  return (
    <>
      <PageIntro
        title="Commercial roots. A wider horizon."
        copy="Based in Lagos, RIM connects permanent capital with the businesses behind African trade and everyday commerce."
      />
      <div className="rim-wrap rim-wide-photo">
        <img src={portImage} alt="A cargo vessel and container terminal" />
      </div>
      <section className="rim-wrap rim-section rim-split">
        <h2>
          A perspective
          <br />
          earned <em>on the ground.</em>
        </h2>
        <div>
          <p className="rim-large-copy">
            Our story begins with trade. Our ambition follows the connections it
            creates.
          </p>
          <p>
            RIM’s commercial roots lie in the freight-forwarding and ship-agency
            business that became RIMCO. As supply networks developed, the
            opportunity extended beyond the coast into distribution, retail, and
            the spaces that support them.
          </p>
          <p>
            Established in 2013, RIM Holdings gives that wider perspective a
            dedicated investment platform. Today, its portfolio comprises
            interests in RIMCO and RIM Plc, alongside Overland and RIM Capital.
          </p>
          <p>
            RIM pairs its commercial heritage with a long-term investment
            perspective, building connections across the markets it serves.
          </p>
        </div>
      </section>
      <section className="rim-history">
        <div className="rim-wrap">
          <div className="rim-section-heading">
            <h2>
              Every connection
              <br />
              opens another.
            </h2>
          </div>
          <ol>
            {rimHistory.map(([year, title, copy]) => (
              <li key={year}>
                <span>{year}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="rim-wrap rim-section">
        <div className="rim-principles">
          {[
            [
              "Understand the work",
              "Know the customer, the operation, and the economics behind a business.",
            ],
            [
              "Invest with discipline",
              "Balance opportunity with cash generation, risk, and the time needed to build value.",
            ],
            [
              "Respect the people",
              "Support the leadership teams, employees, and partners doing the everyday work.",
            ],
          ].map(([title, copy], index) => (
            <article key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>
      <Connect />
    </>
  );
}
function Portfolio({ businessId }: { businessId?: string }) {
  if (businessId) {
    const business = rimBusinesses.find((item) => item.id === businessId);
    if (!business) return <NotFound />;
    return (
      <>
        <PageIntro title={business.name} copy={business.line} />
        <div className="rim-wrap rim-wide-photo">
          <img src={business.image} alt={business.alt} />
        </div>
        <section className="rim-wrap rim-section rim-split">
          <h2>
            Built around
            <br />
            <em>the work.</em>
          </h2>
          <div>
            <p className="rim-large-copy">{business.description}</p>
            <p>{business.approach}</p>
            <div className="rim-capability-list">
              {business.capabilities.map((item) => (
                <details key={item}>
                  <summary><span>{item}</span><span className="rim-capability-icon"><Plus size={17} className="rim-plus" /><Minus size={17} className="rim-minus" /></span></summary>
                  <p>{capabilityNotes[item]}</p>
                </details>
              ))}
            </div>
            <Action page={`contact?business=${business.id}`}>
              Talk to us about {business.name}
            </Action>
          </div>
        </section>
        <section className="rim-wrap rim-related">
          <Action page="portfolio">Back to our portfolio</Action>
        </section>
        <Connect />
      </>
    );
  }
  return (
    <>
      <PageIntro
        title="The connections behind commerce."
        copy="Four companies. A shared understanding of trade, distribution, and the businesses that serve everyday life."
      />
      <section className="rim-wrap rim-portfolio-rows">
        {rimBusinesses.map((business, index) => (
          <article className="rim-portfolio-row" key={business.id}>
            <div>
              <span className="rim-row-index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h2>{business.name}</h2>
              <p>{business.description}</p>
              <Action page={"portfolio/" + business.id}>
                Explore {business.name}
              </Action>
            </div>
            <Link page={"portfolio/" + business.id} className="rim-row-image">
              <img src={business.image} alt={business.alt} loading="lazy" />
            </Link>
          </article>
        ))}
      </section>
      <section className="rim-wrap rim-section rim-split">
        <h2>
          Invested in
          <br />
          <em>lasting progress.</em>
        </h2>
        <div>
          <p className="rim-large-copy">
            Each company has its own leadership, customers, and commercial
            identity.
          </p>
          <p>
            RIM’s role is to bring perspective to capital allocation, support
            thoughtful governance, and work with management teams on the next
            stage of growth.
          </p>
          <Action page="governance">Our ownership & governance</Action>
        </div>
      </section>
      <Connect />
    </>
  );
}
function Leadership({ hash = "" }: { hash?: string }) {
  const [tab, setTab] = useState("board");
  useEffect(() => {
    if (hash === "#board") setTab("board");
  }, [hash]);
  const members = tab === "board" ? rimBoard : rimExecutives;
  const initials = (name: string) =>
    name
      .replace(/^Dr\.\s*/, "")
      .split(/\s+/)
      .filter(Boolean)
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();
  return (
    <>
      <PageIntro
        title="The people behind the perspective."
        copy="Commercial experience, independent judgement, and the conviction to build for the long term."
      />
      <section className="rim-chair rim-wrap">
        <div>
          <img
            src={rimLeader.image}
            alt="Fatai Imrani, Chairman and Chief Executive Officer"
          />
        </div>
        <article>
          <h2>“The opportunity is in understanding what connects us.”</h2>
          <p>
            Behind every trading route and every retail shelf is a business
            meeting a real need. Our job is to understand that business, support
            its people, and help it grow.
          </p>
          <h3>Fatai Imrani</h3>
          <span>Chairman & Chief Executive Officer</span>
        </article>
      </section>
      <section className="rim-wrap rim-section" id="board">
        <div className="rim-people-heading">
          <div>
            <p className="rim-people-kicker">RIM HOLDINGS / LEADERSHIP</p>
            <h2>{tab === "board" ? <>Experience around<br /><em>the table.</em></> : <>Leadership across<br /><em>the portfolio.</em></>}</h2>
            <p className="rim-people-deck">
              {tab === "board"
                ? "Independent judgement and commercial experience guide the board’s work."
                : "The executive team works with each business to turn long-term priorities into daily progress."}
            </p>
          </div>
          <div
            className="rim-tabs rim-people-tabs"
            role="group"
            aria-label="Choose leadership team"
          >
            <button
              aria-pressed={tab === "board"}
              onClick={() => setTab("board")}
            >
              <span>Board of directors</span><b>{String(rimBoard.length).padStart(2, "0")}</b>
            </button>
            <button
              aria-pressed={tab === "management"}
              onClick={() => setTab("management")}
            >
              <span>Executive leadership</span><b>{String(rimExecutives.length).padStart(2, "0")}</b>
            </button>
          </div>
        </div>
        <div className="rim-people-grid" aria-live="polite" aria-label={tab === "board" ? "Board of directors" : "Executive leadership"}>
          {members.map((member, index) => (
            <article className="rim-person-card" key={member.name}>
              <div className="rim-person-art" aria-hidden="true">
                <span className="rim-person-monogram">{initials(member.name)}</span>
                <span className="rim-person-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="rim-person-artline" />
              </div>
              <div className="rim-person-copy">
                <p className="rim-person-category">{tab === "board" ? "BOARD OF DIRECTORS" : "EXECUTIVE LEADERSHIP"}</p>
                <h3>{member.name}</h3>
                <p className="rim-leader-role">{member.role}</p>
                <details className="rim-person-details">
                  <summary><span className="rim-read-more">Read more</span><span className="rim-read-less">Read less</span></summary>
                  <div className="rim-person-bio">
                    <h4>Career background</h4>
                    <p>{rimPeopleBackgrounds[member.name] || member.bio}</p>
                    <h4>{tab === "board" ? "Board contribution" : "Current responsibilities"}</h4>
                    <p>{member.bio}</p>
                  </div>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Connect />
    </>
  );
}
function Governance() {
  const [open, setOpen] = useState<number | null>(0);
  const policies = [
    [
      "Investment discipline",
      "Every investment is considered in the context of commercial fundamentals, cash requirements, operating risks, and the quality of management. Proposals are reviewed before capital is committed, with clear responsibilities for monitoring performance.",
    ],
    [
      "Board oversight",
      "The board oversees strategy, investment decisions, financial stewardship, and succession. Independent directors contribute outside judgement. Directors disclose potential conflicts and step back from decisions where their interests could affect impartiality.",
    ],
    [
      "Responsible business",
      "We expect ethical conduct, respect for people, and attention to environmental and community impacts across our investments. Those expectations inform both investment assessment and our engagement with company leadership.",
    ],
    [
      "Reporting and accountability",
      "The investment platform reviews financial and operating information with the leadership of its portfolio companies. Shareholder communications distinguish the holding company’s investment interests from the operations of individual companies.",
    ],
  ];
  return (
    <>
      <PageIntro
        title="A clear view. A considered approach."
        copy="Defined responsibilities, thoughtful investment decisions, and accountability to the people who place their trust in us."
      />
      <section className="rim-wrap rim-section rim-split">
        <div>
          <h2>
            Our investment
            <br />
            <em>structure.</em>
          </h2>
          <p className="rim-ownership-note">
            RIM Holdings Limited and RIMCO Limited are privately held; RIM Plc
            is listed on the Nigerian Exchange.
          </p>
        </div>
        <div>
          <p>
            Danhassan &amp; Co. holds 36% of RIM Holdings and is its largest
            shareholder, not its parent or owner. RIM Holdings is independent, with its own board and operating
            leadership.
          </p>
          <p>
            We participate in shipping and retail through established businesses
            with their own management teams. Property and investment activities
            complement the wider portfolio.
          </p>
          <p>
            Each company has its own operating leadership, with board oversight
            and reporting appropriate to its business.
          </p>
          <a className="rim-action" href={danhassanHref}>
            Explore the portfolio
            <ArrowUpRight size={20} />
          </a>
        </div>
      </section>
      <section className="rim-governance-board rim-wrap">
        <div>
          <h2>
            Independent thinking.
            <br />
            <em>Shared responsibility.</em>
          </h2>
          <p>
            Our board brings together operating experience, investment
            judgement, and independent oversight. Specialist committees support
            its work on audit, risk, investment, and people.
          </p>
          <Action page="leadership#board">Meet the board</Action>
        </div>
        <dl>
          <div>
            <dt>
              <CountUpText end={rimBoard.length} minimumIntegerDigits={2} />
            </dt>
            <dd>Board members</dd>
          </div>
          <div>
            <dt>
              <CountUpText
                end={
                  rimBoard.filter((member) =>
                    member.role.startsWith("Independent"),
                  ).length
                }
                minimumIntegerDigits={2}
              />
            </dt>
            <dd>Independent directors</dd>
          </div>
          <div>
            <dt>
              <CountUpText
                end={rimExecutives.length}
                minimumIntegerDigits={2}
              />
            </dt>
            <dd>Executive leaders</dd>
          </div>
        </dl>
      </section>
      <section className="rim-policy">
        <div className="rim-wrap rim-split">
          <h2>
            The principles
            <br />
            behind the decisions.
          </h2>
          <div>
            {policies.map(([title, copy], index) => (
              <article key={title}>
                <h3>
                  <button
                    aria-expanded={open === index}
                    aria-controls={`rim-policy-${index}`}
                    onClick={() => setOpen(open === index ? null : index)}
                  >
                    {title}
                    {open === index ? <Minus size={20} /> : <Plus size={20} />}
                  </button>
                </h3>
                <div id={`rim-policy-${index}`} hidden={open !== index}>
                  <p>{copy}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Connect />
    </>
  );
}
function Perspectives({ articleId }: { articleId?: string }) {
  const [filter, setFilter] = useState("All");
  if (articleId) {
    const article = rimArticles.find((item) => item.id === articleId);
    if (!article) return <NotFound />;
    return (
      <>
        <PageIntro title={article.title} copy={article.intro} />
        <div className="rim-wrap rim-wide-photo">
          <img src={article.image} alt="" />
        </div>
        <article className="rim-article-body">
          {article.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <Action page="perspectives">All perspectives</Action>
        </article>
        <Connect />
      </>
    );
  }
  return (
    <>
      <PageIntro
        title="Ideas. Experience. Forward thinking."
        copy="A closer look at the connections shaping trade, investment, and everyday commerce."
      />
      <section className="rim-wrap rim-section">
        <div
          className="rim-tabs rim-story-filters"
          role="group"
          aria-label="Filter perspectives"
        >
          {["All", "Logistics", "Retail", "Investment"].map((category) => (
            <button
              key={category}
              aria-pressed={filter === category}
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="rim-stories" aria-live="polite">
          {rimArticles
            .filter(
              (article) => filter === "All" || article.category === filter,
            )
            .map((article) => (
              <Link key={article.id} page={`perspectives/${article.id}`}>
                <div className="rim-story-image">
                  <img src={article.image} alt="" loading="lazy" />
                </div>
                <h3>{article.title}</h3>
                <p>{article.intro}</p>
                <span className="rim-story-link">
                  Read the perspective <ArrowUpRight size={18} />
                </span>
              </Link>
            ))}
        </div>
      </section>
      <Connect />
    </>
  );
}
function Contact() {
  const initialBusiness = new URLSearchParams(window.location.search).get(
    "business",
  );
  const [topic, setTopic] = useState(
    rimBusinesses.some((item) => item.id === initialBusiness)
      ? initialBusiness!
      : "general",
  );
  const [status, setStatus] = useState("");
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const selectedTopic =
      rimBusinesses.find((item) => item.id === topic)?.name ||
      "General enquiry";
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\nOrganisation: ${data.get("organisation")}\nTopic: ${selectedTopic}\n\n${data.get("message")}`;
    window.location.href = `mailto:hello@rimholdco.com?subject=${encodeURIComponent(`${selectedTopic}: ${data.get("name")}`)}&body=${encodeURIComponent(body)}`;
    setStatus(
      "Review and send the draft in your email app to complete your enquiry. If no app opened, email hello@rimholdco.com directly.",
    );
  };
  return (
    <>
      <PageIntro
        title="Good things start with a conversation."
        copy="Talk to us about investment, partnerships, or the businesses in our portfolio."
      />
      <section className="rim-wrap rim-contact-layout">
        <aside>
          <h2>
            Lagos.
            <br />
            <em>Looking outward.</em>
          </h2>
          <p>
            <MapPin size={20} aria-hidden="true" />
            Waterfront House
            <br />
            Marina, Lagos, Nigeria
          </p>
          <a className="rim-contact-email" href="mailto:hello@rimholdco.com">
            <Mail size={20} />
            hello@rimholdco.com
          </a>
          <p className="rim-fine-print">
            For a specific portfolio company, select the relevant business in
            your enquiry.
          </p>
        </aside>
        <form onSubmit={handleSubmit}>
          <div className="rim-form-grid">
            <label>
              Your name
              <input name="name" autoComplete="name" required maxLength={120} />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
          </div>
          <label>
            Organisation
            <input
              name="organisation"
              autoComplete="organization"
              maxLength={160}
            />
          </label>
          <label>
            I’d like to talk about
            <select
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
            >
              <option value="general">General enquiry</option>
              {rimBusinesses.map((business) => (
                <option value={business.id} key={business.id}>
                  {business.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Your message
            <textarea name="message" required rows={5} maxLength={5000} />
          </label>
          <p className="rim-fine-print">
            This form opens a draft in your email app. You choose when to send
            it.
          </p>
          <button className="rim-submit" type="submit">
            Prepare email enquiry <ArrowUpRight size={20} />
          </button>
          <p role="status">{status}</p>
        </form>
      </section>
    </>
  );
}
function NotFound() {
  return (
    <section className="rim-wrap rim-section">
      <h1>A different route.</h1>
      <p>This page could not be found.</p>
      <Action page="">Return to RIM Holdings</Action>
    </section>
  );
}
export default function RimSite() {
  const [menuOpen, setMenuOpen] = useState(false);
  const siteRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  const [route, setRoute] = useState(
    () =>
      window.location.pathname +
      window.location.search +
      window.location.hash,
  );
  const [routePath, routeRest = ""] = route.split("?");
  const [searchPart = "", hashPart = ""] = routeRest.split("#");
  const hash = hashPart ? `#${hashPart}` : route.includes("#") && !routeRest ? route.slice(route.indexOf("#")) : "";
  const search = searchPart ? `?${searchPart}` : "";
  const path = routePath
    .split("#")[0]
    .replace(/^\/rim\/?/, "")
    .replace(/\/$/, "");
  const navigate = (url: string) => {
    window.history.pushState({}, "", url);
    setRoute(url);
    setMenuOpen(false);
  };
  useEffect(() => {
    const onPopState = () =>
      setRoute(
        window.location.pathname +
          window.location.search +
          window.location.hash,
      );
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);
  const firstRoute = useRef(true);
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        requestAnimationFrame(() =>
          target.scrollIntoView({ behavior: "instant" }),
        );
        firstRoute.current = false;
        return;
      }
    }
    if (!firstRoute.current)
      window.scrollTo({ top: 0, behavior: "instant" });
    firstRoute.current = false;
  }, [route, hash]);
  const [page, detail] = path.split("/");
  const validPage =
    Object.prototype.hasOwnProperty.call(titles, page) &&
    path.split("/").length <= 2;
  useEffect(() => {
    const business = rimBusinesses.find(
      (item) => page === "portfolio" && item.id === detail,
    );
    const article = rimArticles.find(
      (item) => page === "perspectives" && item.id === detail,
    );
    document.title = `${business?.name || article?.title || titles[page] || "Page not found"} | RIM Holdings`;
    const description = document.querySelector('meta[name="description"]');
    description?.setAttribute(
      "content",
      "RIM Holdings is based in Lagos, with interests across shipping, logistics, retail, property, and capital.",
    );
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", "#00171f");
    document
      .querySelectorAll(
        'link[rel="icon"], link[rel="shortcut icon"], link[rel="apple-touch-icon"]',
      )
      .forEach((link) => {
        link.setAttribute("href", "/rim-favicon-v2.svg");
        link.setAttribute("type", "image/svg+xml");
        link.removeAttribute("sizes");
      });
    const canonical = `https://rimholdco.vercel.app${path ? `/${path}` : "/"}`;
    let canonicalTag = document.head.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonicalTag) {
      canonicalTag = document.createElement("link");
      canonicalTag.rel = "canonical";
      document.head.appendChild(canonicalTag);
    }
    canonicalTag.href = canonical;
    let ogUrl = document.head.querySelector<HTMLMetaElement>(
      'meta[property="og:url"]',
    );
    if (!ogUrl) {
      ogUrl = document.createElement("meta");
      ogUrl.setAttribute("property", "og:url");
      document.head.appendChild(ogUrl);
    }
    ogUrl.setAttribute("content", canonical);
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [page, detail, path]);
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    )
      return;
    const animations: Animation[] = [];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animations.push(
            entry.target.animate(
              [
                { opacity: 0, transform: "translateY(24px)" },
                { opacity: 1, transform: "translateY(0)" },
              ],
              {
                duration: 650,
                easing: "cubic-bezier(.22,1,.36,1)",
                fill: "both",
              },
            ),
          );
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12 },
    );
    siteRef.current
      ?.querySelectorAll(
        "h2, .rim-business-card, .rim-portfolio-row, .rim-stories > a, .rim-principles article",
      )
      .forEach((element) => observer.observe(element));
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
    };
  }, [page, detail]);
  let content: ReactNode = <NotFound />;
  if (validPage && !detail)
    content = (
      {
        "": <Home />,
        about: <About />,
        portfolio: <Portfolio />,
        leadership: <Leadership hash={hash} />,
        governance: <Governance />,
        perspectives: <Perspectives />,
        contact: <Contact key={search} />,
      } as Record<string, ReactNode>
    )[page];
  if (validPage && page === "portfolio" && detail)
    content = <Portfolio businessId={detail} />;
  if (validPage && page === "perspectives" && detail)
    content = <Perspectives articleId={detail} />;
  return (
    <NavigateContext.Provider value={navigate}>
    <div
      className={`rim-site ${page === "" ? "rim-home" : "rim-inner"}`}
      id="rim-top"
      ref={siteRef}
    >
      <a className="rim-skip" href="#rim-main">
        Skip to content
      </a>
      <header className={`rim-header ${scrolled ? "rim-header-scrolled" : ""}`}>
        <div className="rim-wrap">
          <Link className="rim-brand">
            <img src="/rim-mark.png" alt="" />
            <span>RIM</span>
          </Link>
          <nav
            aria-label="RIM main navigation"
            className={menuOpen ? "rim-nav rim-nav-open" : "rim-nav"}
            id="rim-menu"
          >
            {navigation.map(([id, label]) => (
              <Link
                page={id}
                key={id}
                className={page === id ? "rim-nav-active" : ""}
              >
                {label}
              </Link>
            ))}
            <Link page="contact" className="rim-nav-contact">
              Let’s connect <ArrowUpRight size={18} />
            </Link>
          </nav>
          <button
            className="rim-menu-button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="rim-menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main id="rim-main">{content}</main>
      <footer className="rim-footer">
        <div className="rim-wrap">
          <div className="rim-footer-top">
            <Link className="rim-footer-brand">
              <img src="/rim-mark.png" alt="" />
              <span>RIM</span>
            </Link>
            <p>
              Investing in the way
              <br />
              Africa moves.
            </p>
          </div>
          <div className="rim-footer-grid">
            <div>
              <p>
                Waterfront House
                <br />
                Marina, Lagos, Nigeria
              </p>
              <a href="mailto:hello@rimholdco.com">hello@rimholdco.com</a>
            </div>
            <nav aria-label="RIM company links">
              <p>The group</p>
              <Link page="about">About RIM</Link>
              <Link page="leadership">Our people</Link>
              <Link page="governance">Ownership & governance</Link>
              <Link page="contact">Contact</Link>
            </nav>
            <nav aria-label="RIM portfolio links">
              <p>Our portfolio</p>
              {rimBusinesses.map((business) => (
                <Link page={`portfolio/${business.id}`} key={business.id}>
                  {business.name}
                </Link>
              ))}
            </nav>
            <div>
              <p>Stay connected</p>
              <Link page="perspectives">
                Perspectives <ArrowUpRight size={16} />
              </Link>
              <a href={danhassanHref}>
                Danhassan &amp; Co., largest shareholder <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          <div className="rim-footer-bottom">
            <p>© {new Date().getFullYear()} RIM Holdings Limited. An independent company; Danhassan &amp; Co. is its largest shareholder.</p>

            <a href="#rim-top">
              Back to top <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </footer>
    </div>
    </NavigateContext.Provider>
  );
}
