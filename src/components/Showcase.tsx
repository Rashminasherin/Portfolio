import { useEffect, useRef, useState } from "react";
import { CARDS } from "../data";
import { A } from "../store";
import { Sec, reduceMotion } from "../hooks";

const PJ = CARDS.map((_, i) => i).filter((i) => CARDS[i].kind === "project");

/** Project master/detail. Selecting a project also spotlights its card on the 3D stage (S.focus). */
export function Showcase() {
  const [sel, setSel] = useState(0), [st, setSt] = useState(0), [seen, setSeen] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  const ci = PJ[sel], c = CARDS[ci], fl = c.flow || [];
  const go = (j: number) => setSel((j + PJ.length) % PJ.length);

  useEffect(() => { // spotlight only while the panel is on screen
    const io = new IntersectionObserver((es) => setSeen(es[0].isIntersecting), { threshold: 0.3 });
    io.observe(view.current!); return () => io.disconnect();
  }, []);
  useEffect(() => { A.setFocus(seen ? ci : null); }, [seen, ci]);
  useEffect(() => { // walk the flow steps: current step lit, earlier ones done
    setSt(reduceMotion ? fl.length : 0); if (reduceMotion || !fl.length) return;
    const t = setInterval(() => setSt((n) => (n + 1) % (fl.length + 1)), 900);
    return () => clearInterval(t);
  }, [sel]);

  return (
    <Sec id="showcase" className="c">
      <div className="card wide" style={{ textAlign: "left" }}>
        <p className="eyebrow">01 Showcase</p><h2>Inside the projects.</h2>
        <p className="mute">Pick a project to see how it flows, what went into it and the stack behind it.</p>
        <div className="sc" ref={view}>
          <div className="sl" aria-label="Projects">
            {PJ.map((i, j) => {
              const p = CARDS[i];
              return (
                <button key={p.id} type="button" className={"sp" + (j === sel ? " on" : "")} aria-pressed={j === sel} onClick={() => go(j)}
                  style={{ "--a": p.g![0], "--b": p.g![1] } as React.CSSProperties}>
                  <i aria-hidden="true" /><span><b>{p.n}</b><small>{p.k}{p.status ? " · " + p.status : ""}</small></span><em>{j < 9 ? "0" : ""}{j + 1}</em>
                </button>
              );
            })}
          </div>
          <div className="sv sw" key={sel} aria-live="polite" style={{ "--a": c.g![0], "--b": c.g![1] } as React.CSSProperties}>
            <div className="svh"><span className="k">{c.k} · {sel + 1} of {PJ.length}</span><h3>{c.n}</h3><p>{c.s}</p></div>
            <div className="svb">
              <div className="meta" style={{ margin: 0 }}>{c.badge && <span className="n">{c.badge}</span>}{c.status && <span>{c.status}</span>}{c.date && <span>{c.date}</span>}</div>
              {fl.length > 0 && (
                <div><p className="sct">How it flows</p>
                  <div className="sfl" style={{ "--n": fl.length } as React.CSSProperties}>
                    {fl.map((x, k) => <div key={x} className={k < st ? "ok" : k === st ? "on" : ""}><span>0{k + 1}</span>{x}</div>)}
                  </div>
                </div>
              )}
              <div><p className="sct">Inside the project</p><ul className="shl">{c.b.map((x, k) => <li key={x} style={{ animationDelay: k * 0.08 + "s" }}>{x}</li>)}</ul></div>
              <div className="svf">
                <div className="tags">{c.t.map((x) => <span key={x} className="tag">{x}</span>)}</div>
                <div className="btns" style={{ margin: 0 }}>
                  <button className="btn" type="button" onClick={() => go(sel - 1)}>Previous</button>
                  <button className="btn" type="button" onClick={() => go(sel + 1)}>Next</button>
                  <button className="btn pri" type="button" onClick={() => A.openCard(ci)}>Open card</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Sec>
  );
}
