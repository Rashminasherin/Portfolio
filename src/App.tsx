import { useCallback, useEffect, useRef } from "react";
import { FILTERS, SEC_IDS } from "./data";
import { A, S } from "./store";
import { createStage } from "./stage";
import { reduceMotion } from "./hooks";
import { Cursor, Hud, Loader, Toast, TopBar } from "./components/Chrome";
import { About, Contact, Experience, Hero, Latest, Marquee, Skills } from "./components/Sections";
import { Showcase } from "./components/Showcase";
import { Lab } from "./components/Lab";
import { Dialog, Palette } from "./components/Overlays";
import { Chatbot } from "./components/Chatbot";

export default function App() {
  const canvas = useRef<HTMLCanvasElement>(null), bar = useRef<HTMLDivElement>(null);
  const onLoaded = useCallback(() => A.startIntro(), []);

  useEffect(() => { // WebGL stage; the page still works as plain HTML if WebGL is unavailable
    const stage = createStage(canvas.current!, reduceMotion);
    return () => stage?.destroy();
  }, []);

  useEffect(() => { // active section + progress bar
    let queued = false;
    const calc = () => {
      queued = false; const mid = innerHeight * 0.5; let c = 0;
      SEC_IDS.forEach((id, i) => { if (document.getElementById(id)!.getBoundingClientRect().top <= mid) c = i; });
      if (c !== S.curSec) A.setSection(c);
      const m = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.width = (m > 0 ? (scrollY / m) * 100 : 0) + "%";
    };
    const on = () => { if (!queued) { queued = true; requestAnimationFrame(calc); } };
    addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); calc();
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  useEffect(() => { // keyboard: palette, escape, spin, layouts, filter
    const key = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); A.setPalette(!S.palette); return; }
      if (e.key === "Escape") { A.closeAll(); return; }
      const t = (e.target as HTMLElement).tagName;
      if (t === "INPUT" || t === "TEXTAREA" || S.dialog !== null || S.palette || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === "ArrowRight") S.spinKick++; else if (e.key === "ArrowLeft") S.spinKick--;
      else if (e.key >= "1" && e.key <= "6") { document.getElementById("showcase")?.scrollIntoView({ behavior: "auto", block: "start" }); A.setPreset(+e.key - 1); }
      else if (e.key.toLowerCase() === "f") A.setFilter((S.filter + 1) % FILTERS.length);
    };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, []);

  return (<>
    <canvas id="world" ref={canvas} aria-hidden="true" />
    <Cursor />
    <div id="bar" ref={bar} />
    <Loader onDone={onLoaded} />
    <TopBar /><Hud /><Toast />
    <main id="story">
      <Hero /><Marquee /><Showcase /><Latest /><About /><Experience /><Lab /><Skills /><Contact />
    </main>
    <Dialog /><Palette /><Chatbot />
  </>);
}
