import emailjs from "@emailjs/browser";
import { useState } from "react";
import { personal } from "../data";
import SectionTitle from "./SectionTitle";

export default function Contact() {
  const [form, setForm] = useState({name:"",email:"",subject:"",message:""});
  const [status, setStatus] = useState(null);

const handle = (e) => {
  e.preventDefault();
  setStatus("sending");

 emailjs.send(
  import.meta.env.VITE_EMAILJS_SERVICE_ID,
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
  {
    from_name: form.name,
    from_email: form.email,
    subject: form.subject,
    message: form.message,
  },
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY
)
  .then(() => {
    setStatus("sent");
    setForm({ name:"", email:"", subject:"", message:"" });
    setTimeout(() => setStatus(null), 4000);
  })
  .catch(() => {
    setStatus(null);
    alert("Something went wrong. Try emailing directly.");
  });
};

  return (
    <section id="contact" className="section-pad" style={{padding:"6rem 2.5rem",background:"var(--c0)",borderTop:"1px solid var(--c3)"}}>
      <div style={{maxWidth:"1100px",margin:"0 auto"}}>
        <SectionTitle sub="let's work together" label="Get In Touch" />
        <div className="contact-grid" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"3rem",alignItems:"start"}}>

          <div>
            <h3 style={{fontFamily:"'Syne',sans-serif",fontSize:"24px",fontWeight:700,color:"var(--text)",marginBottom:"1rem",lineHeight:1.3}}>
              Let's build<br/><span style={{color:"var(--c8)"}}>something great</span>
            </h3>
            <p style={{fontSize:"14px",lineHeight:1.85,color:"var(--c5)",marginBottom:"2rem"}}>
              Open to backend roles, freelance projects, and interesting collaborations.
            </p>
            <div style={{display:"flex",flexDirection:"column",gap:"12px"}}>
              {[
                {icon:"✉",label:"Email",val:personal.email,href:`mailto:${personal.email}`},
                {icon:"🔗",label:"LinkedIn",val:"Katren Nader",href:personal.linkedin},
                {icon:"⌥",label:"GitHub",val:"katrennader",href:personal.github},
              ].map(({icon,label,val,href})=>(
                <a key={label} href={href} target="_blank" rel="noreferrer" style={{display:"flex",alignItems:"center",gap:"14px",padding:"14px 16px",border:"1px solid var(--c3)",borderRadius:"12px",background:"var(--c1)",textDecoration:"none",transition:"all .25s"}}
                  onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--c6)";e.currentTarget.style.background="var(--c2)";}}
                  onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--c3)";e.currentTarget.style.background="var(--c1)";}}>
                  <div style={{width:"42px",height:"42px",borderRadius:"11px",background:"rgba(14,116,144,.15)",border:"1px solid var(--c4)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:"18px",flexShrink:0}}>{icon}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontSize:"10px",color:"var(--c4)",fontFamily:"'Fira Code',monospace",marginBottom:"3px"}}>{label}</div>
                    <div style={{fontSize:"13px",color:"var(--c9)",fontWeight:500,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{val}</div>
                  </div>
                  <span style={{color:"var(--c5)",fontSize:"16px",flexShrink:0}}>↗</span>
                </a>
              ))}
            </div>
          </div>

          <form onSubmit={handle} style={{background:"var(--c1)",border:"1px solid var(--c3)",borderRadius:"16px",padding:"2rem",display:"flex",flexDirection:"column",gap:"18px"}}>
            <div style={{fontFamily:"'Fira Code',monospace",fontSize:"11px",color:"var(--c7)",paddingBottom:"14px",borderBottom:"1px solid var(--c3)"}}>
              $ send_message --to katrennader16@gmail.com
            </div>
            <div className="two-col" style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
              {[{n:"name",l:"name *",p:"Your name",t:"text"},{n:"email",l:"email *",p:"your@email.com",t:"email"}].map(({n,l,p,t})=>(
                <div key={n}>
                  <label style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c6)",display:"block",marginBottom:"7px"}}>{l}</label>
                  <input className="input-field" type={t} placeholder={p} required value={form[n]} onChange={e=>setForm({...form,[n]:e.target.value})}/>
                </div>
              ))}
            </div>
            <div>
              <label style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c6)",display:"block",marginBottom:"7px"}}>subject</label>
              <input className="input-field" type="text" placeholder="What's this about?" value={form.subject} onChange={e=>setForm({...form,subject:e.target.value})}/>
            </div>
            <div>
              <label style={{fontFamily:"'Fira Code',monospace",fontSize:"10px",color:"var(--c6)",display:"block",marginBottom:"7px"}}>message *</label>
              <textarea className="input-field" placeholder="Tell me about your project or opportunity..." required rows={5} style={{resize:"vertical"}} value={form.message} onChange={e=>setForm({...form,message:e.target.value})}/>
            </div>
            <button type="submit" disabled={status==="sending"} style={{fontSize:"14px",padding:"13px 20px",borderRadius:"10px",fontWeight:600,background:status==="sent"?"#0f766e":"var(--c5)",border:`1px solid ${status==="sent"?"#2dd4bf":"var(--c7)"}`,color:"#ecfeff",cursor:status==="sending"?"not-allowed":"pointer",fontFamily:"'DM Sans',sans-serif",transition:"all .3s",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px"}}
              onMouseEnter={e=>{if(status!=="sending")e.currentTarget.style.background="var(--c6)";}}
              onMouseLeave={e=>{if(status!=="sending"&&status!=="sent")e.currentTarget.style.background="var(--c5)";}}>
              {status==="sending"?"⏳ Sending...":status==="sent"?"✓ Message Sent!":"Send Message →"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
