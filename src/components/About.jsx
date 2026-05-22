import { personal } from "../data";
import SectionTitle from "./SectionTitle";

export default function About() {
  return (
    <section id="about" className="section-pad" style={{ padding: "6rem 2.5rem", background: "var(--c0)", borderTop: "1px solid var(--c3)" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <SectionTitle sub="who i am" label="About Me" />
        <div className="about-grid" style={{ display: "grid", gridTemplateColumns: "240px 1fr", gap: "2.5rem", alignItems: "start" }}>

          {/* PHOTO — same size as hero */}
          <div className="about-photo-wrap" style={{ position: "relative", justifySelf: "center" }}>
            <div style={{ position: "absolute", inset: "-10px", borderRadius: "22px", border: "1px solid var(--c3)" }} />
            <div style={{ position: "absolute", inset: "-4px", borderRadius: "18px", border: "1px solid var(--c5)", boxShadow: "0 0 40px rgba(14,116,144,.2)" }} />
            <img src={personal.avatar} alt="Katren Nader" className="about-photo"
              onError={e => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }}
              style={{ borderRadius: "14px", objectFit: "cover", border: "2px solid var(--c5)", display: "block" }} />
            <div className="about-photo-fallback" style={{ display: "none", borderRadius: "14px", border: "2px solid var(--c5)", background: "var(--c1)", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: "10px" }}>
              <span style={{ fontSize: "64px" }}>🧑‍💻</span>
              <span style={{ fontFamily: "'Fira Code',monospace", fontSize: "10px", color: "var(--c4)" }}>your photo</span>
            </div>
            <div style={{ position: "absolute", bottom: "-16px", left: "50%", transform: "translateX(-50%)", fontFamily: "'Fira Code',monospace", fontSize: "10px", color: "var(--c8)", border: "1px solid var(--c4)", background: "var(--c0)", padding: "4px 16px", borderRadius: "20px", whiteSpace: "nowrap" }}>@katren.dev</div>
          </div>

          {/* CONTENT */}
          <div style={{ paddingTop: "1rem" }}>
            <p style={{ fontSize: "14px", lineHeight: 1.9, color: "var(--c5)", marginBottom: "2rem" }}>{personal.summary}</p>
            <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {[
                ["📍", "Location", personal.location],
                // ["🎓", "University", "Cairo University — FCAI"],
                ["📚", "Degree", "CS & AI · 3rd Year (2023–2027)"],
                // ["✉", "Email", personal.email],
              ["🏆", "Competitive Programming",<a href={personal.codeforces} target="_blank" rel="noopener noreferrer">Codeforces</a>
]
                // ["🎬", "Volunteering", "VOLTRA Content Creator"],
              ].map(([icon, label, val]) => (
                <div key={label} style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 14px", border: "1px solid var(--c3)", borderRadius: "10px", background: "var(--c1)", transition: "all .25s", cursor: "default" }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = "var(--c5)"; e.currentTarget.style.background = "var(--c2)"; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = "var(--c3)"; e.currentTarget.style.background = "var(--c1)"; }}>
                  <span style={{ fontSize: "18px" }}>{icon}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: "10px", fontFamily: "'Fira Code',monospace", color: "var(--c4)", marginBottom: "2px" }}>{label}</div>
                    <div style={{ fontSize: "12px", color: "var(--c9)", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
