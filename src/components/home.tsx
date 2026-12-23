"use client";

import Link from "@/components/Lnk";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { motion, useInView, useMotionValue, useScroll, useTransform, type MotionValue } from "motion/react";
import { Photo } from "./basics";
import type { Shot } from "@/data/content";
import type { Project } from "@/data/projects";
import { img } from "@/data/site";
import { glideToCenter } from "./chrome";

// Reduced motion, read after the page hydrates. Motion's own hook reads it during the first render, which then doesn't match the server's HTML.
const REDUCE = "(prefers-reduced-motion: reduce)";
const onReduceChange = (cb: () => void) => { const m = window.matchMedia(REDUCE); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); };
const useReducedMotion = () => useSyncExternalStore(onReduceChange, () => window.matchMedia(REDUCE).matches, () => false);

/* ---------- Page intro: hold on the headline, then glide down to this (homepage, Team and Projects) ---------- */
// Every time the page loads (reloads too), unless the visitor scrolls, taps or presses a key during the hold.
// `wideOnly` leaves phones and tablets alone.
export function IntroGlide({ children, hold = 1500, duration, wideOnly = false }: { children: ReactNode; hold?: number; duration?: number; wideOnly?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (window.location.hash || (wideOnly && !window.matchMedia("(min-width: 1024px)").matches)) return;
    // Every load starts at the top and plays the glide, reloads included: don't let the browser restore the old spot.
    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    const events = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const cancel = () => { clearTimeout(t); events.forEach((e) => window.removeEventListener(e, cancel)); };
    const t = setTimeout(() => {
      cancel();
      if (window.scrollY > 4 || !ref.current) return;
      glideToCenter(ref.current, duration);
    }, hold);
    events.forEach((e) => window.addEventListener(e, cancel, { passive: true }));
    return () => { cancel(); history.scrollRestoration = "auto"; };
  }, [hold, duration, wideOnly]);
  return <div ref={ref}>{children}</div>;
}

/* ---------- Photo that steps through shots ---------- */
export function PhotoFrame({ shots, interval = 4500 }: { shots: Shot[]; interval?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.86, 1]);
  // Holds on the first photo until it's scrolled into view, and pauses again when scrolled away.
  const seen = useInView(ref, { amount: 0.6 });
  const running = seen && !reduce;
  useEffect(() => {
    if (!running) return; // keeps rotating under the cursor; a click changes i, which restarts the countdown
    const t = setTimeout(() => setI((n) => (n + 1) % shots.length), interval);
    return () => clearTimeout(t);
  }, [i, running, interval, shots.length]);
  // The first photo loads with the page; the rest wait until everything else is in, or until someone clicks.
  const [rest, setRest] = useState(false);
  useEffect(() => {
    const ready = () => setRest(true);
    if (document.readyState === "complete") { ready(); return; }
    window.addEventListener("load", ready);
    return () => window.removeEventListener("load", ready);
  }, []);
  const s = shots[i];
  const go = (d: number) => setI((n) => (n + d + shots.length) % shots.length);
  // Clicking the photo steps through it: the left third goes back, anywhere else goes forward.
  const onClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    go(e.clientX - b.left < b.width / 3 ? -1 : 1);
  };
  return (
    <motion.div
      ref={ref}
      style={{ scale: reduce ? 1 : scale }}
      onClick={onClick}
      className="relative aspect-[4/5] w-full cursor-pointer select-none overflow-hidden rounded-[22px] border border-line bg-panel-2 sm:aspect-[16/8]"
    >
      {shots.map((sh, n) => (
        <div key={n} className="absolute inset-0 transition-opacity duration-700" style={{ opacity: n === i ? 1 : 0 }} aria-hidden={n !== i}>
          {(n === 0 || rest) && <Photo priority={n === 0} sizes="(min-width: 1360px) 1296px, 90vw" src={sh.photo} alt={`${sh.place}, ${sh.when}`} label={`Photo · ${sh.place}`} className="h-full w-full" style={sh.focus ? { objectPosition: sh.focus } : undefined} />}
        </div>
      ))}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
      <div className="absolute inset-x-6 bottom-8 flex flex-col gap-5 sm:inset-x-12 sm:bottom-12 sm:flex-row sm:items-end sm:justify-between" aria-live="polite">
        <div className="flex min-w-0 flex-col gap-2">
          <span className="eyebrow !text-maize">{s.when}</span>
          <span className="text-[clamp(26px,3.4vw,48px)] font-extrabold leading-none tracking-[-0.04em]">{s.place}</span>
        </div>
        <div className="flex w-full shrink-0 gap-1.5 sm:w-[340px]">
          {shots.map((sh, n) => (
            <button key={n} onClick={(e) => { e.stopPropagation(); setI(n); }} aria-label={`Show photo ${n + 1}: ${sh.place}`} className="flex h-11 flex-1 items-center">
              <span className="relative block h-1 w-full overflow-hidden rounded-full bg-fg/25">
                <span
                  key={`${i}-${running}`}
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background: n < i ? "var(--color-fg)" : "var(--color-maize)",
                    width: n < i ? "100%" : n === i ? (reduce ? "100%" : running ? undefined : "0%") : "0%",
                    animation: n === i && running ? `fill ${interval}ms linear forwards` : undefined,
                  }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
      <style>{`@keyframes fill{from{width:0}to{width:100%}}`}</style>
    </motion.div>
  );
}

/* ---------- Pinned panels that slide sideways as you scroll ---------- */
function useIsDesktop() {
  const [d, setD] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(min-width: 1024px)");
    const f = () => setD(m.matches);
    f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return d;
}

export function PinnedPanels({ items, head }: { items: { title: string; body: string }[]; head: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const pinned = desktop && !reduce;

  // Slide exactly as far as the row of panels is wider than the screen, measured, so scrolling down always
  // reaches the last panel. A short hold at each end lets the first and last panels sit before the page moves on.
  const track = useRef<HTMLDivElement>(null);
  const travel = useMotionValue(0);
  useEffect(() => {
    const el = track.current;
    if (!el || !pinned) return;
    const measure = () => travel.set(Math.max(0, el.scrollWidth - el.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pinned, travel]);
  const along = useTransform(scrollYProgress, [0.06, 0.94], [0, 1], { clamp: true });
  const x = useTransform([along, travel], ([a, t]: number[]) => -a * t);
  const bar = useTransform(along, [0, 1], ["8%", "100%"]);

  const panels = items.map((p, i) => (
    <div
      key={p.title}
      className={`flex min-h-[380px] shrink-0 snap-start flex-col justify-between rounded-3xl p-8 lg:min-h-[440px] ${i === 0 ? "bg-maize text-ink" : "border border-line bg-panel"}`}
      style={{ width: pinned ? "31vw" : "min(84vw, 420px)", maxWidth: 520 }}
    >
      <span className={`text-[92px] font-black leading-[.8] tracking-[-0.06em] ${i === 0 ? "" : "outline-text"}`}>{String(i + 1).padStart(2, "0")}</span>
      <div className="flex flex-col gap-3">
        <span className="text-[34px] font-extrabold leading-tight tracking-[-0.04em]">{p.title}</span>
        <span className={`text-base leading-relaxed ${i === 0 ? "" : "text-sub"}`}>{p.body}</span>
      </div>
    </div>
  ));

  if (!pinned) {
    return (
      <section ref={ref} className="relative mx-auto max-w-[1280px] px-4 py-24 sm:px-8">
        <div>{head}</div>
        <div className="-mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 sm:-mx-8 sm:px-8">{panels}</div>
      </section>
    );
  }
  return (
    <section ref={ref} className="relative" style={{ height: `${100 + items.length * 18}vh` }}>
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        <div className="mx-auto w-full max-w-[1280px] px-8">{head}</div>
        <div className="mx-auto mt-10 w-full max-w-[1280px] px-8">
          <motion.div ref={track} style={{ x }} className="flex gap-4">{panels}</motion.div>
          <div className="mt-8 h-[3px] w-full max-w-[420px] rounded bg-line"><motion.div style={{ width: bar }} className="h-full rounded bg-maize" /></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Project rows with a floating preview on hover ---------- */
export function WorkRows({ items }: { items: Project[] }) {
  const [hov, setHov] = useState<number | null>(null);
  const [y, setY] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="relative border-t border-line"
      onMouseMove={(e) => { const b = ref.current?.getBoundingClientRect(); if (b) setY(e.clientY - b.top); }}
      onMouseLeave={() => setHov(null)}
    >
      {items.map((p, i) => (
        <Link
          key={p.id}
          href={`/projects/#${p.id}`}
          onMouseEnter={() => setHov(i)}
          onFocus={() => setHov(i)}
          className="group flex items-baseline gap-x-6 border-b border-line py-3 transition-colors hover:text-maize focus-visible:text-maize focus-visible:outline-none"
        >
          <span className="eyebrow hidden w-10 sm:block">{String(i + 1).padStart(2, "0")}</span>
          <span className="flex-1 text-lg font-bold leading-tight tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-2 sm:w-[230px] sm:flex-none sm:text-xl lg:w-[300px]">{p.partner}</span>
          <span className="hidden min-w-0 flex-1 text-[15px] text-sub sm:block">{p.short}</span>
          <span className="eyebrow">{p.work ?? p.domain}</span>
        </Link>
      ))}
      <div
        aria-hidden
        className="pointer-events-none absolute right-[4%] hidden w-[300px] overflow-hidden rounded-2xl border border-line-2 shadow-[0_20px_60px_rgba(0,0,0,.6)] transition-opacity duration-300 lg:block"
        style={{ top: y - 110, opacity: hov === null ? 0 : 1, transform: "rotate(-4deg)" }}
      >
        {/* The deliverable when there's a screenshot, otherwise the client's logo. */}
        {hov !== null && !items[hov].image && img(items[hov].logo) ? (
          <div className="flex aspect-[4/3] w-full items-center justify-center bg-panel-2 p-10">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img(items[hov].logo)!} alt="" className="h-[62%] w-[78%] object-contain" />
          </div>
        ) : (
          <Photo src={hov !== null ? items[hov].image : null} alt="" label={hov !== null ? `${items[hov].partner} · deliverable` : ""} className="aspect-[4/3] w-full" />
        )}
      </div>
    </div>
  );
}

/* ---------- Trek photos: deal out when scrolled into view, then click, drag or use the arrows ---------- */
// Where the back, middle and front cards sit. The first starts in from the edge: its tilt pushes a corner past 0, where the section clips it.
const SLOTS = [{ left: 6, top: 36, rotate: -9 }, { left: 25, top: 6, rotate: 3 }, { left: 44, top: 26, rotate: 10 }];

export function DealtCards({ shots }: { shots: Shot[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const dealt = useInView(ref, { once: true, amount: 0.35 }) || !!reduce;
  const onScreen = useInView(ref, { amount: 0.35 }); // rotates only while the deck is on screen
  const n = shots.length;
  // Card indices from back to front; the last one is on top.
  const [order, setOrder] = useState(() => shots.map((_, i) => i));
  const next = () => setOrder((o) => [o[n - 1], ...o.slice(0, n - 1)]); // top card goes to the back
  const prev = () => setOrder((o) => [...o.slice(1), o[0]]); // back card comes to the top
  const toFront = (idx: number) => setOrder((o) => [...o.filter((x) => x !== idx), idx]);
  const front = order[n - 1];
  const [dragging, setDragging] = useState(false);
  useEffect(() => {
    if (!dealt || !onScreen || reduce || dragging || n < 2) return;
    const t = setTimeout(() => setOrder((o) => [o[n - 1], ...o.slice(0, n - 1)]), 4500);
    return () => clearTimeout(t); // any change of photo (click, drag, arrows) restarts the countdown
  }, [order, dealt, onScreen, reduce, dragging, n]);

  return (
    <div>
      <div ref={ref} className="relative aspect-[100/74]">
        {shots.map((s, idx) => {
          const pos = order.indexOf(idx);
          const isFront = pos === n - 1;
          const slot = SLOTS[Math.max(0, pos - (n - SLOTS.length))];
          return (
            <motion.figure
              key={idx}
              initial={false}
              animate={dealt
                ? { left: `${slot.left}%`, top: slot.top, rotate: slot.rotate, opacity: pos < n - SLOTS.length ? 0 : 1 }
                : { left: "36%", top: 20, rotate: 0, opacity: 1 }}
              transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 28 }}
              style={{ zIndex: pos }}
              drag={isFront ? "x" : false}
              dragSnapToOrigin
              dragElastic={0.7}
              onDragStart={() => setDragging(true)}
              onDragEnd={(_, info) => {
                setDragging(false);
                const dx = Math.abs(info.offset.x) > 70 ? info.offset.x : Math.abs(info.velocity.x) > 500 ? info.velocity.x : 0;
                if (dx < 0) next(); else if (dx > 0) prev();
              }}
              onTap={() => (isFront ? next() : toFront(idx))}
              className={`absolute m-0 w-[50%] touch-pan-y select-none overflow-hidden rounded-[20px] border-[6px] transition-colors duration-300 ${isFront ? "cursor-grab border-maize active:cursor-grabbing" : "cursor-pointer border-fg"}`}
            >
              <Photo src={s.photo} alt={`${s.place}, ${s.when}`} label={s.place} sizes="(min-width: 640px) 600px, 65vw" className="pointer-events-none aspect-[4/5] w-full" style={s.focus ? { objectPosition: s.focus } : undefined} />
              <figcaption className={`absolute bottom-3 left-3 rounded-lg bg-ink px-3 py-2 text-sm font-semibold transition-opacity duration-300 ${isFront ? "opacity-100" : "opacity-0"}`}>{s.place}</figcaption>
            </motion.figure>
          );
        })}
      </div>
      {n > 1 && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <button type="button" onClick={prev} aria-label="Previous photo" className="grid h-10 w-10 place-items-center rounded-full border border-line-2 text-sub transition-colors hover:border-maize hover:text-maize">←</button>
          <div className="flex gap-2" role="tablist" aria-label="Trek photos">
            {shots.map((s, idx) => (
              <button key={idx} type="button" role="tab" aria-selected={idx === front} aria-label={s.place} onClick={() => toFront(idx)}
                className={`h-2 rounded-full transition-all duration-300 ${idx === front ? "w-6 bg-maize" : "w-2 bg-line-2 hover:bg-sub"}`} />
            ))}
          </div>
          <button type="button" onClick={next} aria-label="Next photo" className="grid h-10 w-10 place-items-center rounded-full border border-line-2 text-sub transition-colors hover:border-maize hover:text-maize">→</button>
        </div>
      )}
    </div>
  );
}

/* ---------- Quote whose words light up as it scrolls past ---------- */
function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [i / n, (i + 1) / n], [0.22, 1]);
  return <motion.span style={{ opacity: o }}>{w} </motion.span>;
}
export function WordFill({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const p = useTransform(scrollYProgress, (v) => (reduce ? 1 : v));
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-[clamp(28px,3.6vw,52px)] font-bold leading-[1.12] tracking-[-0.035em]">
      {words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={p} />)}
    </p>
  );
}
