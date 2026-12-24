export default function SaeLoader() {
  return <div className="sae-loader" role="status" aria-label="Loading South Atlantic Energy">
    <div className="sae-loader-mark" aria-hidden="true">
      <svg viewBox="0 0 64 64" className="sae-loader-ring"><circle cx="32" cy="32" r="30" /></svg>
      <svg viewBox="0 0 64 64" className="sae-loader-logo">
        <path d="M3 46 18 22c5-8 13-11 22-7-7 0-12 4-16 11L14 44c-2 3-5 4-8 4H2z" />
        <path d="m35 3 17 27c5 8 3 17-4 23 3-7 1-13-3-20L33 14c-2-4-1-8 2-11z" />
        <path d="M20 38c-1 7 3 12 11 12h17c5 0 8 2 11 7l3 5H34c-10 0-17-8-14-24z" />
      </svg>
    </div>
    <span>South Atlantic Energy</span>
  </div>;
}
