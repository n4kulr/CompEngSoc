import Link from "next/link";
import Counter from "./Counter";
import EventTiles from "@/components/modules/EventTiles";
import Photo from "@/components/ui/Photo";
import PostCard from "@/components/modules/PostCard";
import {isUpcoming} from "@/lib/dates";
import {getHomeEvents,getPosts,getSiteSettings,getSponsors} from "@/lib/content";

export default async function HomePage({debug=false}:{debug?:boolean}){
 const [settings,events,posts,sponsors]=await Promise.all([getSiteSettings(),getHomeEvents(),getPosts(),getSponsors()]);
 const social=(p:string)=>settings?.socials?.find(s=>s.platform===p)?.url;
 const discord=social("discord") || "https://discord.gg/DHFDcaNgSH";
 const instagram=social("instagram") || "https://www.instagram.com/unswcompengsoc/";
 return <main>
  <Counter discord={discord} debug={debug}/>

  <section className="band life"><div className="wrap">
   <div>
    <Photo name="workshop-demo" widths={[640,1280,2000]} sizes="(max-width:600px) 90vw, 700px" alt="Students gathered around a small motor as one of them explains how to wire it"/>
    <h2>Workshops</h2>
   </div>
   <div>
    <Photo name="catan" widths={[640,1280,2000]} sizes="(max-width:600px) 90vw, 640px" alt="Four students mid-game over a Catan board"/>
    <h2>Socials</h2>
   </div>
  </div></section>

  {events.length>0 && <section className="band paper"><div className="wrap">
   <div className="headRow"><h2>{events.some(e=>isUpcoming(e.startDateTime))?"Events":"Recent events"}</h2><Link className="more" href="/events">All events</Link></div>
   <EventTiles events={events}/>
  </div></section>}

  {posts.length>0 && <section className="band"><div className="wrap">
   <div className="headRow"><h2>Blog</h2><Link className="more" href="/blog">All posts</Link></div>
   <div className="posts">{posts.slice(0,3).map((p,i)=><PostCard key={p._id} post={p} lead={i===0}/>)}</div>
  </div></section>}

  <section id="merch" className="band purple merch"><div className="wrap">
   <div>
    <h2>Merch</h2>
    <p>Coming soon</p>
   </div>
   <Photo name="merch" widths={[640,1074]} sizes="(max-width:820px) 90vw, 520px" alt="Our zip-up hoodie, front and back, drawn inside a retro paint program"/>
  </div></section>

  {sponsors.length>0 && <section className="band paper"><div className="wrap">
   <div className="headRow"><h2>Sponsors</h2><Link className="more" href="/sponsors">Meet them</Link></div>
   <div className="names">{sponsors.map(s=><a key={s._id} href={s.website} target="_blank" rel="noopener noreferrer">{s.name}</a>)}</div>
  </div></section>}

  <section id="contact" className="band purple cta">
   <Photo name="jeopardy-group" className="crowd" widths={[640,1280,2000]} sizes="100vw" alt="Members lined up after Jeopardy night, holding prizes and the society's sign"/>
   <div className="wrap">
   <h2>Join us</h2>
   <div className="btns">
    <a className="btn" href={discord}>Discord</a>
    <a className="btn line" href={instagram}>Instagram</a>
    {settings?.contactEmail && <a className="btn line" href={"mailto:"+settings.contactEmail}>Email</a>}
    {settings?.newsletterUrl && <a className="btn line" href={settings.newsletterUrl}>Newsletter</a>}
   </div>
  </div></section>
 </main>
}
