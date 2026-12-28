"use client";
import {useEffect,useRef,useState,useSyncExternalStore} from "react";
import Drawing from "./boards/Drawing";

type Version="drawing"|"glossy"|"matte";
export const BOARDS:Record<number,Version>={1:"drawing",2:"glossy",3:"matte"};

const SCENES={
 glossy:()=>import("./boards/glossy"),
 matte:()=>import("./boards/matte"),
};
type BoardScene=Awaited<ReturnType<Awaited<ReturnType<typeof SCENES.matte>>["createBoardScene"]>>;

// Phones and tablets get a flat picture from straight above, and no 3D at all.
// Keep in step with the same query in site.css.
const FLAT="(max-width:820px),(hover:none)";
function watchFlat(changed:()=>void){
 const query=matchMedia(FLAT);
 query.addEventListener("change",changed);
 return ()=>query.removeEventListener("change",changed);
}

const REACH=80; // px outside the board where it starts to notice the pointer

export default function Board({version,count,onPulse}:{version:Version;count:number;onPulse:()=>void}){
 const scene=useRef<BoardScene>(null);
 const counted=useRef(false);
 const release=()=>scene.current?.hold(false);
 return <button className={"pcb "+version} aria-label="Pulse the counter clock"
  onPointerDown={e=>{
   // A mouse counts on the way down so it feels instant. Touch waits for the
   // click, since the finger may be starting a scroll.
   counted.current=e.pointerType==="mouse"&&e.button===0;
   if(!counted.current) return;
   scene.current?.hold(true);
   onPulse();
  }}
  onClick={e=>{
   if(e.detail===0||!counted.current) onPulse();
   counted.current=false;
  }}
  onPointerUp={release} onPointerLeave={release} onPointerCancel={release}>
  {version==="drawing"?<Drawing count={count}/>:<Model name={version} count={count} scene={scene}/>}
 </button>
}

// A picture of the board shows straight away and stays if WebGL is missing. There
// is one per count, so the counter works either way.
function Model({name,count,scene}:{name:keyof typeof SCENES;count:number;scene:React.RefObject<BoardScene|null>}){
 const stage=useRef<HTMLSpanElement>(null);
 const latest=useRef(count);
 const [ready,setReady]=useState(false);
 const flat=useSyncExternalStore(watchFlat,()=>matchMedia(FLAT).matches,()=>false);

 useEffect(()=>{
  // Asked again here because `flat` is still false on the first pass after load.
  if(flat||matchMedia(FLAT).matches) return;
  let gone=false;
  SCENES[name]().then(m=>gone?null:m.createBoardScene(stage.current!,latest.current)).then(made=>{
   if(!made) return;
   if(gone) return made.dispose();
   scene.current=made;
   made.setCount(latest.current);
   setReady(true);
  }).catch(error=>{
   console.warn("3D board unavailable",error);
   // Fetch every picture now so presses don't wait on the network.
   for(let i=0;i<16;i++) new window.Image().src=`/board/${name}/${i}.webp`;
  });
  return ()=>{
   gone=true;
   scene.current?.dispose();
   scene.current=null;
   setReady(false);
  };
 },[name,scene,flat]);
 // Have the next picture waiting, so a tap shows it at once.
 useEffect(()=>{
  if(flat) new window.Image().src=`/board/${name}/flat/${(count+1)%16}.webp`;
 },[name,count,flat]);
 // The board leans towards the pointer, but only once it is close.
 useEffect(()=>{
  if(flat) return;
  const button=stage.current!.parentElement!, hero=button.closest("section")!;
  const still=matchMedia("(prefers-reduced-motion:reduce)");
  const clamp=(v:number)=>Math.max(-1,Math.min(1,v));
  function face(x:number,y:number){
   scene.current?.lean(x,y);
   button.style.setProperty("--lean",`rotateX(${y*9}deg) rotateY(${x*14}deg)`);
  }
  function lean(e:PointerEvent){
   if(still.matches) return;
   const box=button.getBoundingClientRect();
   const x=e.clientX-box.left-box.width/2, y=box.top+box.height/2-e.clientY;
   const gap=Math.hypot(Math.max(0,Math.abs(x)-box.width/2),Math.max(0,Math.abs(y)-box.height/2));
   const pull=Math.max(0,1-gap/REACH);
   face(clamp(x/(box.width/2))*pull,clamp(y/(box.height/2))*pull);
  }
  const rest=()=>face(0,0);
  hero.addEventListener("pointermove",lean);
  hero.addEventListener("pointerleave",rest);
  return ()=>{
   hero.removeEventListener("pointermove",lean);
   hero.removeEventListener("pointerleave",rest);
  };
 },[scene,flat]);
 useEffect(()=>{
  latest.current=count;
  scene.current?.setCount(count);
 },[count,scene]);

 return <>
  {!ready&&<picture>
   <source media={FLAT} srcSet={`/board/${name}/flat/${count}.webp`}/>
   <img src={`/board/${name}/${count}.webp`} alt="" fetchPriority="high"/>
  </picture>}
  <span ref={stage} className={ready?"stage ready":"stage"} aria-hidden="true"/>
 </>
}
