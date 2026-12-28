import Photo from "@/components/ui/Photo";

// Desktop is a six-column grid and phones two; the class says how much of it a photo takes.
const PHOTOS=[
 {name:"workshop-demo",shape:"lead",widths:[640,1280,2000],alt:"Students gathered around a small motor as one of them explains how to wire it"},
 {name:"catan",shape:"wide",widths:[640,1280,2000],alt:"Four students mid-game over a Catan board"},
 {name:"banner-duo",shape:"",widths:[640],alt:"Two members holding the Computer Engineering Society banner and giving thumbs up"},
 {name:"motors",shape:"",widths:[640],alt:"Motors, wires and tools across a workbench while someone programs an Arduino"},
 {name:"jeopardy-host",shape:"wide",widths:[640,1280],alt:"A host with a microphone running a Jeopardy round for a room of students"},
 {name:"games-table",shape:"wide half",widths:[640,1126],alt:"A full table of students playing cards"},
 {name:"workshop-room",shape:"wide half",widths:[640,1060],alt:"Two tables of students building circuits at a workshop"},
 {name:"dinner",shape:"wide",widths:[640,1280,2000],alt:"Six members eating together at an outdoor table at night"},
];

export default function PhotoWall(){
 return <section className="wall" aria-label="Photos of our members">
  {PHOTOS.map(({name,shape,widths,alt})=><Photo key={name} name={name} alt={alt} widths={widths} className={shape||undefined}
   sizes={shape==="lead"?"(max-width:820px) 100vw, 50vw":shape==="wide"?"(max-width:820px) 100vw, 34vw":shape==="wide half"?"(max-width:820px) 60vw, 34vw":"(max-width:820px) 50vw, 17vw"}/>)}
 </section>
}
