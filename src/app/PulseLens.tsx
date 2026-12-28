"use client";
import {useEffect,useRef} from "react";
import Traces from "./Traces";

// Lights up the clock pulses around the cursor. The lens is a small box that
// follows the pointer, holding a bright copy of the hero's waveform shifted back
// by the same amount, so only the lens repaints, not the whole hero.
export default function PulseLens({count}:{count:number}){
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const lens=ref.current!, hero=lens.parentElement!;
  let frame=0;
  function move(e:PointerEvent){
   cancelAnimationFrame(frame);
   frame=requestAnimationFrame(()=>{
    const box=hero.getBoundingClientRect();
    lens.style.setProperty("--x",e.clientX-box.left+"px");
    lens.style.setProperty("--y",e.clientY-box.top+"px");
    lens.style.setProperty("--w",box.width+"px");
    lens.style.setProperty("--h",box.height+"px");
    lens.classList.add("on");
   });
  }
  function leave(){
   cancelAnimationFrame(frame);
   lens.classList.remove("on");
  }
  hero.addEventListener("pointermove",move);
  hero.addEventListener("pointerdown",move);
  hero.addEventListener("pointerleave",leave);
  return ()=>{
   cancelAnimationFrame(frame);
   hero.removeEventListener("pointermove",move);
   hero.removeEventListener("pointerdown",move);
   hero.removeEventListener("pointerleave",leave);
  };
 },[]);
 return <div className="lens" ref={ref} aria-hidden="true">
  <Traces count={count}/>
 </div>
}
