"use client";

import { UndatedCardScene } from "./construction";
import Link from "@/components/Lnk";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { googleCalendarUrl, rushWhen, type RushEvent } from "@/data/rush";
import { site } from "@/data/site";

/** Reduced-motion setting, read only after the first render so it always matches the prebuilt HTML. */
function useReduced() {
  const reduce = useReducedMotion();
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready && !!reduce;
}

/** Top-down bullet train from the old rush page, nose pointing down the line. */
export function TrainIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 64" className={className} fill="none" aria-hidden>
      <g stroke="currentColor" strokeOpacity="0.35" strokeWidth="1.5">
        <line x1="4" y1="0" x2="4" y2="64" />
        <line x1="28" y1="0" x2="28" y2="64" />
        <line x1="2" y1="4" x2="30" y2="4" />
        <line x1="2" y1="12" x2="30" y2="12" />
        <line x1="2" y1="50" x2="30" y2="50" />
        <line x1="2" y1="58" x2="30" y2="58" />
      </g>
      <path d="M16 61C20 61 23 55.5 23.5 47L23.5 12C23.5 6.5 20 3 16 3C12 3 8.5 6.5 8.5 12L8.5 47C9 55.5 12 61 16 61Z" fill="currentColor" />
      <path d="M16 56.5C18 54.5 19.8 50 20.3 44.5L11.7 44.5C12.2 50 14 54.5 16 56.5Z" fill="var(--color-ink)" fillOpacity="0.85" />
      <rect x="14.5" y="8" width="3" height="34" rx="1.5" fill="var(--color-ink)" fillOpacity="0.5" />
      {[9, 18, 27].map((y) => (
        <g key={y} fill="var(--color-ink)">
          <rect x="9.5" y={y} width="4" height="5" rx="1" />
          <rect x="18.5" y={y} width="4" height="5" rx="1" />
        </g>
      ))}
    </svg>
  );
}

/** Top-down plane to match the train, nose pointing down the line. The train turns into it at closed rush. */
function PlaneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden>
      {/* Wings, swept back toward the tail */}
      <path d="M28.5 44L28.5 33L3 23.5L3 29.5Z" fill="currentColor" />
      <path d="M35.5 44L35.5 33L61 23.5L61 29.5Z" fill="currentColor" />
      {/* Engines under the wings */}
      <rect x="13" y="31" width="5" height="9" rx="2.5" fill="currentColor" />
      <rect x="46" y="31" width="5" height="9" rx="2.5" fill="currentColor" />
      <rect x="14" y="38" width="3" height="2" rx="1" fill="var(--color-ink)" fillOpacity="0.7" />
      <rect x="47" y="38" width="3" height="2" rx="1" fill="var(--color-ink)" fillOpacity="0.7" />
      {/* Tail fins */}
      <path d="M29.5 15L29.5 9L18 3.5L18 7.5Z" fill="currentColor" />
      <path d="M34.5 15L34.5 9L46 3.5L46 7.5Z" fill="currentColor" />
      {/* Fuselage: rounded nose down, tapered tail up */}
      <path d="M32 62C35 62 36 57.5 36 51.5L36 13C36 7 34.2 2 32 2C29.8 2 28 7 28 13L28 51.5C28 57.5 29 62 32 62Z" fill="currentColor" />
      {/* Cockpit and center stripe */}
      <path d="M32 59C33.6 59 34.4 56.5 34.6 53.5L29.4 53.5C29.6 56.5 30.4 59 32 59Z" fill="var(--color-ink)" fillOpacity="0.85" />
      <rect x="31" y="12" width="2" height="36" rx="1" fill="var(--color-ink)" fillOpacity="0.5" />
    </svg>
  );
}

// Events without a date yet show blurred, with a "Details coming soon" label over them.
const isHidden = (e: RushEvent) => !e.date;

function EventCard({ e, align, state, n = 0 }: { e: RushEvent; align: "left" | "right"; state: "next" | "done" | "upcoming"; n?: number }) {
  const tag = state === "next" ? "Next up" : e.tag ? e.tag : e.optional ? "Optional" : e.name === "Application Due" ? "Deadline" : null;
  const hidden = isHidden(e);
  return (
    <div className={`relative w-full max-w-[460px] overflow-hidden rounded-[20px] border bg-panel ${hidden ? "min-h-[184px]" : ""} ${state === "next" ? "border-maize shadow-[0_0_0_6px_rgba(255,203,5,.12)]" : "border-line"}`}>
    {hidden && <UndatedCardScene n={n} />}
    <div
      aria-hidden={hidden || undefined}
      className={`flex flex-col gap-2.5 p-6 ${align === "left" ? "lg:items-end lg:text-right" : ""} ${hidden ? "uc-blurred pointer-events-none select-none" : ""}`}
    >
      {tag && <span className={`w-fit rounded-md px-2 py-1 font-mono text-[10.5px] uppercase tracking-[.06em] ${state === "next" ? "bg-maize text-ink" : e.tag ? "bg-maize/15 text-maize" : "bg-panel-2 text-dim"}`}>{tag}</span>}
      <span className="text-2xl font-extrabold tracking-[-0.03em]">{e.name}</span>
      {/* Phones: date and time in maize on the card. Desktop shows them beside the line instead. */}
      {e.date && (
        <span className="text-[19px] font-bold leading-snug tracking-tight text-maize lg:hidden">{e.date}<br />{e.time ?? "Time TBA"}</span>
      )}
      {/* The application card has a button instead of a place. */}
      {!(e.date && e.link && !e.place) && <span className="text-[15px] font-semibold text-[#c9cdd4]">
        {!e.date && !e.time && !e.place ? "Date, time and place TBA" : !e.date ? `${e.time ?? "Time TBA"} · ${e.place ?? "Place TBA"}` : e.place ?? "Place TBA"}
      </span>}
      <p className="text-[15px] leading-relaxed text-sub">{e.description}</p>
      {(e.link || e.calendar) && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
          {e.link && (site.applicationsOpen
            ? <Link href={e.link.href} className="btn btn-maize">{e.link.label} →</Link>
            : <span className="btn cursor-default border border-maize/40 bg-maize/10 text-maize">Opens {site.applicationsOpenOn ?? rushWhen}</span>)}
          {e.calendar && (
            <a href={googleCalendarUrl(e)!} target="_blank" rel="noreferrer" className="w-fit font-semibold text-maize underline-offset-4 hover:underline">
              Add to Google Calendar ↗
            </a>
          )}
        </div>
      )}
    </div>
    </div>
  );
}

export function RushLine({ open, closed, nextUp }: { open: RushEvent[]; closed: RushEvent[]; nextUp: number | null }) {
  const lineRef = useRef<HTMLDivElement>(null);
  const reduce = useReduced();
  const { scrollYProgress } = useScroll({ target: lineRef, offset: ["start 60%", "end 60%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  // The train rides the front of the maize fill.
  // --th is the train's height, so it stays on the line from the first stop to the last.
  // It moves with a transform, not `top`: changing `top` re-lays out the page on every scroll frame, which lags on phones.
  const travel = useMotionValue(0);
  const trainY = useTransform(() => travel.get() * (reduce ? 1 : Math.min(1, Math.max(0, fill.get()))));
  // Once the train reaches the "Closed rush" marker it takes off as a plane.
  const closedRef = useRef<HTMLLIElement>(null);
  const takeoff = useRef(1);
  const [flying, setFlying] = useState(false);
  // At the end of the line the plane flies off the page; scrolling back up lands it.
  const [arrived, setArrived] = useState(false);
  useLayoutEffect(() => {
    const measure = () => {
      const line = lineRef.current, li = closedRef.current;
      if (!line || !li) return;
      const th = parseFloat(getComputedStyle(line).getPropertyValue("--th")) * 16 || 44;
      travel.set(Math.max(0, line.offsetHeight - th));
      const mid = li.offsetTop + li.offsetHeight / 2;
      takeoff.current = (mid - th / 2) / Math.max(1, line.offsetHeight - th);
      setFlying(fill.get() >= takeoff.current);
      setArrived(fill.get() >= 0.985);
    };
    // Re-measure whenever the line's height changes (fonts and cards settling, window resizes).
    const ro = new ResizeObserver(measure);
    if (lineRef.current) ro.observe(lineRef.current);
    return () => ro.disconnect();
  }, [fill, travel]);
  useMotionValueEvent(fill, "change", (v) => {
    setFlying(v >= takeoff.current);
    setArrived(v >= 0.985);
  });
  const gone = flying && arrived;

  const rows: ({ kind: "phase"; label: string } | { kind: "event"; e: RushEvent; idx: number })[] = [
    { kind: "phase", label: "Open rush" },
    ...open.map((e, i) => ({ kind: "event" as const, e, idx: i })),
    { kind: "phase", label: "Closed rush" },
    ...closed.map((e, i) => ({ kind: "event" as const, e, idx: open.length + i })),
  ];
  let side = 0;
  // Counts the undated cards, so each gets the next machine in turn.
  let undated = 0;

  return (
    <div className="relative">
      <div ref={lineRef} className="relative pb-10 [--th:2.75rem] lg:[--th:3.5rem]">
      <div aria-hidden className="absolute bottom-0 left-[22px] top-0 w-1 -translate-x-1/2 rounded bg-line lg:left-1/2" />
      <motion.div aria-hidden className="absolute left-[22px] top-0 w-1 origin-top -translate-x-1/2 rounded bg-maize lg:left-1/2" style={{ height: "100%", scaleY: reduce ? 1 : fill }} />
      <motion.div aria-hidden className="absolute left-[22px] top-0 z-10 -translate-x-1/2 text-maize will-change-transform lg:left-1/2 lg:drop-shadow-[0_0_10px_rgba(255,203,5,.6)]" style={{ y: trainY }}>
        <motion.div
          animate={gone && !reduce ? { x: "60vw", y: "45vh", rotate: -55, scale: 1.8, opacity: 0 } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
          transition={gone ? { duration: 1.4, ease: [0.5, 0, 0.75, 0], opacity: { delay: 1, duration: 0.4 } } : { type: "spring", stiffness: 200, damping: 24 }}
        >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={reduce || flying ? "plane" : "train"}
            initial={{ opacity: 0, scale: 0.4, rotate: -90 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, scale: 0.4, rotate: 90 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            {reduce || flying ? <PlaneIcon className="h-11 w-11 lg:h-14 lg:w-14" /> : <TrainIcon className="h-11 w-11 lg:h-14 lg:w-14" />}
          </motion.div>
        </AnimatePresence>
        </motion.div>
      </motion.div>
      <ol className="relative flex flex-col">
        {rows.map((r, i) => {
          if (r.kind === "phase")
            return (
              <li key={i} ref={r.label === "Closed rush" ? closedRef : undefined} className="flex py-8 pl-12 lg:justify-center lg:pl-0">
                <span className="relative rounded-full border border-line-2 bg-ink px-5 py-2.5 font-mono text-[13px] uppercase tracking-[.06em]">{r.label}</span>
              </li>
            );
          const left = side++ % 2 === 0;
          const n = isHidden(r.e) ? undated++ : 0;
          const state = nextUp === null ? "upcoming" : r.idx === nextUp ? "next" : r.idx < nextUp ? "done" : "upcoming";
          const dot = (
            <span
              className={`relative block rounded-full border-4 ${state === "upcoming" ? "border-line-2 bg-ink" : "border-maize bg-maize"}`}
              style={{ width: state === "next" ? 30 : 20, height: state === "next" ? 30 : 20, boxShadow: state === "next" ? "0 0 0 8px rgba(255,203,5,.2)" : undefined }}
            />
          );
          const date = r.e.date && (
            <span className={`hidden flex-col gap-1 tracking-tight lg:flex ${left ? "" : "items-end text-right"}`}>
              <span className="text-[40px] font-extrabold leading-none tracking-[-0.04em] text-fg">{r.e.date}</span>
              <span className="text-2xl font-bold text-maize">{r.e.time ?? "Time TBA"}</span>
            </span>
          );
          return (
            <li key={i} className={`grid grid-cols-[44px_1fr] items-center gap-4 py-3 lg:grid-cols-[1fr_72px_1fr] lg:gap-0 ${state === "done" ? "opacity-60" : ""}`}>
              <div className="hidden justify-end pr-6 lg:flex">{left ? <EventCard e={r.e} align="left" state={state} n={n} /> : date}</div>
              <div className="flex justify-center">{dot}</div>
              <div className="lg:pl-6">
                <div className="lg:hidden"><EventCard e={r.e} align="right" state={state} n={n} /></div>
                <div className="hidden lg:block">{left ? date : <EventCard e={r.e} align="right" state={state} n={n} />}</div>
              </div>
            </li>
          );
        })}
      </ol>
      </div>
      <div className="flex flex-col gap-3 pb-2 lg:items-center lg:text-center">
        <span className="relative -ml-[6px] flex h-14 w-14 items-center justify-center rounded-2xl bg-maize text-2xl font-black text-ink lg:ml-0" aria-hidden>✓</span>
        <span className="eyebrow pt-2 !text-maize">Final destination</span>
        <span className="display text-[clamp(40px,5vw,72px)]">Decisions released<br />Welcome to URB</span>
      </div>
    </div>
  );
}

/** Types and deletes each word in turn. Starts when it first comes on screen. */
export function Typewriter({ words }: { words: string[] }) {
  const reduce = useReduced();
  const [w, setW] = useState(0);
  const [n, setN] = useState(0);
  const [del, setDel] = useState(false);
  const [seen, setSeen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [reduce]);
  useEffect(() => {
    if (reduce || !seen) return;
    const word = words[w];
    const t = setTimeout(
      () => {
        if (!del && n < word.length) setN(n + 1);
        else if (!del) setDel(true);
        else if (n > 0) setN(n - 1);
        else { setDel(false); setW((w + 1) % words.length); }
      },
      !del && n === word.length ? 2600 : del ? 35 : 60,
    );
    return () => clearTimeout(t);
  }, [w, n, del, words, reduce, seen]);
  if (reduce) return <span className="font-medium text-maize">{words.join(" ")}</span>;
  return (
    <span ref={ref} className="font-medium text-maize" aria-live="off">
      {words[w].slice(0, n)}<span className="caret" aria-hidden />
      <span className="sr-only">{words.join(" ")}</span>
    </span>
  );
}
