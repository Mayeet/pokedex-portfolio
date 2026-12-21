import { discover } from "./TrainerLog";
import { playCue } from "./menuAudio";
import { useState, type CSSProperties } from "react";
import "./coastal-wildlife.css";

const residents = [
  {id:131,name:"lapras",seconds:24,phase:-1},
  {id:129,name:"magikarp",seconds:17,phase:-16},
  {id:425,name:"drifloon",seconds:21,phase:-16},
  {id:313,name:"volbeat",seconds:12,phase:-3},
  {id:314,name:"illumise",seconds:14,phase:-11}
];
export default function CoastalWildlife() {
  const [reaction,setReaction]=useState({id:0,n:0});
  return <div className="coastal-wildlife">{residents.map(({id,name,seconds,phase})=>
    <button type="button" aria-label={"Spot "+name} onClick={()=>{setReaction(r=>({id,n:r.n+1}));discover(String(id));discover("encounter");playCue("sparkle")}} key={id} className={'wild-route '+name} style={{"--leg":seconds+"s","--phase":phase+"s","--art":'url(/coast/'+id+'.gif)',"--still":'url(/coast/'+id+'.png)'} as CSSProperties}>
      <span className="wild-label">{name}</span>{reaction.id===id && <span key={reaction.n} className="wild-sparks" aria-hidden="true">✦</span>}
      <div className="wild-facing"><div className="wild-bob"><i key={reaction.id===id?reaction.n:0} className={"wild-art"+(reaction.id===id?" greeted":"")}/></div><i className="wild-wake"/></div>
    </button>)}</div>;
}
