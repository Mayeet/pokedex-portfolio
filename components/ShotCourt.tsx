import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export default function ShotCourt({distance,chance,setDistance}:{distance:number;chance:number;setDistance:(feet:number)=>void}) {
  const reduced=useReducedMotion();
  const [shot,setShot]=useState<{id:number;made:boolean;start:number;height:number}|null>(null);
  const [flying,setFlying]=useState(false);
  useEffect(()=>{
    if(!flying)return;
    const timer=window.setTimeout(()=>setFlying(false),900);
    return ()=>window.clearTimeout(timer);
  },[flying]);
  const [angle,setAngle]=useState(Math.PI/2);
  const [marks,setMarks]=useState<{x:number;y:number;made:boolean}[]>([]);
  const x=100+distance*2.3*Math.cos(angle),y=12+distance*2.3*Math.sin(angle);
  const start=135-distance*3;
  function shoot() {
    const made=Math.random()*100<chance;
    setMarks(previous=>[...previous,{x,y,made}]);
    setShot({id:(shot?.id??0)+1,made,start,height:Math.max(2,23-distance*.66)});
    setFlying(!reduced);
  }
  const path=shot ? `M${shot.start} 59 Q${(shot.start+175)/2} ${shot.height-20} 175 34 ${shot.made?"L175 63":"Q158 17 150 59"}` : "";
  return <div className="shot-court">
    <label>Shot chart · tap to choose a spot</label>
    <svg className="shot-map" viewBox="0 0 200 96" role="img" aria-label="Half court shot locations" onClick={e=>{
      const svg=e.currentTarget, matrix=svg.getScreenCTM(); if(!matrix)return;
      const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
      const dx=point.x-100,dy=Math.max(0,point.y-12);
      setAngle(Math.atan2(dy,dx));setDistance(Math.max(2,Math.min(32,Math.round(Math.hypot(dx,dy)/2.3))));
    }}>
      <rect width="200" height="96" fill="#d5aa79"/><path d="M77 0v44h46V0 M24 0v15a76 76 0 0 0 152 0V0" fill="none" stroke="white"/>
      <circle cx="100" cy="12" r="4" fill="none" stroke="#934127"/>
      {marks.map((m,i)=>m.made?<circle key={i} cx={m.x} cy={m.y} r="3" fill="green"/>:<path key={i} d={`M${m.x-3} ${m.y-3}l6 6m0-6l-6 6`} stroke="#a52a35"/>)}
      <circle cx={x} cy={y} r="5" fill="none" stroke="#153c72" strokeWidth="2"/>
    </svg>
    <svg viewBox="0 0 210 76" role="img" aria-label="Practice court and basket">
      <rect width="210" height="76" fill="#b8dbc9"/><path d="M0 66H210V76H0Z" fill="#dba975"/>
      <path d="M193 15V65M187 10V37" stroke="#41566a" strokeWidth="3"/>
      <path d="M168 35l4 12h9l4-12" fill="none" stroke="white" strokeWidth="2"/>
      <path d="M166 34h21" stroke="#bc4534" strokeWidth="3"/>
      <g key={shot?.id??0} transform={!flying ? `translate(${start} 59)` : undefined}>
        {shot && flying && <animateMotion dur="0.9s" path={path} fill="freeze"/>}
        <circle r="5" fill="#fa912d" stroke="#5e341e"/><path d="M-4 -1h8M0 -5v10" stroke="#75462b"/>
      </g>
    </svg>
    <button className="project-view" disabled={flying && !reduced} onClick={shoot}>Shoot</button>
    <span role="status">{shot && (!flying || reduced) && (shot.made?" Swish!":" Off the rim!")}</span>
  </div>;
}
