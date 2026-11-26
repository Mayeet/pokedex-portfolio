import profile from "@/data/pokedexProfile.json";
import ProfileGroups from "./ProfileGroups";

function Badge({ guild }: { guild: boolean }) {
  return <svg className="gym-emblem" viewBox="0 0 80 80" aria-hidden="true">
    {guild ? <>
      <path fill="#80572a" stroke="#ffd88c" strokeWidth="3" d="m40 4 31 15-4 34-27 22L13 53 9 19Z"/>
      <path fill="#30271d" stroke="#d49d51" strokeWidth="2" d="m40 13 23 11-4 25-19 16-19-16-4-25Z"/>
      <g fill="none" stroke="#ffe4a2" strokeWidth="5"><path d="m27 46-3-3q-3-4 1-8l9-9q4-4 8 0l3 3M53 33l3 3q3 4-1 8l-9 9q-4 4-8 0l-3-3M32 47l16-16"/></g>
    </> : <>
      <path fill="#184a62" stroke="#87e1fc" strokeWidth="3" d="m40 4 30 17v36L40 75 10 57V21Z"/>
      <path fill="#102e45" stroke="#4085a4" d="m40 12 23 14v27L40 67 17 53V26Z"/>
      <path fill="#a9f0ff" d="m40 20 19 10-19 11-19-11Z"/><path fill="#4db9e4" d="m21 34 17 10v18L21 52Z"/><path fill="#3180aa" d="m42 44 17-10v18L42 62Z"/>
    </>}
  </svg>;
}

export default function LeadershipPanel() {
  return <><div className="phase-stack">{profile.leadership.map((role, i) =>
    <details className="phase-card gym" open key={role.badgeName}>
      <summary><Badge guild={i === 1}/><span><strong>{role.badgeName}</strong><span>{role.org}</span></span></summary>
      <div className="badge-record"><h3>{role.role}</h3><p className="meta">{role.timeframe}</p>
        <span className="metric">{role.headlineMetric}</span><ul className="impact-list">{role.bullets.map(line => <li key={line}>{line}</li>)}</ul></div>
    </details>)}</div><ProfileGroups /></>;
}
