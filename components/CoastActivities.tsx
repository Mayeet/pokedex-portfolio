import { useEffect, useState } from "react";
import { discover } from "./TrainerLog";
import { playCue } from "./menuAudio";

export function FishingSpot() {
  const [phase, setPhase] = useState<"idle"|"cast"|"bite"|"caught"|"miss">("idle");
  const [catchName,setCatchName] = useState("");
  useEffect(() => {
    if(phase==="idle")return;
    const timer=window.setTimeout(()=>setPhase(phase==="cast"?"bite":phase==="bite"?"miss":"idle"),
      phase==="cast"?1800:phase==="bite"?4500:2200);
    return ()=>window.clearTimeout(timer);
  },[phase]);
  const label={idle:"Cast",cast:"Waiting…",bite:"Reel in!",miss:"Got away",caught:catchName}[phase];
  function fish() {
    if(phase==="idle"){setPhase("cast");return}
    if(phase!=="bite")return;
    const rare=Math.random()<.16;
    discover(rare?"131":"129");discover("encounter");
    setCatchName(rare?"Caught Lapras!":"Caught Magikarp!");setPhase("caught");playCue("sparkle");
  }
  return <button className="fishing" data-phase={phase} aria-label={label} onClick={fish}>
    <i aria-hidden="true"/><span aria-live="polite">{label}</span></button>;
}

export function FabFloor() {
  const [demand,setDemand]=useState(6),[capacity,setCapacity]=useState(4);
  const backlog=Math.max(0,demand-capacity);
  return <details className="fab-floor"><summary>Try the fab floor</summary><p>Sample scenario · one shift</p>
    <label>Incoming lots · {demand}<input type="range" min="1" max="10" value={demand} onChange={e=>setDemand(+e.target.value)}/></label>
    <label>Capacity · {capacity} lots<input type="range" min="1" max="10" value={capacity} onChange={e=>setCapacity(+e.target.value)}/></label>
    <div className="wafer-line" aria-hidden="true">{Array.from({length:backlog},(_,i)=><i key={i}/>)}<b>FAB</b><i className="moving-wafer"/></div>
    <output>{Math.min(demand,capacity)} lots processed · {backlog} waiting</output>
  </details>;
}
