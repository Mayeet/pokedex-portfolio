"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";

import profile from "@/data/pokedexProfile.json";
import DexPages,{counts} from "./DexPages";
import SinnohSky from "./SinnohSky";
import { playCue, setSound } from "./menuAudio";
import { Volume2, VolumeX } from "lucide-react";
import "./handheld.css";
import "./effects.css";
import "./discoveries.css";
import "./polish.css";

const tabs=["info","stats","projects","resume","contact"] as const;
export type DexTab=typeof tabs[number];
function readTab():DexTab{
 if(location.pathname.replace(/\/$/,"")==="/projects")return "projects";
 return tabs.find(t=>t===new URLSearchParams(location.search).get("tab"))??"info";
}
function subscribe(update:()=>void){window.addEventListener("popstate",update);window.addEventListener("dexnav",update);return ()=>{window.removeEventListener("popstate",update);window.removeEventListener("dexnav",update)}}
function navigate(tab:DexTab){
 history.pushState(null,"",tab==="projects"?"/projects/":"/?tab="+tab);
 window.dispatchEvent(new Event("dexnav"));
}
function PixelCover(){return <><i aria-hidden="true"/><b>POKÉDEX</b><small>Open</small></>}
export default function PortfolioShell({initialTab}:{initialTab:DexTab}){
 const tab=useSyncExternalStore(subscribe,readTab,()=>initialTab);
 const [pages,setPages]=useState<Record<DexTab,number>>({info:0,stats:0,projects:0,resume:0,contact:0});
 const page=pages[tab], count=counts[tab];
 const [on,power]=useState(true),[shiny,setShiny]=useState(false);
 const [audible, setAudible] = useState(false);
 const [slide, setSlide] = useState("");
 const [pressed, setPressed] = useState("");
 const releaseTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
 useEffect(() => () => {
   if (releaseTimer.current) clearTimeout(releaseTimer.current);
   setSound(false);
 }, []);
 const selectTab = useCallback((target: DexTab) => {
   if (target === tab) return;
   playCue("tab");
   setSlide("");
   navigate(target);
 }, [tab]);
 const jump = useCallback((target: number) => {
   if (target < 0 || target >= count || target === page) return;
   playCue("tick");
   setSlide(target > page ? "next" : "back");
   setPages(previous => ({...previous, [tab]:target}));
 }, [page, count, tab]);
 const direction = useCallback((key: string) => {
   setPressed(key);
   if (releaseTimer.current) clearTimeout(releaseTimer.current);
   releaseTimer.current = setTimeout(() => setPressed(""), 180);
   if (key === "ArrowUp") jump(page - 1);
   else if (key === "ArrowDown") jump(page + 1);
   else selectTab(tabs[(tabs.indexOf(tab) + (key === "ArrowLeft" ? 4 : 1)) % tabs.length]);
 }, [tab,page,jump,selectTab]);
 useEffect(()=>{function keydown(e:KeyboardEvent){if(e.target instanceof HTMLSelectElement||e.target instanceof HTMLInputElement||!on||e.altKey||e.metaKey||e.ctrlKey||!["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"].includes(e.key))return;e.preventDefault();direction(e.key)}
 window.addEventListener("keydown",keydown);return ()=>window.removeEventListener("keydown",keydown)},[direction,on]);
 return <main className="sinnoh" data-shiny={shiny}>
 <SinnohSky> <button className="speaker" title={audible?"Mute sound":"Enable sound"} aria-label="Sound" aria-pressed={audible}
   onClick={()=>{setSound(!audible);setAudible(!audible);}}>{audible?<Volume2/>:<VolumeX/>}</button></SinnohSky>
 <div className="device" data-on={on}>
 {!on && <button autoFocus className="closed-cover" aria-label="Open Pokédex" onClick={()=>{playCue("power");power(true)}}><PixelCover/></button>}
 <i className="hinge-lens" aria-hidden="true"/><i className="hardware-led" aria-hidden="true"/>

 <section className="lcd top-lcd" data-section={tab} data-entry={tab==="info" && page===0} aria-label="Display">{on?<><header>▼ {tab.toUpperCase()}</header>
 <div className="screen-body" data-slide={slide} key={tab+page}><DexPages openStats={()=>selectTab("stats")} tab={tab} page={page} jump={jump} shiny={shiny} toggle={()=>{playCue("shiny");setShiny(!shiny)}}/></div></>:<div className="off-glint"/>}</section>
 <div className="dpad" data-pressed={pressed}>{["Up","Right","Down","Left"].map(dir=><button key={dir} disabled={!on} aria-label={"D-pad "+dir} onClick={()=>direction("Arrow"+dir)}/>)}</div>
 <section className="lcd touch" aria-label="Touch controls">{on?<><nav aria-label="Sections">{tabs.map(t=><button key={t} aria-current={tab===t?"page":undefined} onClick={()=>selectTab(t)}>{t.toUpperCase()}</button>)}</nav>
 <div className="touch-actions">{tab==="projects" && <select className="party-select" aria-label="Choose project" value={page} onChange={ev=>jump(Number(ev.target.value))}>{profile.projects.map((project,i)=><option key={project.tmNumber} value={i}>{project.cardTitle}</option>)}<option value={profile.projects.length}>Interactive demos</option></select>}<button disabled={!page} onClick={()=>jump(page-1)}><i className="arrow-badge" aria-hidden="true"/> BACK</button><button disabled={page===count-1} onClick={()=>jump(page+1)}>NEXT <i className="arrow-badge down" aria-hidden="true"/></button><button className="quit" onClick={()=>{playCue("quit");power(false)}}>Quit</button><small className="dpad-hint">Use D Pad or Arrow Keys</small></div></>:<div className="power-menu"><button onClick={()=>{playCue("power");power(true)}}>Power On</button></div>}</section></div><footer className="portfolio-credit">© 2026 Mahith. All rights reserved.</footer></main>;
}
