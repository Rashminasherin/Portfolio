import { useEffect, useRef, useState } from "react";
import { CARDS, EMAIL, GITHUB, LATEST, SKILLS } from "../data";
import { A } from "../store";

type Msg = { from: "me" | "bot"; text: string; cards?: number[] };
const idx = (id: string) => CARDS.findIndex((c) => c.id === id);
const CHIPS = ["What do you do?", "Latest work", "Skills", "Contact"];

/** Rule-based assistant over the site's own data (no server, no API key). */
function answer(q: string): Msg {
  const s = q.toLowerCase();
  const has = (re: RegExp) => re.test(s);
  if (has(/^(hi|hello|hey)\b/)) return { from: "bot", text: "Hi! Ask me about Rashmina's work, projects, skills or how to get in touch." };
  if (has(/contact|email|reach|hire|available|work with|talk/)) return { from: "bot", text: `Email: ${EMAIL}\nGitHub: ${GITHUB}\nOpen to Odoo and OdooPIM roles and projects.` };
  if (has(/github|repo|source/)) return { from: "bot", text: `Code lives on GitHub: ${GITHUB}` };
  if (has(/where|location|based|live/)) return { from: "bot", text: "Based in Kumbakonam, Tamil Nadu." };
  if (has(/educat|college|degree|study|cgpa|school/)) return { from: "bot", text: "BE Computer Science and Engineering at Arasu Engineering College, Kumbakonam (2021 to 2025, CGPA 8.5).", cards: [idx("edu")] };
  if (has(/intern|training/)) return { from: "bot", text: "Cloud computing training at SD Pro Solutions (2024) and cyber security implant training at Ozone Cyber Security (2023).", cards: [idx("cloud"), idx("cyber")] };
  if (has(/latest|recent|new\b|today|yesterday/)) return { from: "bot", text: "The latest work, from the last two days:", cards: LATEST.map(idx) };
  if (has(/experience|role|job|navabrind|current|what do you do|who are you/)) {
    const r = CARDS[idx("role")];
    return { from: "bot", text: `Junior Odoo Developer at Navabrind IT Solutions since Jul 2025.\n- ${r.b.slice(0, 3).join("\n- ")}`, cards: [idx("role")] };
  }
  if (has(/skill|stack|tech|language|tools/)) return { from: "bot", text: SKILLS.map((g) => `${g.g}: ${g.t.join(", ")}`).join("\n") };
  const words = s.split(/[^a-z0-9.]+/).filter((w) => w.length > 2);
  const scored = CARDS.map((c, i) => ({ i, n: words.filter((w) => (c.n + " " + c.id + " " + (c.t || []).join(" ")).toLowerCase().includes(w)).length })).filter((x) => x.n).sort((a, b) => b.n - a.n);
  if (has(/project|built|build|made/) || !scored.length) {
    if (scored.length && !has(/project|built|build|made/)) { /* fall through */ } else {
      const ps = CARDS.map((c, i) => [c, i] as const).filter(([c]) => c.kind === "project");
      return { from: "bot", text: "Projects I can tell you about. Tap one to open it:", cards: ps.slice(0, 6).map(([, i]) => i) };
    }
  }
  const top = scored[0];
  if (top) { const c = CARDS[top.i]; return { from: "bot", text: `${c.n}: ${c.s}.\n${c.b[0]}`, cards: [top.i] }; }
  return { from: "bot", text: "I can talk about experience, projects, skills, education or contact details. Try one of the suggestions." };
}

export function Chatbot() {
  const [open, setOpen] = useState(false), [typing, setTyping] = useState(false), [text, setText] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", text: "Hi, I'm the portfolio assistant. Ask me about Rashmina's work." }]);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, typing, open]);

  function send(q: string) {
    q = q.trim(); if (!q || typing) return;
    setMsgs((m) => [...m, { from: "me", text: q }]); setText(""); setTyping(true);
    setTimeout(() => { setMsgs((m) => [...m, answer(q)]); setTyping(false); }, 450);
  }

  return (<>
    <button id="chatfab" type="button" aria-expanded={open} aria-controls="chatbox" onClick={() => setOpen(!open)}>{open ? "Close" : "Ask me"}</button>
    {open && (
      <div id="chatbox" className="card chat" role="dialog" aria-label="Portfolio assistant">
        <div className="chh"><b>Portfolio assistant</b><span>Answers from this site</span></div>
        <div className="chm" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={"cb " + m.from}>
              <p>{m.text}</p>
              {m.cards && <div className="cbc">{m.cards.map((c) => <button key={c} type="button" className="fl" onClick={() => A.openCard(c)}>{CARDS[c].n}</button>)}</div>}
            </div>
          ))}
          {typing && <div className="cb bot"><p className="dots"><i /><i /><i /></p></div>}
          <div ref={end} />
        </div>
        <div className="cbc chips">{CHIPS.map((c) => <button key={c} type="button" className="fl" onClick={() => send(c)}>{c}</button>)}</div>
        <form className="chf" onSubmit={(e) => { e.preventDefault(); send(text); }}>
          <input value={text} onChange={(e) => setText(e.target.value)} placeholder="Ask about projects, skills..." aria-label="Message" />
          <button className="btn pri" type="submit">Send</button>
        </form>
      </div>
    )}
  </>);
}
