import { useEffect, useRef, useState } from "react";
import { CHANNELS, STAGES } from "../data";
import { A } from "../store";
import { Mag, Sec, reduceMotion } from "../hooks";

type Line = { t: string; c?: "ok" | "go" };
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export function Lab() {
  const [ch, setCh] = useState(0), [running, setRunning] = useState(false);
  const [stage, setStage] = useState<string[]>(STAGES.map(() => "")), [log, setLog] = useState<Line[]>([]);
  const alive = useRef(true), logEl = useRef<HTMLDivElement>(null);
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);
  useEffect(() => { logEl.current?.scrollTo({ top: logEl.current.scrollHeight }); }, [log]);

  async function run() {
    if (running) return; setRunning(true); setLog([{ t: `> sync --channel ${CHANNELS[ch].n.toLowerCase()} (simulation)`, c: "go" }]); setStage(STAGES.map(() => ""));
    const steps: [string, string][] = [["Reading the product record from the import file", "Import"], ["Checking required attributes and families", "Validate"],
      ["Generating missing descriptions and matching attributes", "Enrich"], ["Waiting for approval, then locking the record", "Approve"],
      ...CHANNELS[ch].l.map((l): [string, string] => [l, "Publish"])];
    for (let i = 0; i < steps.length; i++) {
      if (!alive.current) return;
      const si = STAGES.indexOf(steps[i][1]);
      setStage(STAGES.map((_, k) => (k < si ? "ok" : k === si ? "run" : "")));
      setLog((l) => [...l, { t: "· " + steps[i][0] }]);
      const next = steps[i + 1];
      if (next && STAGES.indexOf(next[1]) > si) setLog((l) => [...l, { t: "✓ " + steps[i][1] + " done", c: "ok" }]);
      await sleep(reduceMotion ? 150 : 650);
    }
    if (!alive.current) return;
    setStage(STAGES.map((_, k) => (k === 4 ? "ok" : "ok")));
    setLog((l) => [...l, { t: `Published to ${CHANNELS[ch].n}. Run finished.`, c: "ok" }]);
    setRunning(false); A.flashAll(); A.toast(CHANNELS[ch].n + " sync complete");
  }

  return (
    <Sec id="lab" className="r">
      <div className="card wide"><div className="lab">
        <div>
          <p className="eyebrow">05 Pipeline lab</p><h2>Run a product through the pipeline.</h2>
          <p className="mute">A simulated run that mirrors how I move a record from import to a sales channel. Nothing real is sent. The cards flash when it publishes.</p>
          <p className="mute" style={{ font: "500 12px var(--mono)", letterSpacing: ".06em", textTransform: "uppercase", marginBottom: 8 }}>Target channel</p>
          <div className="chs">{CHANNELS.map((c, i) => <button key={c.n} type="button" className={"fl" + (ch === i ? " on" : "")} onClick={() => !running && setCh(i)}>{c.n}</button>)}</div>
          <Mag className="pri" onClick={run}>Run sync</Mag>
        </div>
        <div>
          <div className="stages">{STAGES.map((s, i) => <div key={s} className={"stg " + stage[i]}>{s}</div>)}</div>
          <div className="log" ref={logEl} aria-live="polite">
            {log.length ? log.map((l, i) => <div key={i} className={l.c}>{l.t}</div>) : <span>Choose a channel and run the sync.</span>}
          </div>
        </div>
      </div></div>
    </Sec>
  );
}
