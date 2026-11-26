import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import profile from "@/data/pokedexProfile.json";

function barColor(value: number) {
  if (value >= 95) return "#23CD5E";
  if (value >= 85) return "#A0E515";
  if (value >= 70) return "#FFDD57";
  return "#FF7F0F";
}

export default function StatsPanel() {
  const { baseStats, pokedexEntry: entry } = profile;
  const [selected, select] = useState(baseStats[0]);
  const reduced = useReducedMotion();
  const total = baseStats.reduce((sum, stat) => sum + stat.value, 0);
  const trainer = {
    Education: entry.education, Degree: entry.degree, "Major GPA": entry.majorGpa,
    Graduation: entry.graduation, Nature: entry.nature, "Held Item": entry.heldItem,
  };

  return <>
    <table className="stats-table" aria-label="Base stats">
      <thead><tr><th scope="col">Stat</th><th scope="col">Value</th><th scope="col">Scale to 100</th></tr></thead>
      <tbody>{baseStats.map(stat => <tr key={stat.stat} data-selected={selected === stat}
        onMouseEnter={() => select(stat)} onClick={() => select(stat)}>
        <th scope="row"><button className="stat-button" data-stat={stat.stat} aria-controls="stat-inspector"
          aria-pressed={selected === stat} onFocus={() => select(stat)} onClick={() => select(stat)}>
          <b>{stat.stat}</b><span>{stat.label}</span></button></th>
        <td>{stat.value}</td><td><div className="meter" aria-hidden="true"><motion.i
          style={{ width: stat.value + "%", backgroundColor: barColor(stat.value), originX: 0 }}
          initial={reduced ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.2 }} /></div></td>
      </tr>)}</tbody>
      <tfoot><tr className="bst"><th scope="row">Base stat total (BST)</th><td>{total}</td><td /></tr></tfoot>
    </table>
    <section className="phase-card inspector" id="stat-inspector" aria-live="polite">
      <small>Stat inspector</small><h3>{selected.stat} · {selected.label}</h3><p>{selected.proof}</p>
    </section>
    <section className="trainer-info"><h3>Trainer info</h3><dl>{Object.entries(trainer).map(([key, value]) =>
      <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></section>
  </>;
}
