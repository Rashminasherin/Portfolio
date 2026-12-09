import { useEffect, useRef, useState } from "react";
import { CARDS, PRESETS, SEC_IDS, SEC_NAMES } from "../data";
import { S, A, useStore } from "../store";
import { reduceMotion } from "../hooks";

export function Loader({ onDone }: { onDone: () => void }) {
  const [n, setN] = useState(0), [done, setDone] = useState(false);
  useEffect(() => {
    const t0 = performance.now(); let raf = 0;
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / (reduceMotion ? 200 : 1500)); setN(Math.round(k * 100));
      if (k < 1) raf = requestAnimationFrame(step); else setTimeout(() => { setDone(true); onDone(); }, 300);
    };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [onDone]);
  return <div id="loader" className={done ? "done" : ""} role="status"><i>R</i><b>{n}</b><span>Arranging the cards</span></div>;
}

export function TopBar() {
  const s = useStore();
  const mac = /Mac|iPhone|iPad/.test(navigator.platform);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => { // keep the active link visible on narrow screens
    if (innerWidth < 900) nav.current?.querySelectorAll("a")[s.curSec]?.scrollIntoView({ inline: "center", block: "nearest" });
  }, [s.curSec]);
  return (
    <header id="top">
      <a className="brand" href="#home"><i>R</i><span>Rashmina Sherin M</span></a>
      <nav id="nav" ref={nav} aria-label="Sections">
        {SEC_IDS.map((id, i) => <a key={id} href={"#" + id} className={s.curSec === i ? "on" : ""}>{SEC_NAMES[i]}</a>)}
      </nav>
      <button className="pill" type="button" aria-label="Open command palette" onClick={() => A.setPalette(true)}>{mac ? "⌘ K" : "Ctrl K"}</button>
    </header>
  );
}

export function Hud() {
  const s = useStore();
  return (<>
    <div id="hud">Layout <b>{PRESETS[Math.max(0, s.shown)]}</b> &middot; <span>{SEC_NAMES[s.curSec]}</span></div>
    <div id="keys"><kbd>&larr;</kbd> <kbd>&rarr;</kbd> spin &middot; <kbd>1</kbd>-<kbd>6</kbd> layouts &middot; <kbd>F</kbd> filter</div>
  </>);
}

export function Toast() { const s = useStore(); return <div id="toast" className={s.toast ? "on" : ""} role="status">{s.toast}</div>; }

export function Cursor() {
  const s = useStore();
  const cur = useRef<HTMLDivElement>(null), tip = useRef<HTMLDivElement>(null), [big, setBig] = useState(false), [on, setOn] = useState(false);
  useEffect(() => {
    if (reduceMotion || !matchMedia("(pointer:fine)").matches) return;
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; setOn(true); setBig(!!(e.target as Element).closest?.("a,button,input,li,.ti,.lt")); };
    addEventListener("pointermove", move, { passive: true });
    const loop = () => {
      cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
      if (cur.current) cur.current.style.transform = `translate(${cx}px,${cy}px)`;
      if (tip.current) tip.current.style.transform = `translate(${tx + 18}px,${ty + 18}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop(); return () => { removeEventListener("pointermove", move); cancelAnimationFrame(raf); };
  }, []);
  const c = s.hover >= 0 ? CARDS[s.hover] : null;
  return (<>
    <div id="cur" ref={cur} className={(on ? "on " : "") + (big ? "big" : "")} aria-hidden="true" />
    <div id="tip" ref={tip} className={c ? "on" : ""} aria-hidden="true">{c && <><b>{c.n}</b>{c.k} &middot; click to open</>}</div>
  </>);
}
