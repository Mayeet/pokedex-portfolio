import { useEffect, useState } from "react";
import { FishingSpot } from "./CoastActivities";
import CoastalWildlife from "./CoastalWildlife";

const motionKey = "sinnoh.backgroundMotion";

function useBackgroundMotion() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      let saved = null;
      try {
        saved = localStorage.getItem(motionKey);
      } catch { /* Storage can be disabled in private browsing. */ }
      setEnabled(saved === null ? !preference.matches : saved === "on");
    };
    const initial = window.setTimeout(sync, 0);
    preference.addEventListener("change", sync);
    return () => {
      window.clearTimeout(initial);
      preference.removeEventListener("change", sync);
    };
  }, []);

  function toggle() {
    setEnabled(!enabled);
    try {
      localStorage.setItem(motionKey, enabled ? "off" : "on");
    } catch { /* The choice still applies to this visit. */ }
  }

  return { enabled, toggle };
}

const palettes = ["day", "sunset", "night"] as const;
export type Palette = typeof palettes[number];
export function localPalette(hour: number): Palette {
  if (hour >= 6 && hour < 17) return "day";
  if (hour >= 17 && hour < 20) return "sunset";
  return "night";
}
export default function SinnohSky({children}:{children:React.ReactNode}) {
  const motion = useBackgroundMotion();
  const [repel,setRepel]=useState(false);
  const [automatic, setAutomatic] = useState<Palette>("day");
  const [override, setOverride] = useState<Palette | null>(null);
  useEffect(() => {
    const update = () => setAutomatic(localPalette(new Date().getHours()));
    const initial = setTimeout(update, 0);
    const timer = setInterval(update, 15000);
    return () => {clearTimeout(initial); clearInterval(timer);};
  }, []);
  const palette = override ?? automatic;
  const next = palettes[(palettes.indexOf(palette) + 1) % palettes.length];
  return <>
    <div className="landscape" data-palette={palette} data-repel={repel} data-motion={motion.enabled ? "on" : "off"}>
      <div className="night-stars"/><i className="crescent"/>
      <div className="cloud-layer distant"/><div className="cloud-layer near"/>
      <div key={palette} className="sky-event"><i/><i/><i/></div>
      <div className="ocean-coast"/><div className="wave-glints"/><div className="grass-tufts"/><div className="sea-giant" aria-hidden="true"><i/><b/></div><div className="wind-band" aria-hidden="true"><i/><i/><i/></div><CoastalWildlife/>{!repel && <FishingSpot/>}
    </div>
    <div className="sky-tools" role="group" aria-label="Sky controls">
    {children}
    <button type="button" className="motion-switch" aria-label="Background motion"
      aria-pressed={motion.enabled} onClick={motion.toggle}
      title={motion.enabled ? "Pause background motion" : "Animate Pokémon and scenery"}>
      Motion {motion.enabled ? "on" : "off"}
    </button>
    <button className="repel-switch" aria-pressed={repel} onClick={()=>setRepel(!repel)}>Repel {repel?"on":"off"}</button>
    <button className="palette-switch" onClick={() => setOverride(next)} aria-label={`Sky: ${palette}. Switch to ${next}`} title={`Switch to ${next}`}>
      <svg viewBox="0 0 16 16" shapeRendering="crispEdges" aria-hidden="true">
        {palette==="night" ? <path fill="#fff1bd" d="M7 1H4v2H2v3H1v4h1v2h2v2h3v1h4v-1h2v-2H9v-1H7V9H6V5h1z"/> :
        <path fill={palette==="day"?"#ffe063":"#ff9b6a"} d="M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2zM6 4h4v1h1v1h1v4h-1v1h-1v1H6v-1H5v-1H4V6h1V5h1z"/>}
      </svg>
    </button></div>
  </>;
}
