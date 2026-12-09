import { useEffect, useMemo, useRef, useState } from "react";
import { CARDS, FILTERS, GITHUB, PRESETS, SEC_IDS, SEC_NAMES } from "../data";
import { A, useStore } from "../store";
import { copyEmail, reduceMotion } from "../hooks";

export function Dialog() {
  const s = useStore(), i = s.dialog, close = useRef<HTMLButtonElement>(null), last = useRef<Element | null>(null);
  useEffect(() => {
    if (i !== null) { if (!last.current) last.current = document.activeElement; close.current?.focus(); }
    else if (last.current) { (last.current as HTMLElement).focus?.(); last.current = null; }
  }, [i]);
  const c = i !== null ? CARDS[i] : null;
  return (
    <div className={"ov" + (c ? " open" : "")} id="dlg" role="dialog" aria-modal="true" aria-labelledby="dt" onClick={(e) => e.target === e.currentTarget && A.closeAll()}>
      {c && (
        <div className="box">
          <button className="x" type="button" ref={close} onClick={A.closeAll}>Close</button>
          <p className="eyebrow">{c.k}</p><h3 id="dt">{c.n}</h3>
          <div className="meta">{c.badge && <span className="n">{c.badge}</span>}{c.date && <span>{c.date}</span>}{c.status && <span>{c.status}</span>}</div>
          {c.flow && (
            <div className="flow" aria-label="How it flows">
              {c.flow.map((x, j) => <span key={x} style={{ display: "contents" }}>{j > 0 && <span className="ln" />}<span className="st" style={{ animationDelay: j * 0.6 + "s" }}>{x}</span></span>)}
            </div>
          )}
          <ul>{c.b.map((x) => <li key={x}>{x}</li>)}</ul>
          {c.kind !== "nums" && <div className="tags" style={{ marginTop: 14 }}>{(c.items || c.t).map((x: string) => <span key={x} className="tag">{x}</span>)}</div>}
          {c.kind === "nums" && <div className="nums">{c.items.map((a: string[]) => <div key={a[1]}><b>{a[0]}</b><span>{a[1]}</span></div>)}</div>}
          {c.kind === "contact" && <div className="btns"><button className="btn pri" type="button" onClick={copyEmail}>Copy email</button><a className="btn" href={GITHUB} target="_blank" rel="noopener">GitHub</a></div>}
          <div className="dn"><button className="btn" type="button" onClick={() => A.openCard(i! - 1)}>Previous</button><button className="btn" type="button" onClick={() => A.openCard(i! + 1)}>Next</button></div>
        </div>
      )}
    </div>
  );
}

type Item = { l: string; h: string; f: () => void };
export function Palette() {
  const s = useStore(), [q, setQ] = useState(""), [sel, setSel] = useState(0), input = useRef<HTMLInputElement>(null);
  const goShowcase = () => document.getElementById("showcase")?.scrollIntoView({ behavior: "auto", block: "start" });
  const items = useMemo<Item[]>(() => [
    ...SEC_IDS.map((id, i): Item => ({ l: "Go to " + SEC_NAMES[i], h: "Section", f: () => document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" }) })),
    ...PRESETS.map((n, i): Item => ({ l: "Layout: " + n, h: "Motion", f: () => { goShowcase(); A.setPreset(i); } })),
    ...FILTERS.map((f, i): Item => ({ l: "Show: " + f[0], h: "Filter", f: () => { goShowcase(); A.setFilter(i); } })),
    ...CARDS.map((c, i): Item => ({ l: c.n, h: c.k, f: () => A.openCard(i) })),
    { l: "Copy email address", h: "Action", f: copyEmail },
    { l: "Open GitHub profile", h: "Link", f: () => window.open(GITHUB, "_blank", "noopener") },
  ], []);
  const shown = items.filter((x) => x.l.toLowerCase().includes(q.toLowerCase()));
  useEffect(() => { if (s.palette) { setQ(""); setSel(0); setTimeout(() => input.current?.focus(), 0); } }, [s.palette]);
  const run = (n: number) => { const x = shown[n]; if (!x) return; A.closeAll(); setTimeout(x.f, 30); };
  return (
    <div className={"ov" + (s.palette ? " open" : "")} id="pal" role="dialog" aria-modal="true" aria-label="Command palette" onClick={(e) => e.target === e.currentTarget && A.closeAll()}>
      <div className="box">
        <input id="pq" ref={input} type="text" placeholder="Jump to a section, card or layout..." autoComplete="off" aria-label="Search commands" value={q}
          onChange={(e) => { setQ(e.target.value); setSel(0); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { setSel(Math.min(shown.length - 1, sel + 1)); e.preventDefault(); }
            else if (e.key === "ArrowUp") { setSel(Math.max(0, sel - 1)); e.preventDefault(); }
            else if (e.key === "Enter") run(sel);
          }} />
        <ul id="pl">{shown.map((x, n) => <li key={x.l + x.h} className={n === sel ? "sel" : ""} onClick={() => run(n)}><span>{x.l}</span><small>{x.h}</small></li>)}</ul>
      </div>
    </div>
  );
}
