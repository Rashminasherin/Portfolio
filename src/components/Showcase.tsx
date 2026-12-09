import { CARDS, DISTS, FILTERS, N, PRESETS } from "../data";
import { A, useStore, visibleIds } from "../store";
import { Sec } from "../hooks";

export function Showcase() {
  const s = useStore();
  const shown = Math.max(0, s.shown), vis = visibleIds();
  return (
    <Sec id="showcase" style={{ display: "block", padding: 0, minHeight: 0, height: "340vh" }}>
      <div className="pin">
        <div className="intro">
          <p className="eyebrow">01 Showcase</p><h2>Twenty cards. One deck.</h2>
          <p className="mute">Projects, work history, training and toolkit, each designed as its own card. Scroll to change the layout, or take over with the controls. Drag to spin. Click any card to open it.</p>
        </div>
        <div id="pname" aria-hidden="true">{PRESETS[shown]}</div>
        <div className="card dock">
          <div className="row"><label>Show</label>
            <div className="row">{FILTERS.map((f, i) => <button key={f[0]} type="button" className={"fl" + (s.filter === i ? " on" : "")} onClick={() => A.setFilter(i)}>{f[0]}</button>)}</div>
            <span id="status" aria-live="polite">{vis.length} of {N} cards &middot; {PRESETS[shown]} &middot; {s.dist ? `${DISTS[s.dist]} ${Math.round(s.amt * 100)}%` : "No distortion"}</span>
          </div>
          <div className="row"><label>Layout</label>
            <div className="row">{PRESETS.map((n, i) => <button key={n} type="button" className={"fl" + (shown === i ? " on" : "")} onClick={() => A.setPreset(i)}>{n}</button>)}</div>
          </div>
          <div className="row"><label>Distort</label>
            <div className="row">{DISTS.map((n, i) => <button key={n} type="button" className={"fl" + (s.dist === i ? " on" : "")} onClick={() => A.setDist(i)}>{n}</button>)}</div>
            <span className="mute" style={{ font: "500 12px var(--mono)" }}>Amount</span>
            <input type="range" min={0} max={100} value={Math.round(s.amt * 100)} aria-label="Distortion amount" onChange={(e) => A.setAmt(+e.target.value / 100)} />
          </div>
          <div className="row"><label>Play</label>
            <button type="button" className={"fl" + (s.auto ? " on" : "")} aria-pressed={s.auto} onClick={A.toggleAuto}>Auto spin</button>
            <button type="button" className="fl" onClick={A.shuffle}>Shuffle order</button>
            <span className="mute" style={{ font: "500 12px var(--mono)" }}>{s.manual ? "Manual mode. Scroll away to return to automatic." : "Scroll to cycle layouts"}</span>
          </div>
          <div className="row"><label>Open</label>
            <div className="row plist">{vis.map((i) => <button key={CARDS[i].id} type="button" className="fl" onClick={() => A.openCard(i)}>{CARDS[i].n}</button>)}</div>
          </div>
        </div>
      </div>
    </Sec>
  );
}
