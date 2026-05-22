export default function SectionTitle({ sub, label }) {
  return (
<div style={{marginBottom:"2.5rem", textAlign:"center"}}>      <div className="sec-sub">{sub}</div>
      <h2 className="sec-title">{label}</h2>
    </div>
  );
}
