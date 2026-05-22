import { personal } from "../data";
export default function Footer() {
  return (
    <footer style={{borderTop:"1px solid var(--c3)",padding:"2rem 2.5rem",background:"var(--c0)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"12px"}}>
      <div>
        <div style={{fontFamily:"'Syne',sans-serif",fontSize:"17px",fontWeight:800,color:"var(--text)",marginBottom:"4px"}}>
          <span style={{color:"var(--c8)"}}>{"<"}</span>Katren<span style={{color:"var(--c8)"}}>{"/>"}</span>
        </div>
        {/* <div style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c3)"}}>built with React + Vite · 2025</div> */}
      </div>
      <div style={{display:"flex",gap:"1.5rem"}}>
        {[{l:"github",h:personal.github},{l:"linkedin",h:personal.linkedin},{l:"email",h:`mailto:${personal.email}`}].map(({l,h})=>(
          <a key={l} href={h} target="_blank" rel="noreferrer"
            style={{fontFamily:"'Fira Code',monospace",fontSize:"11px",color:"var(--c4)",textDecoration:"none",transition:"color .2s"}}
            onMouseEnter={e=>e.target.style.color="var(--c8)"}
            onMouseLeave={e=>e.target.style.color="var(--c4)"}>{l}</a>
        ))}
      </div>
    </footer>
  );
}
