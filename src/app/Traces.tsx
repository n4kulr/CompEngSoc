const range=(n:number)=>Array.from({length:n},(_,i)=>i);

// A 16-cycle window of a synchronous binary counter. Each clock pulse moves the
// waveform on by one cycle, so it only animates when someone presses the button.
export default function Traces({count}:{count:number}){
 return <svg className="traces" viewBox="0 0 1280 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
 {/* Offset 0 and -1280 look identical, so the 15 to 0 rollover jumps unseen. */}
 <g className={count===0?"stream wrapAround":"stream"} style={{transform:`translateX(${-80*count}px)`}}>
 {[0,1280].map(offset=><g transform={"translate("+offset+")"} key={offset}>
 {range(16).map(i=><path key={i} d={`M${80*i} 0V640`} stroke="#cfabee" opacity=".3" strokeDasharray="2 6"/>)}
 {[1,2,4,8,16,1,2,4,8].map((period,i)=>{
 const y=i*68+62;
 const w=period*40;
 return <path key={i} d={"M0 "+y+("v-34h"+w+"v34h"+w).repeat(16/period)} fill="none" stroke={i%2?"#a17cdd":"#ddaaff"} strokeWidth="1.6" vectorEffect="non-scaling-stroke"/>
 })}
 </g>)}</g>
 </svg>
}
