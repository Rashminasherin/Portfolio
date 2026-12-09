import { useEffect, useRef, useState, type ReactNode, type CSSProperties, type ElementType } from "react";
import { A } from "./store";
import { EMAIL } from "./data";

export const reduceMotion = typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion:reduce)").matches;

export function copyEmail() {
  const ok = () => A.toast("Email copied"), no = () => A.toast("Copy blocked. Select the address to copy it.");
  try { navigator.clipboard.writeText(EMAIL).then(ok, no); } catch { no(); }
}

/** Section wrapper: fades in headings, eyebrows and .rv items as they enter the viewport. */
export function Sec({ id, className, style, children }: { id: string; className?: string; style?: CSSProperties; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const els = ref.current!.querySelectorAll<HTMLElement>(".rv,h2,.eyebrow");
    els.forEach((e) => e.classList.add("rv"));
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.25 });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return <section id={id} ref={ref} className={className} style={style}>{children}</section>;
}

/** Number that counts up the first time it is mostly visible. */
export function Counter({ to, label }: { to: number; label?: string }) {
  const ref = useRef<HTMLElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    if (reduceMotion || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return; io.disconnect();
      const t0 = performance.now();
      const step = (n: number) => { const k = Math.min(1, (n - t0) / 1200); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.6 });
    io.observe(ref.current!); return () => io.disconnect();
  }, [to]);
  return <b ref={ref}>{v.toLocaleString("en-US")}</b>;
}

/** Button or link that leans toward the pointer. */
export function Mag<T extends ElementType = "button">({ as, className = "", children, ...rest }: { as?: T; className?: string; children: ReactNode } & Record<string, any>) {
  const Tag: any = as || "button";
  return (
    <Tag className={"btn mag " + className} {...(Tag === "button" ? { type: "button" } : {})} {...rest}
      onPointerMove={(e: React.PointerEvent<HTMLElement>) => { const b = e.currentTarget, r = b.getBoundingClientRect(); b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`; }}
      onPointerLeave={(e: React.PointerEvent<HTMLElement>) => { e.currentTarget.style.transform = ""; }}>
      {children}
    </Tag>
  );
}
