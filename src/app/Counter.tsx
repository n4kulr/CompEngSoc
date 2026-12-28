"use client";
import {useState} from "react";
import Link from "next/link";
import Traces from "./Traces";
import Board from "./Board";
import PulseLens from "./PulseLens";

export default function Counter({discord}:{discord:string}){
 const [count,setCount]=useState(3);
 return <section className="hero">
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
   <div>
    <button className="pcb" aria-label="Pulse the counter clock" onClick={()=>setCount(n=>(n+1)%16)}><Board count={count}/></button>
    <output className="sr-only">{count.toString(2).padStart(4,"0")} = {count}</output>
   </div>
  </div>
 </section>
}
