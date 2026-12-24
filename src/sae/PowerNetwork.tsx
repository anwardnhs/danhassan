import { useState } from "react";

const stages = [
  { name: "Generation", company: "Atlantic Generation", id: "atlantic-generation", description: "Thermal and hydro stations produce electricity for the grid and industrial customers." },
  { name: "Transmission", company: "SATCo", id: "satco", description: "High-voltage lines and substations carry power across the transmission network." },
  { name: "Distribution", company: "Kano Electric", id: "kano-electric", description: "Regional distribution networks deliver electricity to homes and businesses." },
  { name: "Renewables", company: "SAE Renewables", id: "sae-renewables", description: "Solar, wind and storage projects add new sources of power to the system." },
];

export default function PowerNetwork() {
  const [selected, setSelected] = useState(0);
  const stage = stages[selected];
  return <section className="sae-network" aria-labelledby="sae-network-title">
    <div className="sae-wrap">
      <div className="sae-network-heading">
        <div><p className="sae-kicker">System overview</p><h2 id="sae-network-title">How the network connects.</h2></div>
        <p>Explore the businesses that bring power from source to customer.</p>
      </div>
      <div className="sae-network-diagram">
        <svg viewBox="0 0 720 150" role="img" aria-label="Generation connects to transmission and distribution. Renewables feed into transmission.">
          <g className="sae-network-lines" fill="none">
            <path d="M90 64 H630 M90 126 H360 V64" />
            <path className="sae-network-flow" d="M90 64 H630 M90 126 H360 V64" />
          </g>
          {[90,360,630].map((x,i) => <g key={x} className={selected === i ? "sae-node-active" : ""}>
            <rect x={x-27} y="37" width="54" height="54" rx="5" />
            <path d={i === 0 ? `M${x-14} 76 v-20 l10 6 v-13 l18 11 v16z` : i === 1 ? `M${x-15} 79 l15-31 15 31 M${x-10} 68 h20 M${x-7} 60 h14` : `M${x-15} 63 l15-14 15 14 v15 h-30z M${x-5} 78 v-12 h10 v12`} />
          </g>)}
          <g className={selected === 3 ? "sae-node-active" : ""}>
            <rect x="66" y="108" width="48" height="36" rx="4" />
            <path d="M77 134 l5-17 h17 l5 17z M80 126 h21 M88 118 l-2 16 M94 118 l3 16" />
          </g>
        </svg>
      </div>
      <div className="sae-network-tabs" role="group" aria-label="Select a network business">
        {stages.map((item,i) => <button key={item.id} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>{item.name}</button>)}
      </div>
      <div className="sae-network-detail" aria-live="polite">
        <div><p className="sae-kicker">{stage.name}</p><h3>{stage.company}</h3><p>{stage.description}</p></div>
        <a href={`#${stage.id}`}>View company <span aria-hidden="true">↓</span></a>
      </div>
    </div>
  </section>;
}
