"use client";
import {useEffect,useRef,useState,useSyncExternalStore} from "react";

// On phones the board waits tucked against the right edge, with a strip showing.
// Tap or drag it out; drag it back, tap outside or press Escape to put it away.
// Keep in step with the same query in site.css.
const PHONE="(max-width:600px)";
const PEEK=40; // px of board left showing while tucked
function watchPhone(changed:()=>void){
 const query=matchMedia(PHONE);
 query.addEventListener("change",changed);
 return ()=>query.removeEventListener("change",changed);
}

export default function PullOut({children}:{children:React.ReactNode}){
 const phone=useSyncExternalStore(watchPhone,()=>matchMedia(PHONE).matches,()=>false);
 const [pulled,setOpen]=useState(false);
 const open=phone&&pulled;
 const [dragX,setDragX]=useState<number|null>(null); // px from open while a finger holds it
 const ref=useRef<HTMLDivElement>(null);
 const drag=useRef({id:-1,startX:0,origin:0,closed:0,x:0,moved:false,lastX:0,lastT:0,speed:0});

 useEffect(()=>{
  if(!open) return;
  const away=(e:PointerEvent)=>{if(!ref.current?.contains(e.target as Node)) setOpen(false)};
  const key=(e:KeyboardEvent)=>{if(e.key==="Escape") setOpen(false)};
  document.addEventListener("pointerdown",away);
  document.addEventListener("keydown",key);
  return ()=>{
   document.removeEventListener("pointerdown",away);
   document.removeEventListener("keydown",key);
  };
 },[open]);

 const closedX=()=>{
  const el=ref.current!;
  return el.offsetWidth+parseFloat(getComputedStyle(el).right)-PEEK;
 };
 function down(e:React.PointerEvent<HTMLDivElement>){
  if(!phone||e.pointerType==="mouse"&&e.button!==0) return;
  const closed=closedX(), origin=open?0:closed;
  drag.current={id:e.pointerId,startX:e.clientX,origin,closed,x:origin,moved:false,lastX:e.clientX,lastT:performance.now(),speed:0};
 }
 function move(e:React.PointerEvent<HTMLDivElement>){
  const d=drag.current;
  if(e.pointerId!==d.id) return;
  const dx=e.clientX-d.startX;
  if(!d.moved){
   if(Math.abs(dx)<8) return;
   // Hold on only once it is a drag, so a tap still lands on the board.
   d.moved=true;
   try{e.currentTarget.setPointerCapture(e.pointerId)}catch{/* the pointer is already gone */}
  }
  const now=performance.now();
  d.speed=(e.clientX-d.lastX)/Math.max(1,now-d.lastT)*1000;
  d.lastX=e.clientX; d.lastT=now;
  d.x=Math.max(0,Math.min(d.closed,d.origin+dx));
  setDragX(d.x);
 }
 function up(e:React.PointerEvent){
  const d=drag.current;
  if(e.pointerId!==d.id) return;
  d.id=-1;
  setDragX(null);
  if(d.moved) setOpen(d.speed<-500?true:d.speed>500?false:d.x<d.closed*.55);
 }
 // A tap or Enter on the tucked strip pulls it out. That, and a drag, are not
 // presses of the board's clock; once it is out, taps reach the board.
 function click(e:React.MouseEvent){
  if(!phone) return;
  const dragged=drag.current.moved;
  drag.current.moved=false;
  if(open&&!dragged) return;
  e.stopPropagation();
  e.preventDefault();
  if(!dragged) setOpen(true);
 }

 return <div ref={ref} className={"pullOut"+(open?" open":"")+(dragX!=null?" held":"")}
  style={dragX==null?undefined:{transform:`translateX(${dragX}px)`}}
  onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up} onClickCapture={click}>
  {!open&&<button className="pullTab" aria-label="Pull out the counter board"/>}
  <div inert={phone&&!open}>{children}</div>
 </div>
}
