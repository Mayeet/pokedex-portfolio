import { useEffect, useState, type CSSProperties } from "react";
import { CoastArt, visitorNames, type Visitor } from "./CoastArt";
import { playCue } from "./menuAudio";
import { discover } from "./TrainerLog";
import type { Palette } from "./SinnohSky";
import "./coast-visits.css";

const sprites = {
  gull: [278, "Wingull"], wren: [333, "Swablu"], koi: [456, "Finneon"],
  hare: [427, "Buneary"], ray: [170, "Chinchou"], hedgehog: [492, "Shaymin"],
} as const satisfies Record<Visitor, readonly [number, string]>;

const seconds = {
  gull: 12, wren: 14, koi: 6, hare: 10, ray: 12, hedgehog: 9,
  whale: 16, sail: 19, meteor: 2, fireflies: 9, rain: 16,
  shadow: 9, leaves: 6, wind: 7,
};
type EventName = keyof typeof seconds;
type Visit = { name: EventName; shiny: boolean };

const rotations: Record<Palette, EventName[]> = {
  day: ["gull", "koi", "leaves", "hare", "sail", "wren", "shadow", "koi", "whale", "wind", "hare", "rain"],
  sunset: ["wren", "hare", "wind", "koi", "sail", "gull", "leaves", "whale", "hare", "shadow", "koi", "rain"],
  night: ["ray", "meteor", "hare", "fireflies", "koi", "sail", "meteor", "whale", "wind", "ray", "fireflies", "rain"],
};

function isVisitor(name: EventName): name is Visitor {
  return name in visitorNames;
}

function VisitorButton({ species, shiny }: { species: Visitor; shiny: boolean }) {
  const [greeting, setGreeting] = useState(0);
  const [failed, setFailed] = useState(false);
  const [id, name] = sprites[species];
  const label = (shiny ? "Shiny " : "") + (failed ? visitorNames[species] : name);

  function greet() {
    setGreeting(count => count + 1);
    discover("encounter");
    playCue(shiny ? "shiny" : "sparkle");
  }

  return (
    <button type="button" className="coast-guest" data-shiny={shiny}
      aria-label={"Spot " + label} onClick={greet}>
      <span className="wild-label">{label}</span>
      <span className="guest-motion">
        {failed ? <CoastArt species={species}/> : (
          // eslint-disable-next-line @next/next/no-img-element -- Serve the original animated GIF.
          <img src={`/coast/${id}.gif`} alt="" onError={() => setFailed(true)}/>
        )}
        {shiny && <span className="guest-glitter" aria-hidden="true">✦</span>}
        {greeting > 0 && <span key={greeting} className="wild-sparks" aria-hidden="true">✦</span>}
      </span>
    </button>
  );
}

function Scenery({ name }: { name: Exclude<EventName, Visitor> }) {
  switch (name) {
    case "whale": return <div className="sea-giant"><i/><b/></div>;
    case "sail": return <div className="coast-sail"><CoastArt species="sail"/></div>;
    case "wind": return <div className="wind-band"><i/><i/><i/></div>;
    case "shadow": return <div className="cloud-shadow"/>;
    case "meteor": return <div className="sky-meteor"/>;
    case "leaves": return <div className="sky-leaves"><i/><i/><i/></div>;
    case "fireflies": return <div className="fireflies"><i/><i/><i/><i/><i/></div>;
    case "rain": return <div className="coast-rain"><i/><i/></div>;
  }
}

export default function CoastVisits({ palette, repel }: { palette: Palette; repel: boolean }) {
  const [visit, setVisit] = useState<Visit | null>(null);

  useEffect(() => {
    const rotation = rotations[palette];
    let index = 0;
    let rareAt = performance.now() + 300000;

    // One timer alternates a single mounted event with a short clear interval.
    function arrive() {
      const rare = performance.now() >= rareAt;
      const name = rare ? "hedgehog" : rotation[index++ % rotation.length];
      if (rare) rareAt = performance.now() + 300000;
      setVisit({ name, shiny: isVisitor(name) && Math.random() < 1 / 16 });
      timer = window.setTimeout(depart, seconds[name] * 1000);
    }

    function depart() {
      setVisit(null);
      timer = window.setTimeout(arrive, 3000);
    }

    let timer = window.setTimeout(arrive, 1200);
    return () => window.clearTimeout(timer);
  }, [palette]);

  if (!visit) return null;
  const { name, shiny } = visit;
  if (repel && (isVisitor(name) || name === "whale")) return null;
  return (
    <div className="coast-visit" data-event={name}
      style={{ "--pass": seconds[name] + "s" } as CSSProperties}>
      {isVisitor(name)
        ? <VisitorButton species={name} shiny={shiny}/>
        : <div aria-hidden="true"><Scenery name={name}/></div>}
    </div>
  );
}
