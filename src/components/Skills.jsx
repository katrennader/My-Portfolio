import { skills } from "../data";
import SectionTitle from "./SectionTitle";

const cats = [
  {label:"Backend",key:"backend",icon:"⚙️",color:"rgba(14,116,144,.15)",border:"var(--c5)"},
  {label:"Databases",key:"databases",icon:"🗄️",color:"rgba(8,145,178,.12)",border:"var(--c6)"},
  {label:"Languages",key:"languages",icon:"💻",color:"rgba(34,211,238,.08)",border:"var(--c7)"},
  {label:"Tools",key:"tools",icon:"🔧",color:"rgba(103,232,249,.06)",border:"var(--c8)"},
  {label:"Frontend_Basics",key:"Frontend_Basics",icon:"🎨",color:"rgba(14,116,144,.04)",border:"var(--c9)"},
];

export default function Skills() {
  return (
    <section id="skills" className="section-pad" style={{padding:"6rem 2.5rem",background:"var(--c1)",borderTop:"1px solid var(--c3)"}}>
      <div style={{maxWidth:"1100px",margin:"0 auto"}}>
        <SectionTitle sub="what i work with" label="Skills" />

        <div className="skills-grid" style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"20px"}}>
          {cats.map(({label,key,icon,color,border})=>(
            <div key={key} style={{background:"var(--c0)",border:`1px solid var(--c3)`,borderRadius:"14px",padding:"1.5rem",position:"relative",overflow:"hidden",transition:"all .3s"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor=border;e.currentTarget.style.boxShadow=`0 8px 32px rgba(14,116,144,.12)`;}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--c3)";e.currentTarget.style.boxShadow="none";}}>
              {/* subtle bg accent */}
              <div style={{position:"absolute",top:0,right:0,width:"80px",height:"80px",borderRadius:"0 14px 0 80px",background:color,pointerEvents:"none"}}/>
              <div style={{display:"flex",alignItems:"center",gap:"10px",marginBottom:"1.25rem"}}>
                <div style={{width:"40px",height:"40px",borderRadius:"10px",background:color,border:`1px solid ${border}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"20px",flexShrink:0}}>{icon}</div>
                <div>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:"16px",fontWeight:700,color:"var(--text)"}}>{label}</div>
                  <div style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c5)",marginTop:"1px"}}>{skills[key].length} skills</div>
                </div>
              </div>
              <div style={{display:"flex",flexWrap:"wrap",gap:"8px"}}>
                {skills[key].map(s=>(
                  <span key={s} style={{fontFamily:"'Fira Code',monospace",fontSize:"11px",padding:"5px 12px",borderRadius:"20px",border:`1px solid ${border}`,background:color,color:"var(--c9)",transition:"all .2s",cursor:"default",position:"relative",overflow:"hidden"}}
                    onMouseEnter={e=>{e.currentTarget.style.color="var(--text)";e.currentTarget.style.background=`rgba(34,211,238,.15)`;}}
                    onMouseLeave={e=>{e.currentTarget.style.color="var(--c9)";e.currentTarget.style.background=color;}}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
