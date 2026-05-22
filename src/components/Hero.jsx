import { useState, useEffect } from "react";
import { personal } from "../data";

const roles = ["Backend Developer","CS Student","Problem Solver"];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIdx];
    let i = typing ? 0 : role.length;
    const iv = setInterval(() => {
      if (typing) { setDisplayed(role.slice(0,++i)); if(i>=role.length){clearInterval(iv);setTimeout(()=>setTyping(false),2000);} }
      else { setDisplayed(role.slice(0,--i)); if(i<=0){clearInterval(iv);setTyping(true);setRoleIdx(r=>(r+1)%roles.length);} }
    }, typing?75:45);
    return ()=>clearInterval(iv);
  }, [roleIdx,typing]);

  const scrollTo = id => document.getElementById(id)?.scrollIntoView({behavior:"smooth"});

  return (
    <section id="home" className="grid-bg hero-pad" style={{minHeight:"100vh",display:"flex",alignItems:"center",padding:"80px 2.5rem 3rem",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 60% at 35% 50%, rgba(14,116,144,.1) 0%, transparent 70%)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",top:"-10%",right:"5%",width:"500px",height:"500px",borderRadius:"50%",background:"radial-gradient(circle, rgba(34,211,238,.04) 0%, transparent 70%)",pointerEvents:"none"}}/>

      <div className="hero-grid" style={{maxWidth:"1100px",margin:"0 auto",width:"100%",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"4rem"}}>

        {/* LEFT */}
        <div style={{flex:1,position:"relative",zIndex:1,minWidth:0}}>
          <div style={{display:"inline-flex",alignItems:"center",gap:"8px",fontFamily:"'Fira Code',monospace",fontSize:"11px",color:"var(--c8)",border:"1px solid var(--c4)",background:"rgba(14,116,144,.08)",padding:"5px 14px",borderRadius:"20px",marginBottom:"1.25rem"}}>
            <span style={{width:"7px",height:"7px",borderRadius:"50%",background:"var(--c8)",display:"inline-block",animation:"pulse 2s infinite"}}/>
            open to work — Cairo, Egypt
          </div>
          <h1 style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(36px,5.5vw,60px)",fontWeight:800,lineHeight:1.05,letterSpacing:"-.02em",color:"var(--text)",marginBottom:".5rem"}}>
            Hi, I'm <span className="glow" style={{color:"var(--c8)"}}>Katren</span>
          </h1>
          <div style={{fontFamily:"'Syne',sans-serif",fontSize:"clamp(18px,2.5vw,28px)",fontWeight:700,color:"var(--c7)",marginBottom:"1.25rem",minHeight:"38px"}}>
            {displayed}<span style={{color:"var(--c8)",animation:"blink 1s infinite"}}>|</span>
          </div>
          <p style={{fontSize:"14px",lineHeight:1.9,color:"var(--c5)",maxWidth:"480px",marginBottom:"2rem"}}>WELCOME TO MY PORTFOLIO🎥⭐</p>
          <div className="hero-btns" style={{display:"flex",gap:"12px",flexWrap:"wrap",marginBottom:"1.75rem"}}>
            <button onClick={()=>scrollTo("work")} className="btn-primary">⚡ View Work</button>
            <button onClick={()=>scrollTo("contact")} className="btn-ghost">✉ Contact</button>
            <a href={personal.github} target="_blank" rel="noreferrer" className="btn-ghost">⌥ GitHub</a>
            <a href={personal.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">🔗 LinkedIn</a>
          </div>
          <div className="hero-stats" style={{display:"flex",gap:"2.5rem",paddingTop:"1.5rem",borderTop:"1px solid var(--c3)"}}>
            {[["3rd","Year CS & AI"],["6+","Technologies"],["4+","Languages"],["∞","Problem Solving"]].map(([n,l])=>(
              <div key={l}>
                <div style={{fontFamily:"'Syne',sans-serif",fontSize:"22px",fontWeight:700,color:"var(--c8)"}}>{n}</div>
                <div style={{fontSize:"10px",marginTop:"2px",letterSpacing:".07em",textTransform:"uppercase",color:"var(--c4)"}}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* PHOTO */}
        <div style={{flexShrink:0,position:"relative",zIndex:1}}>
          <div className="hero-photo-ring1" style={{position:"absolute",inset:"-10px",borderRadius:"22px",border:"1px solid var(--c3)",animation:"float 5s ease-in-out infinite"}}/>
          <div className="hero-photo-ring2" style={{position:"absolute",inset:"-4px",borderRadius:"18px",border:"1px solid var(--c5)",boxShadow:"0 0 40px rgba(14,116,144,.2)",animation:"float 5s ease-in-out infinite"}}/>
          <img src={personal.photo} alt="Katren Nader"
            onError={e=>{e.target.style.display="none";e.target.nextSibling.style.display="flex";}}
            className="hero-photo"
            style={{width:"240px",height:"280px",borderRadius:"14px",objectFit:"cover",border:"2px solid var(--c5)",display:"block",animation:"float 5s ease-in-out infinite"}}/>
          <div style={{display:"none",width:"240px",height:"280px",borderRadius:"14px",border:"2px solid var(--c5)",background:"var(--c1)",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:"10px",animation:"float 5s ease-in-out infinite"}}>
            <span style={{fontSize:"64px"}}>🧑‍💻</span>
            <span style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c4)"}}>update photo url</span>
            <span style={{fontFamily:"'Fira Code',monospace",fontSize:"9px",color:"var(--c3)"}}>data.js → personal.photo</span>
          </div>
          <div style={{position:"absolute",bottom:"-16px",left:"50%",transform:"translateX(-50%)",fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c8)",border:"1px solid var(--c4)",background:"var(--c0)",padding:"4px 16px",borderRadius:"20px",whiteSpace:"nowrap"}}>@katren.dev</div>
        </div>
      </div>

      <div style={{position:"absolute",right:"2rem",bottom:"3rem",fontFamily:"'Fira Code',monospace",fontSize:"11px",color:"var(--c3)",lineHeight:2.2,userSelect:"none"}}>
        {["const katren = {","  degree: 'CS & AI',","  stack: ['Node','Express'],","  languages: ['JavaScript','Python' , 'cpp' , 'Java' ],","  status: 'available',","};"].map((l,i)=><div key={i}>{l}</div>)}
      </div>
    </section>
  );
}
