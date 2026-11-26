import { useRef, useState, type KeyboardEvent } from "react";
import profile from "@/data/pokedexProfile.json";
import { TypeBadge, RecordDetails } from "./RecordDetails";

type Move = typeof profile.experiences[number];
const moves = profile.experiences.filter(move => move.activeMove);
const reserve = profile.experiences.filter(move => !move.activeMove);

function RoleDetails({ move }: { move: Move }) {
  return <>
    <div className="record-line"><TypeBadge type={move.type} /><strong>{move.company}</strong></div>
    <h3>{move.role}</h3><p className="meta">{move.location} · {move.timeframe}</p>
    <RecordDetails tools={move.tools} bullets={move.bullets} />
  </>;
}

export default function ExperiencePanel() {
  const [selected, select] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  function arrow(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const columns = getComputedStyle(event.currentTarget.parentElement!).gridTemplateColumns.split(" ").length;
    const offsets: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: columns, ArrowUp: -columns };
    if (!(event.key in offsets)) return;
    event.preventDefault();
    const next = (index + offsets[event.key] + moves.length) % moves.length;
    select(next);
    buttons.current[next]?.focus();
  }

  return <div className="phase-stack">
    <div className="move-grid" role="group" aria-label="Select a move">{moves.map((move, index) =>
      <button className="phase-card move" key={move.slot} ref={el => { buttons.current[index] = el; }}
        aria-pressed={selected === index} aria-controls="battle-details" onClick={() => select(index)}
        onKeyDown={event => arrow(event, index)}>
        <strong>{move.moveName}</strong><span>{move.company}</span>
        <span className="record-line"><TypeBadge type={move.type} /><span className="category-tag">{move.category}</span></span>
        <span className="power">Power · {move.power}</span>
      </button>)}</div>
    <article id="battle-details" className="phase-card" aria-live="polite"><small>Battle description</small><RoleDetails move={moves[selected]} /></article>
    <details className="phase-card drawer"><summary>Move relearner <small>({reserve.length})</small></summary>
      {reserve.map(move => <article key={move.slot}><small>{move.moveName}</small><RoleDetails move={move} /></article>)}
    </details>
  </div>;
}
