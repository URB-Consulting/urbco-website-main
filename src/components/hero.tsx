"use client";

import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Link from "@/components/Lnk";

// Three takes on "contour field + focus brackets". All share the bracket cursor;
// each draws a different map underneath.
export type HeroStyle = "survey" | "lens" | "parcels";

type Ptr = { x: number; y: number; active: boolean };
type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number, t: number, p: Ptr) => void;

/** Canvas sized to its parent, with pointer tracking, pause-when-hidden and reduced motion. */
function MapCanvas({ draw }: { draw: Draw }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    const host = c?.parentElement;
    const ptrEl = (c?.closest("section") as HTMLElement | null) ?? host;
    const ctx = c?.getContext("2d");
    if (!c || !host || !ptrEl || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    const p: Ptr = { x: 0, y: 0, active: false };
    const size = () => {
      const r = host.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width; h = r.height;
      c.width = w * dpr; c.height = h * dpr;
      c.style.width = w + "px"; c.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const frame = (t: number) => { draw(ctx, w, h, t / 1000, p); if (!reduce && visible) raf = requestAnimationFrame(frame); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = host.getBoundingClientRect();
      p.x = e.clientX - r.left; p.y = e.clientY - r.top; p.active = true;
      if (reduce) draw(ctx, w, h, 0, p);
    };
    const leave = () => { p.active = false; };
    const ro = new ResizeObserver(() => { size(); draw(ctx, w, h, performance.now() / 1000, p); });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible && !reduce) raf = requestAnimationFrame(frame); });
    ro.observe(host); io.observe(host);
    ptrEl.addEventListener("pointermove", move);
    ptrEl.addEventListener("pointerleave", leave);
    size();
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); ptrEl.removeEventListener("pointermove", move); ptrEl.removeEventListener("pointerleave", leave); };
  }, [draw]);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0" />;
}

/** Where the "cursor" is: the real pointer, or a slow drift when there's no mouse. */
const focusPoint = (w: number, h: number, t: number, p: Ptr) =>
  p.active ? { x: p.x, y: p.y } : { x: w * (0.7 + 0.14 * Math.sin(t * 0.3)), y: h * (0.42 + 0.14 * Math.cos(t * 0.23)) };

const latLng = (x: number, y: number, w: number, h: number) =>
  `${(42.28 + (0.5 - y / h) * 0.02).toFixed(4)}°N  ${(83.743 + (0.5 - x / w) * 0.03).toFixed(4)}°W`;

// What the map is "reading" under the cursor; shown in a corner readout above the text.
const hud = { text: "" };

function label(_ctx: CanvasRenderingContext2D, text: string, _x: number, _y: number, _w: number) {
  hud.text = text;
}

/* ---------- 1. Survey: topographic contours pressed by the cursor ---------- */
const survey: Draw = (ctx, w, h, t, p) => {
  ctx.clearRect(0, 0, w, h);
  const f = focusPoint(w, h, t, p);
  const rows = Math.round(h / 22);
  const R = Math.max(110, Math.min(w, h) * 0.17);
  ctx.lineWidth = 1;
  for (let r = 0; r <= rows; r++) {
    const y0 = (r / rows) * h;
    const pts: [number, number, number][] = [];
    for (let x = 0; x <= w + 8; x += 8) {
      let y = y0 + 10 * Math.sin(x * 0.006 + r * 0.5 + t * 0.4) + 6 * Math.sin(x * 0.013 - r * 0.3 - t * 0.25);
      const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy);
      const k = d < R * 1.8 ? Math.exp(-(d * d) / (R * R)) : 0;
      y += (dy / (d || 1)) * k * R * 0.55;
      pts.push([x, y, k]);
    }
    ctx.beginPath();
    pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.strokeStyle = r % 5 === 0 ? "#262c37" : "#161a22";
    ctx.stroke();
    for (let i = 1; i < pts.length; i++) {
      const k = Math.min(pts[i][2], pts[i - 1][2]);
      if (k < 0.18) continue;
      ctx.beginPath(); ctx.moveTo(pts[i - 1][0], pts[i - 1][1]); ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.strokeStyle = `rgba(255,203,5,${Math.min(0.9, k)})`;
      ctx.stroke();
    }
    // elevation tags on index contours
    if (r % 5 === 0 && r > 0) {
      ctx.font = "10px ui-monospace, monospace";
      ctx.fillStyle = "#2b313d";
      ctx.fillText(`${840 + r * 5} ft`, 18, pts[2][1] - 4);
    }
  }
  hud.text = p.active ? `${latLng(f.x, f.y, w, h)}  ·  ELEV ${Math.round(880 + (1 - f.y / h) * 60)} FT` : "";
};

/* ---------- 2. Street lens: a city street grid magnified under the cursor ---------- */
const lens: Draw = (ctx, w, h, t, p) => {
  ctx.clearRect(0, 0, w, h);
  const f = focusPoint(w, h, t, p);
  const R = Math.max(130, Math.min(w, h) * 0.2);
  const warp = (x: number, y: number): [number, number, number] => {
    const dx = x - f.x, dy = y - f.y, d = Math.hypot(dx, dy);
    const k = Math.exp(-(d * d) / (R * R));
    const m = 1 + 0.7 * k;
    return [f.x + dx * m, f.y + dy * m, k];
  };
  const path = (pts: [number, number][], major: boolean) => {
    const wp = pts.map(([x, y]) => warp(x, y));
    ctx.beginPath();
    wp.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    ctx.lineWidth = major ? 2 : 1;
    ctx.strokeStyle = major ? "#262c37" : "#161a22";
    ctx.stroke();
    for (let i = 1; i < wp.length; i++) {
      const k = Math.min(wp[i][2], wp[i - 1][2]);
      if (k < 0.2) continue;
      ctx.beginPath(); ctx.moveTo(wp[i - 1][0], wp[i - 1][1]); ctx.lineTo(wp[i][0], wp[i][1]);
      ctx.strokeStyle = `rgba(255,203,5,${Math.min(0.95, k * (major ? 1 : 0.7))})`;
      ctx.stroke();
    }
  };
  const step = 56, seg = 10;
  for (let x = -step; x <= w + step; x += step) {
    const pts: [number, number][] = [];
    for (let y = -20; y <= h + 20; y += seg) pts.push([x, y]);
    path(pts, Math.round(x / step) % 4 === 0);
  }
  for (let y = -step; y <= h + step; y += step) {
    const pts: [number, number][] = [];
    for (let x = -20; x <= w + 20; x += seg) pts.push([x, y]);
    path(pts, Math.round(y / step) % 4 === 0);
  }
  // a diagonal avenue and a river, like any real city plan
  const ave: [number, number][] = [];
  for (let s = 0; s <= 1.0001; s += 0.01) ave.push([w * (0.05 + 0.9 * s), h * (0.95 - 0.85 * s)]);
  path(ave, true);
  const river = Array.from({ length: 120 }, (_, i): [number, number] => [(i / 119) * w, h * 0.82 + 28 * Math.sin(i / 14 + 1)]);
  const wr = river.map(([x, y]) => warp(x, y));
  ctx.beginPath(); wr.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.lineWidth = 14; ctx.strokeStyle = "rgba(0,39,76,.55)"; ctx.stroke();
  ctx.lineWidth = 1;
  // lens ring
  ctx.beginPath(); ctx.arc(f.x, f.y, R * 0.92, 0, Math.PI * 2);
  ctx.strokeStyle = "rgba(255,203,5,.18)"; ctx.stroke();
  hud.text = p.active ? `ZOOM 1.7×  ·  ${latLng(f.x, f.y, w, h)}` : "";
};

/* ---------- 3. Live parcels: city blocks with moving traffic; the block under the cursor is selected ---------- */
const parcels: Draw = (() => {
  type Car = { horiz: boolean; lane: number; pos: number; v: number };
  let cars: Car[] = [];
  let lastW = 0, lastT = 0;
  return (ctx, w, h, t, p) => {
    ctx.clearRect(0, 0, w, h);
    const f = focusPoint(w, h, t, p);
    const step = w < 640 ? 34 : 46, street = 6;
    const cols = Math.ceil(w / step) + 1, rows = Math.ceil(h / step) + 1;
    if (lastW !== w || cars.length === 0) {
      lastW = w;
      let s = 11; const rnd = () => ((s = (s * 16807) % 2147483647) / 2147483647);
      cars = Array.from({ length: Math.round((cols + rows) * 1.1) }, () => {
        const horiz = rnd() < 0.5;
        return { horiz, lane: Math.floor(rnd() * (horiz ? rows : cols)), pos: rnd() * (horiz ? w : h), v: (20 + rnd() * 45) * (rnd() < 0.5 ? -1 : 1) };
      });
    }
    const dt = Math.min(0.05, Math.max(0, t - lastT)); lastT = t;
    const ci = Math.floor(f.x / step), ri = Math.floor(f.y / step);
    // blocks
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const x = i * step + street / 2, y = j * step + street / 2, s = step - street;
      const d = Math.hypot(i - ci, j - ri);
      const on = i === ci && j === ri;
      ctx.fillStyle = on ? "rgba(255,203,5,.16)" : d < 2.5 ? "#10141b" : "#0b0e13";
      ctx.fillRect(x, y, s, s);
      if (on) { ctx.strokeStyle = "rgba(255,203,5,.85)"; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, s - 1, s - 1); }
      else if ((i * 7 + j * 3) % 6 === 0) { ctx.fillStyle = "#0f1218"; ctx.fillRect(x + 5, y + 5, s * 0.5, s * 0.4); }
    }
    // traffic
    for (const c of cars) {
      c.pos += c.v * dt;
      const L = c.horiz ? w : h;
      if (c.pos < -20) c.pos = L + 20; if (c.pos > L + 20) c.pos = -20;
      const x = c.horiz ? c.pos : c.lane * step, y = c.horiz ? c.lane * step : c.pos;
      const near = Math.hypot(x - f.x, y - f.y) < step * 2.5;
      ctx.fillStyle = near ? "rgba(255,203,5,.9)" : "#232832";
      const len = near ? 7 : 5;
      if (c.horiz) ctx.fillRect(x - len / 2, y - 1, len, 2); else ctx.fillRect(x - 1, y - len / 2, 2, len);
    }
    hud.text = "";
    if (p.active) {
      const acres = (1.2 + ((ci * 13 + ri * 7) % 17) / 10).toFixed(1);
      const use = ["Mixed-use", "Residential", "Campus", "Commercial", "Park"][(ci + ri * 2) % 5];
      label(ctx, `PARCEL ${String(ci).padStart(2, "0")}-${String(ri).padStart(2, "0")} · ${acres} AC · ${use}`, ci * step + step, ri * step + 10, w);
    }
  };
})();

const DRAW: Record<HeroStyle, Draw> = { survey, lens, parcels };

/** Corner tag naming the block under the mouse (parcel number, acres, and Campus, Park, Residential...). */
function Readout() {
  const [text, setText] = useState("");
  useEffect(() => { const id = setInterval(() => setText(hud.text), 90); return () => clearInterval(id); }, []);
  if (!text) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute bottom-5 left-6 z-[1] hidden items-center gap-2 rounded-md border border-maize/30 bg-ink/85 px-2.5 py-1.5 font-mono text-[11px] tracking-[.04em] text-maize sm:flex">
      <span className="h-1.5 w-1.5 rounded-full bg-maize" />{text}
    </div>
  );
}

function Corners({ size = "h-3.5 w-3.5" }: { size?: string }) {
  const c = `absolute ${size} border-fg/70`;
  return (
    <>
      <span className={`${c} left-0 top-0 border-l-2 border-t-2`} />
      <span className={`${c} right-0 top-0 border-r-2 border-t-2`} />
      <span className={`${c} bottom-0 left-0 border-b-2 border-l-2`} />
      <span className={`${c} bottom-0 right-0 border-b-2 border-r-2`} />
    </>
  );
}

// Scrambles through city-block shapes (like the parcels behind it) instead of letters.
const GLYPHS = "▖▗▘▝▚▞▙▛▜▟■▪";

export type HeadlineWord = { word: string; client: string; note: string; href: string };

/** Cycles through industries: each new word decodes from block shapes, and crop marks snap around it. */
export function DecodeWord({ words, hold = 2200, onChange }: { words: string[]; hold?: number; onChange?: (i: number) => void }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || words.length < 2) return;
    let frame = 0, tick: ReturnType<typeof setInterval> | undefined;
    const t = setTimeout(() => {
      const next = (i + 1) % words.length;
      const target = words[next];
      onChange?.(next);
      tick = setInterval(() => {
        frame++;
        const done = Math.floor(frame / 1.6);
        setText(target.split("").map((ch, k) => (k < done || ch === " " ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(""));
        if (done >= target.length) { clearInterval(tick); setText(target); setI(next); }
      }, 28);
    }, hold);
    return () => { clearTimeout(t); if (tick) clearInterval(tick); };
  }, [i, words, hold, onChange]);
  return (
    <span className="relative inline-block whitespace-nowrap px-[.08em] text-fg" data-word>
      {text}
      <span key={i} aria-hidden className="pointer-events-none absolute -inset-x-[.12em] -inset-y-[.02em] animate-[snap_.45s_cubic-bezier(.2,.8,.2,1)_both]">
        <Corners size="h-[.14em] w-[.14em] min-h-2.5 min-w-2.5" />
      </span>
    </span>
  );
}

/** "Consulting for ___" plus a small line under it naming the real project behind the current word. */
export function HeroHeadline({ lead, items, label }: { lead: ReactNode; items: HeadlineWord[]; label: string }) {
  const [i, setI] = useState(0);
  const words = useMemo(() => items.map((w) => w.word), [items]);
  const onChange = useCallback((n: number) => setI(n), []);
  const it = items[i];
  return (
    <>
      <h1 className="display max-w-[1200px] text-[clamp(44px,9.4vw,148px)]" aria-label={label}>
        <span aria-hidden>{lead}<br /><DecodeWord words={words} onChange={onChange} /></span>
      </h1>
      <Link key={i} href={it.href}
        className="-mt-2 flex h-6 max-w-full animate-[rise_.5s_cubic-bezier(.2,.7,.1,1)_both] items-center gap-2 overflow-hidden whitespace-nowrap font-mono text-[11.5px] uppercase tracking-[.06em] text-dim transition-colors hover:text-fg sm:text-xs">
        <span className="text-fg">↳ {it.client}</span>
        <span className="truncate">· {it.note}</span>
      </Link>
    </>
  );
}

export function HeroStage({ initial, children }: { initial: HeroStyle; children: ReactNode }) {
  // Fade the map toward the middle so the headline sits on a calm patch.
  const mask = "radial-gradient(ellipse 58% 46% at 50% 44%, rgba(0,0,0,.12) 0%, rgba(0,0,0,.35) 45%, #000 100%)";
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-80" style={{ WebkitMaskImage: mask, maskImage: mask }}>
        <MapCanvas draw={DRAW[initial]} />
      </div>
      <div className="relative">{children}</div>
      <Readout />
    </section>
  );
}
