"use client";
import {useEffect,useState} from "react";
import Photo from "@/components/ui/Photo";

const GROUPS=[
 {title:"Workshops",sizes:"(max-width:600px) 90vw, 700px",photos:[
  {name:"workshop-demo",widths:[640,1280,2000],alt:"Students gathered around a small motor as one of them explains how to wire it"},
  {name:"workshop-room",widths:[640,1060],alt:"Two tables of students building circuits at a workshop"},
  {name:"motors",widths:[640,1155],alt:"Small motors with wires soldered on, spread across a workbench"},
  {name:"talk",widths:[640,843],alt:"A speaker presenting on digital chip design"},
 ]},
 {title:"Socials",sizes:"(max-width:600px) 90vw, 510px",photos:[
  {name:"games-table",widths:[640,1040],alt:"A full table of students playing cards"},
  {name:"jeopardy-host",widths:[640,1120],alt:"Students sharing snacks during a Jeopardy night"},
  {name:"banner-duo",widths:[640,730],alt:"Two members holding the Computer Engineering Society banner, thumbs up"},
  {name:"dinner",widths:[640,1280],alt:"Six members eating together at an outdoor table at night"},
 ]},
];
const HOLD=3000;

/** Two frames that take turns fading to their next photo. Hovering or focusing pauses them; a press skips ahead. */
export default function Life(){
 const [step,setStep]=useState({shown:GROUPS.map(()=>0),turn:0});
 const [paused,setPaused]=useState(false);
 const next=(g:number)=>setStep(s=>({shown:s.shown.map((n,i)=>i===g?(n+1)%GROUPS[g].photos.length:n),turn:(g+1)%GROUPS.length}));
 useEffect(()=>{
  if(paused||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  const t=setTimeout(()=>next(step.turn),HOLD);
  return()=>clearTimeout(t);
 },[step,paused]);
 return <section className="band life"><div className="wrap">
  {GROUPS.map(({title,sizes,photos},g)=><div key={title}>
   <button type="button" onClick={()=>next(g)}
    onPointerEnter={e=>{if(e.pointerType==="mouse")setPaused(true)}} onPointerLeave={()=>setPaused(false)}
    onFocus={e=>{if(e.currentTarget.matches(":focus-visible"))setPaused(true)}} onBlur={()=>setPaused(false)}>
    {photos.map((p,i)=><span key={p.name} className={i===step.shown[g]?"on":undefined} aria-hidden={i!==step.shown[g]}><Photo {...p} sizes={sizes}/></span>)}
   </button>
   <h2>{title}</h2>
  </div>)}
 </div></section>
}
