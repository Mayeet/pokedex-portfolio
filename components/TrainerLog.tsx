import Image from "next/image";
import { useSyncExternalStore, useState } from "react";
import { Award, Compass, Star } from "lucide-react";

const prefix = "sinnoh.discovery.";
const session = new Map<string,string>();
export function firstSeen(key: string) {
  try { return localStorage.getItem(prefix + key) || session.get(key) || ""; }
  catch { return session.get(key) || ""; }
}
export function discover(key: string) {
  if (firstSeen(key)) return false;
  const date = new Date().toISOString();
  session.set(key, date);
  try { localStorage.setItem(prefix + key, date); } catch { /* Keep this visit in memory. */ }
  window.dispatchEvent(new Event("dex-discovery"));
  return true;
}
function subscribe(update: () => void) {
  window.addEventListener("dex-discovery", update);
  window.addEventListener("storage", update);
  return () => {
    window.removeEventListener("dex-discovery", update);
    window.removeEventListener("storage", update);
  };
}
const visitors = [[131,"Lapras","Water"],[129,"Magikarp","Water"],[425,"Drifloon","Sky"],[313,"Volbeat","Grass"],[314,"Illumise","Grass"]] as const;
const badges = [
  { key:"project", name:"Researcher", hint:"Open a project’s details", Icon:Compass },
  { key:"resume", name:"Archivist", hint:"Open a résumé entry’s details", Icon:Award },
  { key:"encounter", name:"Spotter", hint:"Click a Pokémon in the scene", Icon:Star },
];
let selectedFollower="";
function followerSnapshot(){return firstSeen("follower") || selectedFollower}
export function Follower(){
  const id=useSyncExternalStore(subscribe,followerSnapshot,()=>"");
  const species=visitors.find(v=>String(v[0])===id);
  return species?<Image className="trainer-follower" src={'/coast/'+id+'.png'} width={48} height={48} alt={species[1]+" companion"}/>:null;
}
function chooseFollower(id:string){
  selectedFollower=id;session.set("follower",id);
  try{localStorage.setItem(prefix+"follower",id)}catch{}
  window.dispatchEvent(new Event("dex-discovery"));
}
export function TrainerLog() {
  const [habitat,setHabitat]=useState("Water");
  const follower=useSyncExternalStore(subscribe,followerSnapshot,()=>"");
  const dates = useSyncExternalStore(subscribe, () => visitors.map(([id]) => firstSeen(String(id))).join("|"), () => "||||").split("|");
  const earned = useSyncExternalStore(subscribe, () => badges.map(b => firstSeen(b.key) ? "1" : "0").join(""), () => "000");
  return <article className="trainer-log"><h2>Encounter log</h2>
    <div className="habitat-tabs">{["Water","Grass","Sky"].map(h=><button key={h} aria-pressed={habitat===h} onClick={()=>setHabitat(h)}>{h}</button>)}</div>
    <div className="log-grid">{visitors.map(([id,name,sky],i) => sky===habitat && <div key={id}>
      <Image src={'/coast/'+id+'.png'} width={96} height={96}
        unoptimized alt="" data-seen={Boolean(dates[i])}/>
      <strong>{dates[i] ? name : "???"}</strong><small>{sky}</small>
      {dates[i] && <time dateTime={dates[i]} title={new Date(dates[i]).toLocaleString()}>{new Date(dates[i]).toLocaleDateString()}</time>}
      {dates[i] && <button aria-pressed={follower===String(id)} onClick={()=>chooseFollower(follower===String(id)?"":String(id))}>{follower===String(id)?"Following":"Follow"}</button>}
    </div>)}</div>
    <h2>Trainer badges</h2><div className="log-grid">{badges.map(({key,name,hint,Icon},i) =>
      <div key={key} data-earned={earned[i]==="1"}><Icon aria-label={earned[i]==="1" ? "Earned" : "Locked"}/><strong>{name}</strong><small>{hint}</small></div>)}</div>
  </article>;
}
