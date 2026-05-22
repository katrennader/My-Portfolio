import { experience } from "../data";
import SectionTitle from "./SectionTitle";

export default function Experience() {
  return (
    <section id="experience" className="section-pad" style={{padding:"6rem 2.5rem",background:"var(--c0)",borderTop:"1px solid var(--c3)"}}>
      <div style={{maxWidth:"1100px",margin:"0 auto"}}>
        <SectionTitle sub="where i've been" label="Experience" />
        <div className="two-col" style={{display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:"20px"}}>
          {experience.map((item,i)=>(
            <div key={i} style={{background:"var(--c1)",border:"1px solid var(--c3)",borderRadius:"14px",padding:"1.5rem",position:"relative",overflow:"hidden",transition:"all .3s"}}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--c6)";e.currentTarget.style.boxShadow="0 8px 32px rgba(14,116,144,.12)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--c3)";e.currentTarget.style.boxShadow="none";}}>
              {/* accent bar left */}
              <div style={{position:"absolute",top:0,left:0,width:"3px",height:"100%",background:item.type==="active"?"linear-gradient(180deg,var(--c7),var(--c5))":"linear-gradient(180deg,var(--c5),var(--c4))",borderRadius:"2px 0 0 2px"}}/>
              <div style={{paddingLeft:"10px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"6px",gap:"8px",flexWrap:"wrap"}}>
                  <div style={{fontFamily:"'Syne',sans-serif",fontSize:"17px",fontWeight:700,color:"var(--text)"}}>{item.role}</div>
                  <span style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c6)",border:"1px solid var(--c3)",padding:"2px 9px",borderRadius:"10px",background:"var(--c0)",display:"flex",alignItems:"center",gap:"5px",whiteSpace:"nowrap"}}>
                    {item.type==="active"&&<span style={{width:"5px",height:"5px",borderRadius:"50%",background:"var(--c8)",animation:"pulse 2s infinite",display:"inline-block"}}/>}
                    {item.period}
                  </span>
                </div>
                <div style={{fontSize:"12px",color:"var(--c6)",marginBottom:"14px",fontWeight:500,fontFamily:"'Fira Code',monospace"}}>{item.company}</div>
                <ul style={{listStyle:"none",display:"flex",flexDirection:"column",gap:"8px"}}>
                  {item.bullets.map((b,j)=>(
                    <li key={j} style={{display:"flex",gap:"8px",fontSize:"13px",color:"var(--c5)",lineHeight:1.6}}>
                      <span style={{color:"var(--c7)",flexShrink:0,marginTop:"1px"}}>▸</span>{b}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
