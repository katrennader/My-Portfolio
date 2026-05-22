import { useState, useRef } from "react";

export default function Slider({ title, items, renderCard }) {
  const [idx, setIdx] = useState(0);
  const visible = 2;
  const max = Math.max(0, items.length - visible);

  const prev = () => setIdx(i => Math.max(0, i - 1));
  const next = () => setIdx(i => Math.min(max, i + 1));

  return (
    <div>
      <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"1.25rem"}}>
        <div className="sec-title" style={{marginBottom:0}}>{title}</div>
        <div style={{display:"flex", gap:"8px"}}>
          <button onClick={prev} disabled={idx===0} style={{
            width:"34px", height:"34px", borderRadius:"8px",
            border:"1px solid var(--c3)", background: idx===0 ? "transparent" : "var(--c1)",
            color: idx===0 ? "var(--c3)" : "var(--c8)",
            cursor: idx===0 ? "not-allowed" : "pointer",
            fontSize:"14px", transition:"all .2s", display:"flex", alignItems:"center", justifyContent:"center",
          }}
          onMouseEnter={e => { if(idx>0) e.currentTarget.style.borderColor="var(--c6)"; }}
          onMouseLeave={e => e.currentTarget.style.borderColor="var(--c3)"}
          >←</button>
          <button onClick={next} disabled={idx>=max} style={{
            width:"34px", height:"34px", borderRadius:"8px",
            border:"1px solid var(--c3)", background: idx>=max ? "transparent" : "var(--c1)",
            color: idx>=max ? "var(--c3)" : "var(--c8)",
            cursor: idx>=max ? "not-allowed" : "pointer",
            fontSize:"14px", transition:"all .2s", display:"flex", alignItems:"center", justifyContent:"center",
          }}
          onMouseEnter={e => { if(idx<max) e.currentTarget.style.borderColor="var(--c6)"; }}
          onMouseLeave={e => e.currentTarget.style.borderColor="var(--c3)"}
          >→</button>
        </div>
      </div>

      <div style={{overflow:"hidden"}}>
        <div style={{
          display:"flex", gap:"16px",
          transform:`translateX(calc(-${idx} * (50% + 8px)))`,
          transition:"transform .4s cubic-bezier(.25,.46,.45,.94)",
        }}>
          {items.map((item, i) => (
            <div key={i} style={{minWidth:"calc(50% - 8px)", flexShrink:0}}>
              {renderCard(item, i)}
            </div>
          ))}
        </div>
      </div>

      {/* dots */}
      <div style={{display:"flex", justifyContent:"center", gap:"6px", marginTop:"1.25rem"}}>
        {Array.from({length: max+1}).map((_,i) => (
          <button key={i} onClick={() => setIdx(i)} style={{
            width: i===idx ? "20px" : "6px",
            height:"6px", borderRadius:"3px",
            background: i===idx ? "var(--c7)" : "var(--c3)",
            border:"none", cursor:"pointer",
            transition:"all .3s",
          }}/>
        ))}
      </div>
    </div>
  );
}
