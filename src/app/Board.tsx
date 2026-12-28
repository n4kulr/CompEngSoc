"use client";
import {useEffect,useRef,useState} from "react";
import Image from "next/image";
import type {BoardScene} from "./board-scene";

// A picture of the board shows straight away and stays if WebGL is missing. There
// is one per count, so the counter works either way.
export default function Board({count,onPulse}:{count:number;onPulse:()=>void}){
 const stage=useRef<HTMLSpanElement>(null);
 const scene=useRef<BoardScene>(null);
 const latest=useRef(count);
 const [ready,setReady]=useState(false);

 useEffect(()=>{
  let gone=false;
  import("./board-scene").then(m=>gone?null:m.createBoardScene(stage.current!,latest.current)).then(made=>{
   if(!made) return;
   if(gone) return made.dispose();
   scene.current=made;
   made.setCount(latest.current);
   setReady(true);
  }).catch(error=>console.warn("3D board unavailable",error));
  return ()=>{
   gone=true;
   scene.current?.dispose();
   scene.current=null;
  };
 },[]);
 // The board faces the pointer wherever it is in the hero.
 useEffect(()=>{
  const board=stage.current!, hero=board.closest("section")!;
  const still=matchMedia("(prefers-reduced-motion:reduce)");
  function face(x:number,y:number){
   scene.current?.lean(x,y);
   board.parentElement!.style.setProperty("--lean",`rotateX(${y*9}deg) rotateY(${x*14}deg)`);
  }
  function lean(e:PointerEvent){
   if(still.matches) return;
   const box=board.getBoundingClientRect();
   // tanh keeps responding far from the board without ever tipping too far.
   face(
    Math.tanh((e.clientX-box.left-box.width/2)/(box.width*.45)),
    Math.tanh((box.top+box.height/2-e.clientY)/(box.height*.35)),
   );
  }
  const rest=()=>face(0,0);
  hero.addEventListener("pointermove",lean);
  hero.addEventListener("pointerleave",rest);
  return ()=>{
   hero.removeEventListener("pointermove",lean);
   hero.removeEventListener("pointerleave",rest);
  };
 },[]);
 useEffect(()=>{
  latest.current=count;
  scene.current?.setCount(count);
 },[count]);

 const release=()=>scene.current?.hold(false);
 return <button className="pcb" aria-label="Pulse the counter clock" onClick={onPulse}
  onPointerDown={()=>scene.current?.hold(true)} onPointerUp={release} onPointerLeave={release} onPointerCancel={release}>
  {!ready&&<Image src={`/board/${count}.webp`} alt="" width={1400} height={1158} priority/>}
  <span ref={stage} className={ready?"stage ready":"stage"} aria-hidden="true"/>
 </button>
}
