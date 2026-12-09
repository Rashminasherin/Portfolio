import { useSyncExternalStore } from "react";
import { CARDS, FILTERS, PRESETS, SEC_IDS } from "./data";

/** One small mutable store. The WebGL loop reads it every frame; React re-renders through useStore(). */
export const S = {
  preset: 0, manual: false, dist: 0, amt: 0.7, auto: false, filter: 0,
  order: CARDS.map((_, i) => i), skill: null as string | null,
  flash: [] as number[], kick: 0, spinKick: 0,
  curSec: 0, shown: -1, heroPreset: 0, focus: null as number | null, introStart: 0, hover: -1,
  dialog: null as number | null, palette: false, toast: "",
};

type L = () => void;
const listeners = new Set<L>();
let version = 0;
const emit = () => { version++; listeners.forEach((l) => l()); };
const subscribe = (l: L) => { listeners.add(l); return () => { listeners.delete(l); }; };
export function useStore() { useSyncExternalStore(subscribe, () => version); return S; }

export const visibleIds = () => { const f = FILTERS[S.filter][1]; return S.order.filter((i) => f(CARDS[i])); };

let toastTimer: number;
export const A = {
  toast(msg: string) { S.toast = msg; emit(); clearTimeout(toastTimer); toastTimer = window.setTimeout(() => { S.toast = ""; emit(); }, 2200); },
  setFilter(i: number) { S.filter = i; S.kick = 0.06; A.toast("Showing: " + FILTERS[i][0]); },
  setPreset(i: number) { S.manual = true; S.preset = i; S.kick = 0.05; A.toast("Layout: " + PRESETS[i]); },
  setHeroPreset(i: number) { S.heroPreset = i; S.kick = 0.06; A.toast("Stage: " + PRESETS[i]); },
  setFocus(i: number | null) { if (S.focus !== i) { S.focus = i; emit(); } },
  setSkill(t: string | null) { S.skill = t; emit(); },
  openCard(i: number) { S.dialog = (i + CARDS.length) % CARDS.length; emit(); },
  setPalette(v: boolean) { S.palette = v; emit(); },
  closeAll() { S.dialog = null; S.palette = false; emit(); },
  setSection(c: number) {
    if (S.curSec === 1 && c !== 1) S.manual = false; // leaving the showcase hands layout control back to scroll
    S.curSec = c; emit();
  },
  setShown(p: number) { S.shown = p; emit(); },
  setHover(i: number) { if (S.hover !== i) { S.hover = i; emit(); } },
  startIntro() { S.introStart = performance.now(); },
  flashAll() { const n = performance.now(); S.flash = CARDS.map((_, k) => n + k * 70); },
};
export const sectionName = (i: number) => SEC_IDS[i];
