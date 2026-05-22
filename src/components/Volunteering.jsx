import { volunteering } from "../data";
import Slider from "./Slider";

function VolCard({ v }) {
  return (
    <div className="card" style={{padding:"1.35rem", height:"100%"}}>
      <div style={{display:"flex", alignItems:"center", gap:"10px", marginBottom:"10px"}}>
        <span style={{
          width:"40px", height:"40px", borderRadius:"10px",
          background:"rgba(14,116,144,.15)", border:"1px solid var(--c4)",
          display:"flex", alignItems:"center", justifyContent:"center",
          fontSize:"20px", flexShrink:0,
        }}>{v.icon}</span>
        <div>
          <div style={{fontSize:"14px", fontWeight:700, color:"var(--text)", fontFamily:"'Syne',sans-serif"}}>{v.role}</div>
          <div style={{fontFamily:"'Fira Code',monospace", fontSize:"10px", color:"var(--c7)", marginTop:"2px"}}>// {v.org}</div>
        </div>
        <span style={{
          marginLeft:"auto", fontFamily:"'Fira Code',monospace", fontSize:"10px",
          color:"var(--c6)", border:"1px solid var(--c3)",
          padding:"2px 9px", borderRadius:"10px", background:"var(--c0)", flexShrink:0,
        }}>{v.period}</span>
      </div>
      <p style={{fontSize:"13px", lineHeight:1.75, color:"var(--c5)"}}>{v.description}</p>
    </div>
  );
}

export default function Volunteering() {
  return (
    <section style={{padding:"5rem 2.5rem", background:"var(--c0)", borderTop:"1px solid var(--c3)"}}>
      <div style={{maxWidth:"1100px", margin:"0 auto"}}>
        <Slider
          title="// volunteering"
          items={volunteering}
          renderCard={(v) => <VolCard v={v} />}
        />
      </div>
    </section>
  );
}
