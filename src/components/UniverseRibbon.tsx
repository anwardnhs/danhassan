import "./UniverseRibbon.css";

export type UniverseCompanyId = "sae" | "harbor";

interface UniverseRibbonProps {
  /** The sub-site the ribbon is shown on, so its link can be marked current. */
  current?: UniverseCompanyId;
}

// On an owned company's own domain the parent site lives elsewhere; on the
// parent domain (and locally) every site is a path on this origin.
const parentBase =
  typeof window !== "undefined" &&
  window.location.hostname === "harborhedge.vercel.app"
    ? "https://danhassan.vercel.app"
    : "";

// Owned operating companies first; Blacksand, RIM Holdings, Broad Street
// Financial Group and Commons are independent companies Danhassan invests
// in — they are portfolio investments, not group members, and are labelled
// as such so the ribbon never implies ownership or control.
const companies: { id: string; name: string; href: string }[] = [
  { id: "sae", name: "South Atlantic Energy", href: `${parentBase}/sae` },
  { id: "ironwood", name: "Ironwood Engineering", href: `${parentBase}/investment/engineering` },
  { id: "harbor", name: "Harbor & Hedge", href: parentBase ? "/" : "/harbor" },
  { id: "blacksand", name: "Blacksand (investment)", href: `${parentBase}/investment/blacksand` },
  { id: "rim", name: "RIM Holdings (investment)", href: `${parentBase}/rim` },
  { id: "broad-street", name: "Broad Street Financial Group (investment)", href: `${parentBase}/investment/broad-street` },
  { id: "commons", name: "Commons (investment)", href: `${parentBase}/investment/commons` },
];

/**
 * Slim ribbon shown above each Danhassan-owned company site (Harbor & Hedge
 * and South Atlantic Energy only — never on independent investee sites),
 * linking back to the Danhassan & Co. parent site and across the portfolio.
 */
export default function UniverseRibbon({ current }: UniverseRibbonProps) {
  return (
    <div className="universe-ribbon">
      <a className="universe-ribbon-parent" href={`${parentBase}/`}>
        <span className="universe-ribbon-partof">Part of</span>{" "}
        <strong>Danhassan &amp; Co.</strong>
      </a>
      <nav className="universe-ribbon-nav" aria-label="Danhassan operating companies and portfolio investments">
        <ul>
          {companies.map((company) => (
            <li key={company.id}>
              <a
                href={company.href}
                aria-current={current === company.id ? "page" : undefined}
                className={current === company.id ? "is-current" : undefined}
              >
                {company.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
