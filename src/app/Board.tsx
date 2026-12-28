"use client";
import {useEffect,useRef,useState,type PointerEvent} from "react";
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
 useEffect(()=>{
  latest.current=count;
  scene.current?.setCount(count);
 },[count]);

 function lean(e:PointerEvent<HTMLButtonElement>){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const box=e.currentTarget.getBoundingClientRect();
  const at=(v:number)=>Math.max(-1,Math.min(1,v*2-1));
  scene.current?.lean(at((e.clientX-box.left)/box.width),-at((e.clientY-box.top)/box.height));
 }
 function rest(){
  scene.current?.lean(0,0);
  scene.current?.hold(false);
 }
 return <button className="pcb" aria-label="Pulse the counter clock" onClick={onPulse} onPointerMove={lean}
  onPointerDown={()=>scene.current?.hold(true)} onPointerUp={()=>scene.current?.hold(false)} onPointerLeave={rest} onPointerCancel={rest}>
  {!ready&&<Image src={`/board/${count}.webp`} alt="" width={1400} height={854} priority/>}
  <span ref={stage} className={ready?"stage ready":"stage"} aria-hidden="true"/>
 </button>
}
