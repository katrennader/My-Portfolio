import { useState, useEffect } from "react";
import { personal } from "../data";

const links = ["home","about","skills","experience","work","contact"];

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      const current = links.map(l => document.getElementById(l)).filter(Boolean)
        .findLast(s => s.getBoundingClientRect().top <= 120);
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = id => { document.getElementById(id)?.scrollIntoView({behavior:"smooth"}); setMobileOpen(false); };

  return (
    <>
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,height:"56px",display:"flex",alignItems:"center",justifyContent:"space-between",padding:"0 2rem",background:scrolled?"rgba(3,11,18,.97)":"transparent",backdropFilter:scrolled?"blur(14px)":"none",borderBottom:scrolled?"1px solid var(--c3)":"1px solid transparent",transition:"all .3s"}}>
        <div style={{fontFamily:"'Syne',sans-serif",fontSize:"19px",fontWeight:800,color:"var(--text)"}}>
          <span style={{color:"var(--c8)"}}>{"<"}</span>Katren<span style={{color:"var(--c8)"}}>{"/>"}</span>
        </div>
        <div className="nav-links-desktop" style={{display:"flex",gap:"1.75rem",alignItems:"center"}}>
          {links.map(l => <button key={l} onClick={()=>scrollTo(l)} className={`nav-link${active===l?" active":""}`}>{l}</button>)}
          <a href={personal.Resume} target="_blank" rel="noreferrer" className="btn-primary" style={{fontSize:"11px",padding:"5px 16px"}}>Resume ↗</a>
        </div>
        <button className="nav-mobile-btn" onClick={()=>setMobileOpen(o=>!o)} style={{display:"none",background:"none",border:"1px solid var(--c4)",color:"var(--c8)",padding:"6px 10px",borderRadius:"7px",cursor:"pointer",fontFamily:"'Fira Code',monospace",fontSize:"12px"}}>
          {mobileOpen ? "✕" : "☰"}
        </button>
      </nav>
      {mobileOpen && (
        <div style={{position:"fixed",top:"56px",left:0,right:0,zIndex:99,background:"rgba(3,11,18,.98)",backdropFilter:"blur(14px)",borderBottom:"1px solid var(--c3)",padding:"1rem 2rem",display:"flex",flexDirection:"column",gap:"1rem"}}>
          {links.map(l => <button key={l} onClick={()=>scrollTo(l)} style={{background:"none",border:"none",color:active===l?"var(--c8)":"var(--c5)",fontFamily:"'Fira Code',monospace",fontSize:"13px",textAlign:"left",cursor:"pointer",padding:"4px 0"}}>{l}</button>)}
          <a href={personal.Resume} target="_blank" rel="noreferrer" className="btn-primary" style={{fontSize:"12px",width:"fit-content"}}>Resume ↗</a>
        </div>
      )}
    </>
  );
}
