import { Fragment, useState } from "react";
import { CARDS, LATEST, EMAIL, GITHUB, SKILLS } from "../data";
import { A, useStore } from "../store";
import { Counter, Mag, Sec, copyEmail } from "../hooks";

const idx = (id: string) => CARDS.findIndex((c) => c.id === id);

export function Hero() {
  const words = "Rashmina Sherin M".split(" ");
  return (
    <Sec id="home" className="c" style={{ alignItems: "flex-start", paddingTop: "max(14vh,110px)" }}>
      <div style={{ pointerEvents: "none", maxWidth: 1100 }}>
        <p className="eyebrow rv">Navabrind IT Solutions &middot; Jul 2025 to now</p>
        <h1 aria-label="Rashmina Sherin M">
          {words.map((w, wi) => (
            <Fragment key={wi}>
              <span aria-hidden="true" style={{ whiteSpace: "nowrap" }}>
                {w.split("").map((ch, i) => <span key={i} style={{ animationDelay: `${1.6 + wi * 0.2 + i * 0.035}s` }}>{ch}</span>)}
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <p className="lead rv" style={{ margin: "18px auto 0" }}>Junior Odoo developer. I make product data move between systems.</p>
        <div className="btns" style={{ justifyContent: "center", pointerEvents: "auto" }}>
          <Mag as="a" className="pri" href="#showcase">Explore the deck</Mag>
          <Mag onClick={() => A.setPalette(true)}>Command palette</Mag>
          <Mag onClick={copyEmail}>Copy email</Mag>
        </div>
        <div className="cue">Scroll to shuffle the cards <i /></div>
      </div>
    </Sec>
  );
}

const WORDS = ["OdooPIM", "Odoo 19", "Shopify", "Amazon SP-API", "eBay", "Magento", "Python", "OWL", "GraphQL", "Data imports", "AI enrichment", "3D web"];
export function Marquee() {
  const row = WORDS.map((x, i) => <span key={i}>{x}<em>{i % 2 ? "/" : "•"}</em></span>);
  return <div className="marq" aria-hidden="true"><div>{row}{row}</div></div>;
}

export function Latest() {
  return (
    <Sec id="latest" className="c">
      <div className="card wide" style={{ textAlign: "left" }}>
        <p className="eyebrow">02 Latest</p><h2>Fresh off the keyboard.</h2>
        <p className="mute">What I worked on over the last two days. Hover for a shimmer, click to open the full card.</p>
        <div className="lts">{LATEST.map((id) => <LatestCard key={id} i={idx(id)} />)}</div>
      </div>
    </Sec>
  );
}
function LatestCard({ i }: { i: number }) {
  const c = CARDS[i];
  return (
    <button type="button" className="lt" onClick={() => A.openCard(i)}
      onPointerMove={(e) => { const b = e.currentTarget, r = b.getBoundingClientRect(); b.style.setProperty("--ry", ((e.clientX - r.left) / r.width - 0.5) * 10 + "deg"); b.style.setProperty("--rx", -((e.clientY - r.top) / r.height - 0.5) * 10 + "deg"); }}
      onPointerLeave={(e) => { e.currentTarget.style.setProperty("--rx", "0deg"); e.currentTarget.style.setProperty("--ry", "0deg"); }}>
      <span className="dt"><span>{c.date}</span><span>{c.k}</span></span>
      <span className={"bg" + (c.badge === "New" ? " n" : "")}>{c.badge || "Updated"}</span>
      <b>{c.n}</b><span className="tx">{c.s}</span><span className="go">Open card &rarr;</span>
    </button>
  );
}

export function About() {
  return (
    <Sec id="about" className="r">
      <div className="card">
        <p className="eyebrow">03 About</p>
        <div className="chip"><i />Now building OdooPIM connectors</div>
        <h2>Product data, made dependable.</h2>
        <p>I write Python models, OWL components and XML views for Odoo 19, and connect them to Shopify, Amazon, eBay and Magento. I graduated in Computer Science and Engineering from Arasu Engineering College, Kumbakonam (2021 to 2025, CGPA 8.5), after internships in cyber security and cloud computing.</p>
        <div className="stats">
          <div className="stat"><Counter to={4} /><span>Channel connectors</span></div>
          <div className="stat"><Counter to={4900} /><span>Products per import</span></div>
          <div className="stat"><Counter to={39} /><span>Translation files, one module</span></div>
          <div className="stat"><b>17 to 19</b><span>Odoo migration work</span></div>
        </div>
      </div>
    </Sec>
  );
}

export function Experience() {
  const [open, setOpen] = useState(0);
  return (
    <Sec id="experience" className="l">
      <div className="card" style={{ width: "min(700px,100%)" }}>
        <p className="eyebrow">04 Experience</p><h2>Work, training and study.</h2>
        <p className="mute">Open an entry to read the detail. Each one is also a card in the deck.</p>
        <div className="tl">
          {["role", "cloud", "cyber", "edu"].map((id, n) => {
            const c = CARDS[idx(id)], o = open === n;
            return (
              <div key={id} className={"ti" + (o ? " open" : "")}>
                <button type="button" aria-expanded={o} onClick={() => setOpen(o ? -1 : n)}>
                  <span className="d">{c.date}</span><span><b>{c.n}</b><small>{c.s}</small></span><span className="pl">+</span>
                </button>
                <div className="bd"><div><ul>{c.b.map((x) => <li key={x}>{x}</li>)}</ul></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </Sec>
  );
}

export function Skills() {
  const s = useStore();
  const used = new Set(CARDS.flatMap((c) => c.t));
  const n = s.skill ? CARDS.filter((c) => c.t.includes(s.skill!)).length : 0;
  return (
    <Sec id="skills" className="l">
      <div className="card wide">
        <p className="eyebrow">06 Skills</p><h2>The toolkit.</h2>
        <p id="skhint">{s.skill ? `${s.skill} appears on ${n} card${n === 1 ? "" : "s"}. The others are dimmed on the stage.` : "Click a highlighted skill. Cards behind this panel dim, except the ones that use it."}</p>
        <div className="skills">
          {SKILLS.map((g) => (
            <div key={g.g}><h3>{g.g}</h3>
              <div className="tags">{g.t.map((t) => used.has(t)
                ? <button key={t} type="button" className={"tag" + (s.skill === t ? " on" : "")} onClick={() => A.setSkill(s.skill === t ? null : t)}>{t}</button>
                : <span key={t} className="tag">{t}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </Sec>
  );
}

export function Contact() {
  return (
    <Sec id="contact" className="c">
      <div style={{ pointerEvents: "none", maxWidth: 980 }}>
        <p className="eyebrow">07 Contact</p>
        <h2 style={{ fontSize: "clamp(40px,7.5vw,104px)" }}>Put your catalogue in. See where it moves.</h2>
        <p className="lead" style={{ margin: "10px auto 0", pointerEvents: "auto" }}><a href={"mailto:" + EMAIL} style={{ fontWeight: 600 }}>{EMAIL}</a></p>
        <div className="btns" style={{ justifyContent: "center", pointerEvents: "auto" }}>
          <Mag className="pri" onClick={copyEmail}>Copy email</Mag>
          <Mag as="a" href={GITHUB} target="_blank" rel="noopener">GitHub</Mag>
          <Mag as="a" href="#home">Back to top</Mag>
        </div>
        <p className="mute" style={{ fontSize: 14, marginTop: 28 }}>Based in Kumbakonam, Tamil Nadu. BE Computer Science and Engineering, Arasu Engineering College, 2021 to 2025.</p>
      </div>
    </Sec>
  );
}
