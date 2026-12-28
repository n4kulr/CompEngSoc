"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import Traces from "./Traces";
import Board,{BOARDS} from "./Board";
import PulseLens from "./PulseLens";
import PullOut from "./PullOut";

export default function Counter({discord,debug}:{discord:string;debug:boolean}){
 const [count,setCount]=useState(3);
 const [pick,setPick]=useState(3);
 // Temporary: ?board=1, 2 or 3 opens that version, so a link can be shared.
 useEffect(()=>{
  const asked=Number(new URLSearchParams(location.search).get("board"));
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the page is static, so the query is only known here
  if(BOARDS[asked]) setPick(asked);
 },[]);
 function choose(n:number){
  setPick(n);
  history.replaceState(history.state,"",`?board=${n}`);
 }
 return <><section className="hero">
  <Traces count={count}/>
  <PulseLens count={count}/>
  <div className="wrap">
   <div>
    <h1><span>UNSW</span> <span>Computer</span> <span>Engineering</span> <span>Society</span></h1>
    <div className="btns">
     <a className="btn" href={discord}>Join our Discord</a>
     <Link className="btn line" href="/events">See events</Link>
    </div>
   </div>
   <PullOut>
    <Board key={pick} version={BOARDS[pick]} count={count} onPulse={()=>setCount(n=>(n+1)%16)}/>
    <output className="sr-only">{count.toString(2).padStart(4,"0")} = {count}</output>
   </PullOut>
  </div>
 </section>
 {debug&&<div className="boardPick" role="group" aria-label="Board version">
  <span>Board</span>
  {Object.keys(BOARDS).map(Number).map(n=><button key={n} aria-pressed={n===pick} onClick={()=>choose(n)}>{n}</button>)}
 </div>}</>
}
