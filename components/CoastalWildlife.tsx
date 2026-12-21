import { discover } from "./TrainerLog";
import { playCue } from "./menuAudio";
import type { Palette } from './SinnohSky';
import { useEffect, useState, type CSSProperties } from "react";
import "./coastal-wildlife.css";

const residents = [
  {id:131,name:"lapras",seconds:24,phase:-1},
  {id:129,name:"magikarp",seconds:17,phase:-16},
  {id:425,name:"drifloon",seconds:21,phase:-16},
  {id:313,name:"volbeat",seconds:12,phase:-3},
  {id:314,name:"illumise",seconds:14,phase:-11}
] as const;

type Resident = typeof residents[number]["name"];
// Leave the third spot for the single timed encounter in CoastVisits.
type Group = [Resident] | [Resident, Resident];
const lineups: Record<Palette, Group[]> = {
  day: [["lapras", "magikarp"], ["magikarp"], ["lapras"]],
  sunset: [["drifloon", "magikarp"], ["lapras"], ["drifloon", "lapras"], ["magikarp"]],
  night: [["volbeat", "drifloon"], ["illumise"], ["illumise", "drifloon"], ["volbeat"]],
};

export default function CoastalWildlife({palette, motion}:{palette: Palette; motion: boolean}) {
  const lineup = lineups[palette];
  const [slot, setSlot] = useState(0);
  useEffect(() => {
    if (!motion) return;
    const timer = window.setInterval(() => setSlot(n => (n + 1) % lineup.length), 34000);
    return () => window.clearInterval(timer);
  }, [lineup, motion]);
  const [reaction,setReaction]=useState({id:0,n:0});
  return <div className="coastal-wildlife">{residents.filter(r => lineup[slot].includes(r.name)).map(({id,name,seconds,phase})=>
    <button type="button" aria-label={"Spot "+name} onClick={()=>{setReaction(r=>({id,n:r.n+1}));discover(String(id));discover("encounter");playCue("sparkle")}} key={id} className={'wild-route '+name} style={{"--leg":seconds+"s","--phase":phase+"s","--art":'url(/coast/'+id+'.gif)',"--still":'url(/coast/'+id+'.png)'} as CSSProperties}>
      <span className="wild-label">{name}</span>{reaction.id===id && <span key={reaction.n} className="wild-sparks" aria-hidden="true">✦</span>}
      <div className="wild-facing"><div className="wild-bob"><i key={reaction.id===id?reaction.n:0} className={"wild-art"+(reaction.id===id?" greeted":"")}/></div><i className="wild-wake"/></div>
    </button>)}</div>;
}
