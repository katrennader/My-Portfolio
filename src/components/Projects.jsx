import { projects } from "../data";
import Slider from "./Slider";

function ProjectCard({ p }) {
  return (
    <div className="card" style={{padding:"1.35rem", height:"100%", display:"flex", flexDirection:"column"}}>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:"10px"}}>
        <div style={{display:"flex", alignItems:"center", gap:"10px"}}>
          <span style={{fontSize:"22px"}}>{p.icon}</span>
          <span style={{fontSize:"14px", fontWeight:700, color:"var(--text)", fontFamily:"'Syne',sans-serif"}}>{p.title}</span>
        </div>
        {p.featured && (
          <span style={{
            fontFamily:"'Fira Code',monospace", fontSize:"9px",
            color:"var(--c8)", border:"1px solid var(--c4)",
            padding:"2px 8px", borderRadius:"10px", background:"rgba(14,116,144,.1)",
          }}>featured</span>
        )}
      </div>
      <p style={{fontSize:"12px", lineHeight:1.7, color:"var(--c5)", marginBottom:"12px", flex:1}}>{p.description}</p>
      <div style={{display:"flex", flexWrap:"wrap", gap:"5px", marginBottom:"12px"}}>
        {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
      </div>
      <div style={{display:"flex", gap:"8px"}}>
        <a href={p.github} target="_blank" rel="noreferrer" style={{
          fontFamily:"'Fira Code',monospace", fontSize:"11px",
          color:"var(--c8)", border:"1px solid var(--c4)",
          padding:"5px 12px", borderRadius:"6px", background:"var(--c0)",
          textDecoration:"none", transition:"all .2s", display:"flex", alignItems:"center", gap:"5px",
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor="var(--c6)"; e.currentTarget.style.color="var(--c9)"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor="var(--c4)"; e.currentTarget.style.color="var(--c8)"; }}
        >⌥ GitHub</a>
        {p.live && (
          <a href={p.live} target="_blank" rel="noreferrer" style={{
            fontFamily:"'Fira Code',monospace", fontSize:"11px",
            color:"var(--c8)", border:"1px solid var(--c4)",
            padding:"5px 12px", borderRadius:"6px", background:"var(--c0)",
            textDecoration:"none", transition:"all .2s",
          }}>↗ Live</a>
        )}
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" style={{padding:"5rem 2.5rem", background:"var(--c1)", borderTop:"1px solid var(--c3)"}}>
      <div style={{maxWidth:"1100px", margin:"0 auto"}}>
        <Slider
          title="// projects"
          items={projects}
          renderCard={(p) => <ProjectCard p={p} />}
        />
      </div>
    </section>
  );
}
