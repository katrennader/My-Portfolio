import { certifications } from "../data";
import Slider from "./Slider";

function CertCard({ c }) {
  return (
    <a href={c.link} target="_blank" rel="noreferrer" style={{textDecoration:"none", display:"block"}}>
      <div className="card" style={{
        padding:"1.35rem", display:"flex", alignItems:"center", gap:"14px",
        cursor:"pointer",
      }}>
        <div style={{
          width:"48px", height:"48px", borderRadius:"12px", flexShrink:0,
          background:"rgba(14,116,144,.15)", border:"1px solid var(--c4)",
          display:"flex", alignItems:"center", justifyContent:"center", fontSize:"22px",
        }}>🏅</div>
        <div style={{flex:1}}>
          <div style={{
            fontSize:"14px", fontWeight:600, color:"var(--c9)",
            fontFamily:"'DM Sans',sans-serif", marginBottom:"4px",
            textDecoration:"underline", textDecorationColor:"var(--c4)",
            textUnderlineOffset:"3px", transition:"text-decoration-color .2s",
          }}>{c.name}</div>
          <div style={{fontFamily:"'Fira Code',monospace", fontSize:"10px", color:"var(--c4)"}}>
            // {c.issuer} · {c.date}
          </div>
        </div>
        {c.verified && (
          <div style={{
            display:"flex", flexDirection:"column", alignItems:"center", gap:"3px", flexShrink:0,
          }}>
            <span style={{
              fontFamily:"'Fira Code',monospace", fontSize:"10px",
              color:"var(--c8)", border:"1px solid var(--c4)",
              padding:"3px 10px", borderRadius:"10px",
              background:"rgba(14,116,144,.1)",
            }}>✓ view</span>
          </div>
        )}
      </div>
    </a>
  );
}

export default function Certifications() {
  return (
    <section style={{padding:"5rem 2.5rem", background:"var(--c1)", borderTop:"1px solid var(--c3)"}}>
      <div style={{maxWidth:"1100px", margin:"0 auto"}}>
        <Slider
          title="// certifications"
          items={certifications}
          renderCard={(c) => <CertCard c={c} />}
        />
      </div>
    </section>
  );
}
