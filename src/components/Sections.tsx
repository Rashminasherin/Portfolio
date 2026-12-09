import { Fragment, useEffect, useRef, useState } from "react";
import { CARDS, LATEST, EMAIL, GITHUB, PRESETS, SKILLS } from "../data";
import { A, useStore } from "../store";
import { Counter, Mag, Sec, copyEmail, reduceMotion } from "../hooks";

const idx = (id: string) => CARDS.findIndex((c) => c.id === id);

const ROT = ["Shopify", "Amazon", "eBay", "Magento", "OdooPIM"];
export function Hero() {
  const s = useStore();
  const [wi, setWi] = useState(0);
  const hin = useRef<HTMLDivElement>(null);
  useEffect(() => { const t = setInterval(() => setWi((w) => (w + 1) % ROT.length), 2200); return () => clearInterval(t); }, []);
  useEffect(() => { // cursor glow, letters that lean toward the pointer, and a soft parallax fade on scroll
    if (reduceMotion) return;
    const home = document.getElementById("home")!, el = hin.current!, letters = [...el.querySelectorAll<HTMLElement>("#h1 span span")];
    let px = -999, py = -999, need = false, raf = 0;
    const mv = (e: PointerEvent) => { px = e.clientX; py = e.clientY; need = true; };
    if (matchMedia("(pointer:fine)").matches) addEventListener("pointermove", mv, { passive: true });
    const tick = () => {
      const y = scrollY, h = innerHeight;
      if (y < h) {
        el.style.transform = `translateY(${(y * 0.25).toFixed(1)}px)`; el.style.opacity = (1 - Math.min(1, y / (h * 0.8)) * 0.85).toFixed(3);
        if (need) {
          need = false; const r = home.getBoundingClientRect(), hr = el.getBoundingClientRect();
          home.style.setProperty("--mx", px - r.left + "px"); home.style.setProperty("--my", py - r.top + "px"); home.classList.add("lit");
          letters.forEach((l) => {
            const dx = px - (hr.left + l.offsetLeft + l.offsetWidth / 2), dy = py - (hr.top + l.offsetTop + l.offsetHeight / 2), f = Math.max(0, 1 - Math.hypot(dx, dy) / 230);
            l.style.translate = f ? `${(-dx * 0.07 * f).toFixed(1)}px ${(-f * 24).toFixed(1)}px` : ""; l.style.scale = f ? (1 + f * 0.1).toFixed(3) : ""; l.style.color = f > 0.6 ? "var(--accent)" : "";
          });
        }
      }
      raf = requestAnimationFrame(tick);
    };
    tick(); return () => { removeEventListener("pointermove", mv); cancelAnimationFrame(raf); };
  }, []);
  const words = "Rashmina Sherin M".split(" ");
  return (
    <Sec id="home" className="c" style={{ alignItems: "flex-start", paddingTop: "max(14vh,110px)", position: "relative", overflow: "hidden" }}>
      <div id="hglow" aria-hidden="true" />
      <div id="hin" ref={hin} style={{ pointerEvents: "none", maxWidth: 1100, position: "relative" }}>
        <p className="eyebrow rv">Navabrind IT Solutions &middot; Jul 2025 to now</p>
        <h1 id="h1" aria-label="Rashmina Sherin M">
          {words.map((w, wi) => (
            <Fragment key={wi}>
              <span aria-hidden="true" style={{ whiteSpace: "nowrap" }}>
                {w.split("").map((ch, i) => <span key={i} style={{ animationDelay: `${1.6 + wi * 0.2 + i * 0.035}s` }}>{ch}</span>)}
              </span>{" "}
            </Fragment>
          ))}
        </h1>
        <p className="lead rv" style={{ margin: "18px auto 0" }}>Junior Odoo developer. I make product data move between systems.</p>
        <p className="rot" aria-live="off">Connecting Odoo to <b key={wi} className="flip">{ROT[wi]}</b></p>
        <div className="btns" style={{ justifyContent: "center", pointerEvents: "auto" }}>
          <Mag as="a" className="pri" href="#showcase">Explore the deck</Mag>
          <Mag onClick={() => A.setPalette(true)}>Command palette</Mag>
          <Mag onClick={copyEmail}>Copy email</Mag>
        </div>
        <div className="hlay"><span>Stage</span>{PRESETS.map((n, i) => <button key={n} type="button" className={"fl" + (s.heroPreset === i ? " on" : "")} onClick={() => A.setHeroPreset(i)}>{n}</button>)}</div><br />
        <div className="cue">Scroll to shuffle the cards <i /></div>
      </div>
    </Sec>
  );
}

const WORDS = ["OdooPIM", "Odoo 19", "Shopify", "Amazon SP-API", "eBay", "Magento", "Python", "OWL", "GraphQL", "Data imports", "AI enrichment", "3D web"];
const FACTS = ["4 channel connectors", "4,900 products per import", "161 columns", "39 translation files", "Odoo 17 to 19 migration", "Kumbakonam, Tamil Nadu", "Open to Odoo roles"];
const row = (xs: string[], n: number, alt: boolean) =>
  Array.from({ length: n }, (_, k) => xs.map((x, i) => <span key={k + "-" + i}>{x}<em>{alt ? "/" : i % 2 ? "/" : "\u2022"}</em></span>));
export function Marquee() {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => { // the band leans with scroll speed
    if (reduceMotion) return;
    let ly = scrollY, sk = 0, raf = 0;
    const t = () => { const d = scrollY - ly; ly = scrollY; sk += (Math.max(-10, Math.min(10, d * 0.3)) - sk) * 0.12; el.current?.style.setProperty("--sk", sk.toFixed(2) + "deg"); raf = requestAnimationFrame(t); };
    t(); return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="marq" ref={el} aria-hidden="true">
      <div className="mrow"><div>{row(WORDS, 2, false)}</div></div>
      <div className="mrow rev"><div>{row(FACTS, 4, true)}</div></div>
    </div>
  );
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
        <h2 style={{ fontSize: "clamp(40px,7.5vw,104px)" }}>Working with Odoo? Let&rsquo;s talk.</h2>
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
