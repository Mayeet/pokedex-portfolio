import { Fragment, useEffect, useRef, useState, type RefObject, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { ChartColumn, Layers, Microscope, Package, SlidersHorizontal, Sparkles } from "lucide-react";
import p from "@/data/pokedexProfile.json";
import { TypeBadge } from "./RecordDetails";
import { TownMap, ProjectDemo } from "./FieldActivities";
import { FabFloor } from "./CoastActivities";
import { Follower, TrainerLog, discover } from "./TrainerLog";
import { ContactLinks } from "./ContactLinks";
import { PixelBall, Handprint } from "./PixelIcons";
import type { DexTab } from "./PortfolioShell";

const e = p.pokedexEntry;
const card = e.trainerCard;
const moves = p.experiences.filter(x => x.activeMove);
const roles = [...p.experiences, ...p.leadership];
export const counts = {info:2,stats:4,projects:p.projects.length+1,resume:roles.length+1,contact:3};
const startDate = new Date(card.started);
const startedLabel = startDate.toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" });

function TrainerTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 1000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, []);
  if (!now) return <span>--:---:--:--</span>;
  const anniversary = new Date(startDate);
  anniversary.setUTCFullYear(now.getUTCFullYear());
  if (anniversary > now) anniversary.setUTCFullYear(now.getUTCFullYear() - 1);
  const years = anniversary.getUTCFullYear() - startDate.getUTCFullYear();
  const minutes = Math.floor((now.getTime() - anniversary.getTime()) / 60000);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor(minutes / 60) % 24;
  const remainder = minutes % 60;
  const label = `${years} years, ${days} days, ${hours} hours, ${remainder} minutes`;
  return <span title={label} role="img" aria-label={label}>
    {[years, days, hours, remainder].map((n, i) => String(n).padStart(i === 1 ? 3 : 2, "0")).join(":")}
  </span>;
}
function Portrait({ sources }: { sources: string[] }) {
  const [index, setIndex] = useState(0);
  return <Image className="portrait" alt={e.name + " portrait"} width={160} height={160} unoptimized
    src={sources[index] ?? "/sinnoh/trainer.png"}
    onError={() => setIndex(i => Math.min(i + 1, sources.length))} />;
}
function EvolutionLine({ shiny }: { shiny: boolean }) {
  const [selected, select] = useState(0);
  const reduced = useReducedMotion();
  const stage = p.evolutionLine[selected];
  return <>
    <h2>Evolution line</h2>
    <div className="evo-line">{p.evolutionLine.map((form, index) =>
      <Fragment key={form.dexNumber}>
        {form.evolveTrigger && <div className="evo-link">
          <svg viewBox="0 0 16 12" aria-hidden="true" shapeRendering="crispEdges"><path fill="currentColor" d="M0 4h8V0h2v2h2v2h2v1h2v2h-2v1h-2v2h-2v2H8V8H0z"/></svg>
          <small>{form.evolveTrigger}</small>
        </div>}
        <button className="evo-stage" data-unlocked={form.unlocked} aria-pressed={index === selected}
          aria-controls="evo-description" onClick={() => select(index)}>
          <span>{form.stage}</span>
          {form.unlocked ? <Portrait key={String(shiny)} sources={[shiny ? e.sprites.shiny : e.sprites.normal]}/> : <b className="mystery">?</b>}
          <strong>#{form.dexNumber} {form.name}</strong>
          {form.unlocked && <small>CURRENT</small>}
        </button>
      </Fragment>)}</div>
    <div id="evo-description" className="dialog" aria-live="polite">
      <motion.div key={stage.dexNumber} initial={{ opacity: reduced ? 1 : 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.18 }}>
        <b>{stage.name} · {stage.status}</b><p>{stage.description}</p>
      </motion.div>
    </div>
  </>;
}
function Chips({items}:{items:string[]}) {return <div className="chips">{items.map(t=><span key={t}>{t}</span>)}</div>}
function Bullets({items}:{items:string[]}) {return <ul>{items.map(t=><li key={t}>{t}</li>)}</ul>}
function openDetails(ref: RefObject<HTMLDetailsElement | null>) {
  if (!ref.current) return;
  ref.current.open = true;
  ref.current.querySelector("summary")?.focus();
}
function SummaryDetails({ badge, details, summary, label, children }: {
  badge: string; details: RefObject<HTMLDetailsElement | null>; summary: string; label: string; children: ReactNode;
}) {
  return <details className="project-description" ref={details} onToggle={event => { if (event.currentTarget.open) discover(badge); }}>
    <summary><span>{summary}</span><b>Back to summary</b></summary>
    <div className="project-notes" tabIndex={0} aria-label={label}>{children}</div>
  </details>;
}
function RecordPanel({ artwork, title, subtitle, facts, summary, children }: {
  artwork: ReactNode; title: string; subtitle: string; facts: ReactNode; summary?: string; children: ReactNode;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  return <article className="resume-record">
    <div className="record-top">
      <div className="record-tile">{artwork}</div>
      <div className="record-meta">
        <div className="record-name"><h2><PixelBall/> {title}</h2><p>{subtitle}</p></div>
        <div className="record-facts">{facts}</div>
        {summary && <button className="project-view" onClick={() => openDetails(details)}>View details</button>}
      </div>
    </div>
    {summary ? <SummaryDetails badge="resume" details={details} summary={summary} label={title + " details"}>
      <h2>{title}</h2><p>{subtitle}</p>{children}
    </SummaryDetails> : <div className="record-band"><div className="record-copy" tabIndex={0} aria-label={title + " details"}>{children}</div></div>}
  </article>;
}
function ProjectCard({page,jump}:{page:number;jump:(index:number)=>void}){
 const project=p.projects[page];
 const details=useRef<HTMLDetailsElement>(null);
 const cover = useRef<HTMLDivElement>(null);
 useEffect(() => { if (discover("scan."+project.tmNumber)) cover.current?.classList.add("first-scan"); }, [project.tmNumber]);
 const Icon=({Optimization:SlidersHorizontal,Analytics:ChartColumn,Research:Microscope,"Supply Chain":Package,Product:Layers})[project.category]??Layers;
 return <article className="project-card">
   <div className="project-overview">
     <div ref={cover} className="project-cover" data-category={project.category}>
       <small>{project.tmNumber} · {project.category}</small>
       <Icon aria-hidden="true"/>
       <strong>{project.headlineMetric}</strong>
     </div>
     <div className="project-meta">
       <h2><PixelBall/> {String(page+1).padStart(3,"0")} {project.cardTitle === "NutrientOptimizer" ? <>Nutrient<wbr/>Optimizer</> : project.cardTitle}</h2>
       <Chips items={project.tools}/>
       <button className="project-view" onClick={() => openDetails(details)}>View Project</button>
     </div>
   </div>
   <SummaryDetails badge="project" details={details} summary={project.summary} label="Full project description">
       <h2>{project.title}</h2><p>{project.subtitle}</p>
       <Chips items={project.tools}/>
       <Bullets items={project.bullets}/>
       {"links" in project && project.links && <div className="project-detail-links">{project.links.map(link => <a className="project-view" key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>)}</div>}
       <div className="jumps" aria-label="Select project">{p.projects.map((x,i)=><button key={x.tmNumber} aria-label={x.title} aria-pressed={i===page} onClick={()=>jump(i+1)}>{String(i+1).padStart(2,"0")}</button>)}</div>
   </SummaryDetails>
 </article>;
}
function DemoLibrary() {
 const [demo,setDemo]=useState<string | null>(null);
 if(demo) return <ProjectDemo code={demo} back={()=>setDemo(null)}/>;
 return <article className="record-copy" tabIndex={0} aria-label="Interactive demo library">
   <h2>Interactive demos</h2>
   <p>Explore earlier interactive experiments.</p>
   <div className="demo-library">
     <button className="project-view" onClick={()=>setDemo("TM01")}>Nutrient Optimizer · Meal demo</button>
     <button className="project-view" onClick={()=>setDemo("TM02")}>NBA Shot Probability · Shot lab</button>
     <button className="project-view" onClick={()=>setDemo("TM05")}>Section 232 · Duty lab</button>
   </div>
   <p>Full projects</p>
   <div className="demo-library">
     <a className="project-view" href="https://nba-shot-probability.vercel.app/" target="_blank" rel="noopener noreferrer">NBA Shot Probability</a>
     <a className="project-view" href="https://mrk-section232-research.vercel.app/" target="_blank" rel="noopener noreferrer">Section 232</a>
   </div>
 </article>;
}
export default function DexPages({tab,page,jump,shiny,toggle,openStats}:{openStats:()=>void;tab:DexTab;page:number;jump:(n:number)=>void;shiny:boolean;toggle:()=>void}){
 const [burst, setBurst] = useState(0);
 const [stat,selectStat]=useState(0),[move,selectMove]=useState(0);
 if(tab==="info"){
  if(page===1)return <article className="record-copy about-bio" aria-label="About & interests" tabIndex={0}>
    {e.aboutParagraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
  </article>;
  return <><div className="entry-top">
    <div className="entry-photo"><Portrait key={String(shiny)} sources={[shiny ? e.sprites.shiny : e.sprites.normal]} />
      {shiny && <i className="trainer-ball" aria-hidden="true"/>}
      {burst > 0 && <span key={burst} className="sparkle-ring" aria-hidden="true">
        {Array.from({length:8},(_,i)=><i key={i} style={{rotate:i*45+"deg"}}/>)}
      </span>}
      <button className="spark" onClick={()=>{setBurst(n=>n+1);toggle()}} aria-label="Shiny mode" aria-pressed={shiny}><Sparkles size={14}/></button></div>
    <div className="entry-data">
      <div className="entry-name"><h2><PixelBall/> {e.dexNumber} {e.name.split(" ")[0]}</h2><p>{e.species}</p><button className="stats-link" onClick={openStats}>View stats</button></div>
      <div className="entry-marks"><div className="print-seal"><Handprint/></div>
        <div className="entry-types">{e.types.map(t=><TypeBadge key={t} type={t}/>)}</div>
        <dl className="measurements"><div><dt>HT</dt><dd>{e.ht}</dd></div><div><dt>WT</dt><dd>{e.wt}</dd></div></dl>
      </div>
    </div></div>
    <div className="entry-band"><p>{e.flavorText}</p></div></>;
 }
 if(tab==="stats"){
  if(page===3)return <EvolutionLine shiny={shiny}/>;
  if(page===1)return <div className="dialog full">{Object.entries(p.abilities).map(([k,a])=><section key={k}><h3>{k} ability · {a.name}</h3><p>{a.description}</p></section>)}<p><b>Nature:</b> {e.nature}</p><p><b>Held item:</b> {e.heldItem}</p></div>;
  if(page===2)return <><div className="move-box">{moves.map((m,i)=><button key={m.slot} aria-pressed={i===move} onClick={()=>selectMove(i)}><b>{m.moveName}</b><TypeBadge type={m.type}/><small>{m.category} · {m.power}</small></button>)}</div><div className="dialog"><b>{moves[move].company}</b><p>{moves[move].moveStory}</p></div></>;
  return <><div className="statbox">{p.baseStats.map((s,i)=><button key={s.stat} aria-pressed={stat===i} onClick={()=>selectStat(i)}><b>{s.stat}</b><span>{s.label}</span><strong>{s.value}</strong><i><em style={{animationDelay:i*55+"ms",width:s.value+"%",background:s.value>=95?"#23CD5E":s.value>=85?"#a0e515":s.value>=70?"#ffdd57":"#ff7f0f"}}/></i></button>)}<b>Total · {p.baseStats.reduce((n,s)=>n+s.value,0)}</b></div><div className="dialog">{p.baseStats[stat].proof}</div></>;
 }
 if(tab==="projects")return page===0 ? <DemoLibrary/> : <ProjectCard key={page} page={page-1} jump={jump}/>;
 if(tab==="resume"){
  if(page===roles.length) return <article className="record-copy" tabIndex={0} aria-label="Education, skills and certifications">
   <h2>Education</h2><p>{e.education}<br/>{e.degree}<br/>{e.graduation}<br/>{e.majorGpa} · {e.gpa}<br/>Minor: {e.minor}</p>
   <p><b>Coursework</b> · {e.coursework.join(", ")}</p>
   <h3>Product</h3><p>{p.skills.product.join(", ")}</p>
   <h3>Supply chain</h3><p>{p.skills.supplyChain.join(", ")}</p>
   <h3>Tools</h3><p>{p.skills.tools.join(", ")}</p>
   <h3>Certifications</h3><Bullets items={p.skills.certifications}/>
   <h3>Interests</h3><p>{p.interests.join(", ")}</p>
  </article>;
  const r=roles[page], org="org" in r?r.org:r.company;
  const [current, upcoming]=r.timeframe.split(" | ");
  const [from,to]=current.split(" to ");
  const shortDate=(date:string)=>date.replace(/^([A-Za-z]{3})[a-z]+ (?=\d)/,"$1 ");
  const label=org.split(" (")[0];
  return <RecordPanel summary={r.summary} artwork={<Image src={r.logo} alt={label + " logo"} width={160} height={160} unoptimized className="resume-logo"/>}
    title={String(page+1).padStart(3,"0")+" "+label} subtitle={r.role.split(" (")[0]}
    facts={<dl>{[["FROM",from],["TO",to]].map(([k,v])=><div key={k}><dt>{k}:</dt><dd>{shortDate(v)}</dd></div>)}</dl>}>
    <p>{r.location}</p>{org.includes("NXP") && <FabFloor/>}<Bullets items={r.bullets}/>{upcoming&&<p>{upcoming}</p>}{"tools" in r&&<Chips items={r.tools}/>}
  </RecordPanel>;
 }
 if(page===1)return <TrainerLog/>;
 if(page===2)return <TownMap/>;
 return <article className="contact-card" aria-label="Trainer Card">
   <h2><PixelBall/> TRAINER CARD <PixelBall/></h2>
   <div className="contact-identity">
     <dl>{Object.entries({Name:card.name,School:card.school,Program:card.major,Time:<TrainerTime/>,Started:startedLabel}).map(([label,value])=>
       <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
     <div className="contact-portrait"><p>ID No. <b>{card.id}</b></p><Portrait sources={[e.sprites.trainer,e.sprites.normal]}/><Follower/></div>
   </div>
   <ContactLinks/>
   <div className="trainer-destinations"><button className="log-link" onClick={()=>jump(1)}>Encounter log &amp; badges</button><button className="log-link" onClick={()=>jump(2)}>Town Map</button></div>
 </article>;
}
