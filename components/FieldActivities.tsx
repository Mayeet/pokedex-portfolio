import ShotCourt from "./ShotCourt";
import { useReducedMotion } from "framer-motion";
import { useState } from "react";

const stops = [
  { name:"College Station", x:24, y:62, note:"Texas A&M is where I study supply chain and MIS and build projects with other Aggies." },
  { name:"Madrid", x:77, y:41, note:"In spring 2027 I’m heading to Universidad Carlos III de Madrid for an exchange. It’ll be my first time in Europe." }
];
export function TownMap() {
  const [selected,setSelected]=useState(0);
  const [traveled,setTraveled]=useState(false);
  const reduced=useReducedMotion();
  return <article className="field-activity"><h2>Trainer Town Map</h2>
    <div className="route-map">
      <svg viewBox="0 0 240 100" preserveAspectRatio="none" aria-hidden="true" shapeRendering="crispEdges">
        <path fill="#a9c977" stroke="#658c69" strokeWidth="2" d="M0 0H80V8H107V18H91V30H79V43H68V57H62V70H49V83H36V70H24V53H9V45H0ZM240 0H210V10H201V20H192V27H183V34H174V46H194V52H209V60H225V76H240ZM141 0H157V10H147V15H135Z"/>
        <path fill="none" stroke="#fff8bc" strokeDasharray="4 4" strokeWidth="2" d="M58 62 Q117 6 185 41"/>
        <g key={selected} transform={!traveled || reduced ? (selected ? "translate(185 41)" : "translate(58 62)") : undefined}>
          {traveled && !reduced && <animateMotion dur="1.3s" fill="freeze" path={selected ? "M58 62 Q117 6 185 41" : "M185 41 Q117 6 58 62"}/>}
          <path transform={selected ? undefined : "scale(-1 1)"} fill="#fff5cd" stroke="#344d68" d="M-7 -9h4l-3-5h3l5 5h4l2 2-2 1H2l-5 5h-3l3-5h-4z"/>
        </g>
      </svg>
      {stops.map((s,i)=><button key={s.name} style={{left:s.x+"%",top:s.y+"%"}} onClick={()=>{if(i!==selected){setTraveled(true);setSelected(i)}}} aria-pressed={selected===i}>{s.name}</button>)}
    </div><section aria-live="polite"><h3>{stops[selected].name}</h3><p>{stops[selected].note}</p></section></article>;
}
const foods = [
  {name:"Egg", cost:35, protein:6}, {name:"½ cup lentils",cost:42,protein:9},
  {name:"Greek yogurt",cost:90,protein:17}, {name:"Chicken serving",cost:145,protein:26}
];
export function dutyInMillions(taxableMillions: number, ratePercent: number) {
  return taxableMillions * ratePercent / 100;
}

function TariffLab({back}: {back: () => void}) {
  const [value, setValue] = useState(100);
  const [rate, setRate] = useState(15);
  const duty = dutyInMillions(value, rate);
  const delta = duty - dutyInMillions(value, 15);
  return (
    <article className="field-activity">
      <button className="project-view" onClick={back}>Back to project</button>
      <h2>Section 232 · Duty lab</h2>
      <p>Try a sample shipment. Compare its duty with the model’s 15% terminal rate.</p>
      <label>Taxable imports · ${value}M
        <input type="range" min="0" max="500" step="10" value={value}
          onChange={event => setValue(Number(event.target.value))} />
      </label>
      <label>Tariff rate · {rate}%
        <input type="range" min="0" max="100" value={rate}
          onChange={event => setRate(Number(event.target.value))} />
      </label>
      <output aria-live="polite">
        Duty · ${duty.toFixed(1)}M<br />
        {delta === 0 ? "Same duty as baseline" :
          `${Math.abs(delta).toFixed(1)}M ${delta > 0 ? "more" : "less"} than baseline`}
      </output>
      <button className="project-view" onClick={() => { setValue(100); setRate(15); }}>Reset</button>
    </article>
  );
}

export function ProjectDemo({code,back}:{code:string;back:()=>void}) {
  const [budget,setBudget]=useState(200);
  const [distance,setDistance]=useState(16);
  const [guarded,setGuarded]=useState(false);
  if (code === "TM05") return <TariffLab back={back} />;
  const nutrition=code==="TM01";
  let best={protein:0,cost:0,names:[] as string[]};
  for(let mask=1;mask<16;mask++){
    const meal=foods.filter((_,i)=>mask & (1<<i));
    const cost=meal.reduce((n,f)=>n+f.cost,0),protein=meal.reduce((n,f)=>n+f.protein,0);
    if(cost<=budget && (protein>best.protein || (protein===best.protein && cost<best.cost))) best={cost,protein,names:meal.map(f=>f.name)};
  }
  const chance=Math.round(100/(1+Math.exp(-(.95-.055*distance-(guarded?.65:0)))));
  return <article className="field-activity"><button className="project-view" onClick={back}>Back to project</button>
    <h2>{nutrition?"Build a meal":"Shot lab"}</h2>
    {nutrition?<><p>Get the most protein from four sample portions at illustrative prices.</p>
      <label>Budget · ${(budget/100).toFixed(2)}<input type="range" min="50" max="350" step="5" value={budget} onChange={e=>setBudget(+e.target.value)}/></label>
      <output>{best.names.join(" + ")}<br/>{best.protein} g protein · ${(best.cost/100).toFixed(2)}</output></>:
      <><p>Try a shot in this simplified simulator.</p><label>Distance · {distance} ft<input type="range" min="2" max="32" value={distance} onChange={e=>setDistance(+e.target.value)}/></label>
      <label><input type="checkbox" checked={guarded} onChange={e=>setGuarded(e.target.checked)}/> Defender nearby</label>
      <output>{chance}% illustrative make probability</output><meter min="0" max="100" value={chance} aria-label="Illustrative make probability"/><ShotCourt setDistance={setDistance} distance={distance} chance={chance}/></>}
  </article>;
}
