import { Aperture, Sparkles, Zap, Radio } from "lucide-react";
import profile from "@/data/pokedexProfile.json";
import { TypeBadge } from "./RecordDetails";
import ProfileSprite from "./ProfileSprite";

export default function SummaryCard({ shiny, toggle }: { shiny: boolean; toggle: () => void }) {
  const entry = profile.pokedexEntry;
  return <aside className="summary surface" aria-label="Pokédex summary">
    <div className="card-rail"><span><Aperture /> Pokédex data</span></div>
    <div className="summary-body">
      <div className="stage-wrap"><ProfileSprite key={String(shiny)} shiny={shiny} />
        <button className="shiny" onClick={toggle} aria-pressed={shiny}><Sparkles /> Shiny</button></div>
      <div className="identity"><h1>{entry.name}</h1>
        <dl className="dex-data">
          <div><dt>Entry</dt><dd>#{entry.dexNumber}</dd></div>
          <div><dt>Type</dt><dd className="types">{entry.types.map(type => <TypeBadge key={type} type={type} />)}</dd></div>
          <div><dt>Category</dt><dd>{entry.category}</dd></div>
        </dl>
      </div>
      <p className="flavor">{entry.flavorText}</p>
      <section className="abilities"><h2>Abilities</h2>
        {Object.entries(profile.abilities).map(([kind, ability]) => <details key={kind} open={kind === "primary"}>
          <summary>{kind === "primary" ? <Radio /> : <Zap />}<strong>{ability.name}</strong><small>{kind}</small></summary>
          <p>{ability.description}</p></details>)}
      </section>
    </div>
  </aside>;
}
