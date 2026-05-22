import { useState } from "react";
import { projects, volunteering, certifications } from "../data";
import SectionTitle from "./SectionTitle";

const TABS = [
  {key:"projects",label:"Projects",icon:"⚡"},
  {key:"volunteering",label:"Volunteering",icon:"🎬"},
  {key:"certs",label:"Certificates",icon:"🏅"},
];

function ProjectCard({p}) {
  return (
    <div style={{background:"var(--c0)",border:"1px solid var(--c3)",borderRadius:"14px",padding:"1.4rem",display:"flex",flexDirection:"column",height:"100%",transition:"all .3s"}}
      onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--c6)";e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 8px 32px rgba(14,116,144,.15)";}}
      onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--c3)";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"10px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <span style={{fontSize:"22px"}}>{p.icon}</span>
          <span style={{fontFamily:"'Syne',sans-serif",fontSize:"15px",fontWeight:700,color:"var(--text)"}}>{p.title}</span>
        </div>
        {p.featured&&<span style={{fontFamily:"'Fira Code',monospace",fontSize:"9px",color:"var(--c8)",border:"1px solid var(--c4)",padding:"2px 8px",borderRadius:"10px",background:"rgba(14,116,144,.1)",flexShrink:0}}>featured</span>}
      </div>
      <p style={{fontSize:"13px",lineHeight:1.75,color:"var(--c5)",marginBottom:"14px",flex:1}}>{p.description}</p>
      <div style={{display:"flex",flexWrap:"wrap",gap:"6px",marginBottom:"14px"}}>
        {p.tags.map(t=><span key={t} className="tag">{t}</span>)}
      </div>
      <a href={p.github} target="_blank" rel="noreferrer" style={{fontFamily:"'Fira Code',monospace",fontSize:"11px",color:"var(--c8)",border:"1px solid var(--c4)",padding:"6px 14px",borderRadius:"7px",background:"var(--c1)",textDecoration:"none",transition:"all .2s",display:"inline-flex",alignItems:"center",gap:"5px",width:"fit-content"}}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--c6)";e.currentTarget.style.color="var(--c9)";}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--c4)";e.currentTarget.style.color="var(--c8)";}}>
        ⌥ GitHub
      </a>
    </div>
  );
}

function VolCard({v}) {
  return (
    <div style={{background:"var(--c0)",border:"1px solid var(--c3)",borderRadius:"14px",padding:"1.4rem",height:"100%",transition:"all .3s"}}
      onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--c6)";e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 8px 32px rgba(14,116,144,.15)";}}
      onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--c3)";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
      <div style={{display:"flex",alignItems:"center",gap:"12px",marginBottom:"14px"}}>
        <div style={{width:"46px",height:"46px",borderRadius:"12px",background:"rgba(14,116,144,.15)",border:"1px solid var(--c4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"22px",flexShrink:0}}>{v.icon}</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontFamily:"'Syne',sans-serif",fontSize:"15px",fontWeight:700,color:"var(--text)"}}>{v.role}</div>
          <div style={{fontSize:"12px",color:"var(--c6)",marginTop:"2px",fontWeight:500}}>{v.org}</div>
        </div>
        <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:"4px",flexShrink:0}}>
  <span style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c6)",border:"1px solid var(--c3)",padding:"2px 9px",borderRadius:"10px",background:"var(--c1)",whiteSpace:"nowrap"}}>{v.period}</span>
  {v.location && <span style={{fontFamily:"'Fira Code',monospace",fontSize:"9px",color:"var(--c4)"}}>{v.location}</span>}
</div>
      </div>
      <p style={{fontSize:"13px",lineHeight:1.8,color:"var(--c5)"}}>{v.description}</p>
    </div>
  );
}

function CertCard({c}) {
  return (
    <a href={c.link} target="_blank" rel="noreferrer" style={{textDecoration:"none",display:"block",height:"100%"}}>
      <div style={{background:"var(--c0)",border:"1px solid var(--c3)",borderRadius:"14px",padding:"1.4rem",display:"flex",alignItems:"center",gap:"14px",height:"100%",transition:"all .3s"}}
        onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--c6)";e.currentTarget.style.transform="translateY(-3px)";e.currentTarget.style.boxShadow="0 8px 32px rgba(14,116,144,.15)";}}
        onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--c3)";e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="none";}}>
        <div style={{width:"48px",height:"48px",borderRadius:"12px",background:"rgba(14,116,144,.15)",border:"1px solid var(--c4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"22px",flexShrink:0}}>🏅</div>
        <div style={{flex:1,minWidth:0}}>
          <div style={{fontSize:"14px",fontWeight:600,color:"var(--c9)",fontFamily:"'DM Sans',sans-serif",marginBottom:"5px",textDecoration:"underline",textDecorationColor:"var(--c4)",textUnderlineOffset:"3px"}}>{c.name}</div>
          <div style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c4)"}}>{c.issuer} · {c.date}</div>
        </div>
        {c.verified&&<span style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c8)",border:"1px solid var(--c4)",padding:"3px 10px",borderRadius:"10px",background:"rgba(14,116,144,.1)",flexShrink:0}}>✓ view</span>}
      </div>
    </a>
  );
}

export default function Work() {
  const [activeTab, setActiveTab] = useState("projects");

  const content = {
    projects:{items:projects,render:p=><ProjectCard p={p}/>},
    volunteering:{items:volunteering,render:v=><VolCard v={v}/>},
    certs:{items:certifications,render:c=><CertCard c={c}/>},
  };

  return (
    <section id="work" className="section-pad" style={{padding:"6rem 2.5rem",background:"var(--c1)",borderTop:"1px solid var(--c3)"}}>
      <div style={{maxWidth:"1100px",margin:"0 auto"}}>
        <SectionTitle sub="what i've built & done" label="My Work" />

        {/* TABS */}
<div style={{display:"flex",gap:"0",marginBottom:"2.5rem",background:"var(--c0)",borderRadius:"12px",border:"1px solid var(--c3)",padding:"4px",width:"100%"}}>     
      {TABS.map(({key,label,icon})=>(
  <button key={key} onClick={()=>setActiveTab(key)} style={{
    display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",
    padding:"9px 12px",flex:1,whiteSpace:"nowrap",minWidth:0,
    borderRadius:"9px",border:"none",cursor:"pointer",
    background:activeTab===key?"var(--c2)":"transparent",
    color:activeTab===key?"var(--c8)":"var(--c4)",
    fontFamily:"'DM Sans',sans-serif",fontSize:"13px",fontWeight:600,
    transition:"all .25s",
    boxShadow:activeTab===key?"0 2px 12px rgba(14,116,144,.2)":"none",
    borderBottom:activeTab===key?"2px solid var(--c6)":"2px solid transparent",
  }}
            onMouseEnter={e=>{if(activeTab!==key)e.currentTarget.style.color="var(--c7)";}}
            onMouseLeave={e=>{if(activeTab!==key)e.currentTarget.style.color="var(--c4)";}}>
              <span style={{fontSize:"16px"}}>{icon}</span>
              {label}
              <span style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",background:"rgba(14,116,144,.15)",color:"var(--c6)",padding:"1px 7px",borderRadius:"10px"}}>
                {content[key].items.length}
              </span>
            </button>
          ))}
        </div>

        {/* GRID — all cards in same area, no slider */}
        <div className="work-cards" style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"20px"}}>
          {content[activeTab].items.map((item,i)=>(
            <div key={`${activeTab}-${i}`} style={{animation:"fadeUp .35s ease both",animationDelay:`${i*0.07}s`}}>
              {content[activeTab].render(item,i)}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
