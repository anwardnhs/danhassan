import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '../components/ui/dialog';
import { NextChapter, type CorporatePageProps } from '../components/CorporateLayout';
import { executiveManagement, boardOfDirectors } from '../data/leadership';
import { leadershipBackgrounds } from '../data/leadershipBackgrounds';

type Leader = { name: string; role?: string; category: string; tier?: string; bio: string; image: string; portraitClass?: string };

const executiveTiers = ['C-Suite', 'Executive Vice Presidents', 'Senior Vice Presidents', 'Operating Company Leaders'];

function Portrait({ leader, onSelect }: { leader: Leader; onSelect: (leader: Leader) => void }) {
  return <button className="portrait-card" onClick={() => onSelect(leader)} aria-label={`Read biography of ${leader.name}`}>
    <span className={`portrait-image ${leader.portraitClass || ''}`}><img src={leader.image} alt="" loading="lazy" /><span className="portrait-open"><ArrowUpRight size={23} aria-hidden="true" /></span></span>
    <span className="portrait-name">{leader.name}</span>
    <span className="portrait-role">{leader.role || `${leader.category} Director`}</span>
  </button>;
}

function Biography({ leader }: { leader: Leader }) {
  const details = leadershipBackgrounds[leader.name];
  const managementMember = executiveManagement.some(member => member.name === leader.name);
  const appointments = (details?.appointments.split(/(?<=\.)\s+/).filter(Boolean) ?? [])
    .filter((_, index) => !managementMember || index > 0);
  return <>
    <div className="leader-dialog-image"><img src={leader.image} alt="" /></div>
    <div className="leader-dialog-copy">
      <span className="bio-eyebrow">Danhassan &amp; Co. · Leadership</span>
      <DialogTitle>{leader.name}</DialogTitle>
      <p className="biography-role">{leader.role || `${leader.category} Director`}</p>
      <div className="bio-section">
        <h3>Career background</h3>
        <DialogDescription>{details?.background || leader.bio}</DialogDescription>
      </div>
      {appointments.length > 0 && <div className="bio-section">
        <h3>Appointments &amp; responsibilities</h3>
        <ul>{appointments.map(item => <li key={item}>{item}</li>)}</ul>
      </div>}
    </div>
  </>;
}

export default function Leadership({ onNavigate }: CorporatePageProps) {
  const [selected, setSelected] = useState<Leader | null>(null);
  const [team, setTeam] = useState<'management' | 'board'>('management');
  const ceo = executiveManagement[0];

  return <div className="redesign leadership-redesign">
    <section className="people-opening site-container"><h1>Experience that leads.<br /><em>People who build.</em></h1><p>The board and executive management of Danhassan & Co.</p></section>
    <section id="group-ceo" className="ceo-section">
      <div className="site-container ceo-feature">
        <div className="ceo-portrait"><img src={ceo.image} alt={ceo.name} /></div>
        <div className="ceo-copy">
          <p className="ceo-eyebrow">Group leadership</p>
          <h2>{ceo.name}</h2>
          <p className="ceo-title">{ceo.role}</p>
          <p className="ceo-editorial">Anwar Alhassan joined Danhassan in 2002 as a project appraisal analyst, when it was still closer to a contracting group than a holding company. He worked on the restructure that followed, the recapitalisation of Broad Street in 2008, the entry into power, the formation of its property business, and its investments in trade, finance and software. As Chief Executive Officer he decides where the group’s capital goes, and answers to the board when it earns less than promised.</p>
          <button className="action-link" onClick={() => setSelected(ceo)}>Read biography <ArrowUpRight size={19} /></button>
        </div>
      </div>
    </section>
    <section id="leadership-team" className="team-section site-container"><div className="team-heading"><h2>Our leadership</h2><div className="team-controls" role="group" aria-label="Choose leadership team"><button aria-pressed={team === 'management'} onClick={() => setTeam('management')}>Executive management</button><button aria-pressed={team === 'board'} onClick={() => setTeam('board')}>Board of directors</button></div></div><div className="team-content" aria-live="polite">{team === 'management' ? executiveTiers.map(tier => { const members = executiveManagement.filter(leader => leader.tier === tier); return members.length > 0 && <div className="board-group" key={tier}><h3>{tier}</h3><div className="portrait-grid">{members.map(leader => <Portrait leader={leader} onSelect={setSelected} key={leader.name} />)}</div></div>; }) : boardOfDirectors.map(group => <div className="board-group" key={group.group}><h3>{group.group}</h3><div className="portrait-grid">{group.members.map(leader => <Portrait leader={leader} onSelect={setSelected} key={leader.name} />)}</div></div>)}</div></section>
    <NextChapter title="Accountability at every level." copy="Annual report, committee terms of reference and shareholder notices." page="investors" label="Explore our governance" onNavigate={onNavigate} />
    <Dialog open={!!selected} onOpenChange={open => { if (!open) setSelected(null); }}><DialogContent className="leader-dialog">{selected && <Biography leader={selected} />}</DialogContent></Dialog>
  </div>;
}
