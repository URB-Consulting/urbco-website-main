"use client";

import { scrollToElement } from "@/components/chrome";
import { useMemo, useState } from "react";
import { Photo } from "./basics";
import { img } from "@/data/site";
import type { Domain, Project } from "@/data/projects";
import type { MapData, Pin } from "@/lib/usmap";

/* ---------- Featured stack: each card sticks and the next slides over it ---------- */
export function FeaturedStack({ items }: { items: Project[] }) {
  return (
    <div className="relative flex flex-col gap-6">
      {items.map((p, i) => (
        <article
          key={p.id}
          id={`featured-${p.id}`}
          className="sticky flex flex-wrap gap-8 rounded-[26px] border border-line-2 bg-panel p-6 shadow-[0_-20px_60px_rgba(0,0,0,.55)] sm:p-10"
          style={{ top: 96 + i * 18 }}
        >
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <div className="flex flex-wrap gap-3">
              
              <span className="eyebrow">{p.domain} · {p.city}</span>
            </div>
            <a href={p.partnerUrl ?? undefined} target="_blank" rel="noreferrer" className="w-fit text-[clamp(44px,5vw,76px)] font-black leading-[.9] tracking-[-0.055em] transition-colors hover:text-maize">{p.partner}{p.partnerUrl && " ↗"}</a>
            <span className="text-2xl font-semibold leading-tight tracking-tight">{p.title}</span>
            <p className="text-[17px] leading-relaxed text-sub">{p.description}</p>
            <div className="flex flex-wrap gap-2">{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
          </div>
          <Photo src={p.image} alt={`${p.partner} deliverable`} label={`${p.partner} · deliverable screenshot`} className="aspect-[16/10] min-w-0 flex-[1.2_1_420px] rounded-2xl border border-line" />
        </article>
      ))}
    </div>
  );
}

/* ---------- Filters + all projects + map, kept in sync ---------- */
export function ProjectExplorer({ projects, domains, map }: { projects: Project[]; domains: Domain[]; map: MapData }) {
  const [domain, setDomain] = useState<Domain | "All">("All");
  const [pinKey, setPinKey] = useState<string | null>(null);
  const [insetCity, setInsetCity] = useState<string | null>(null);

  const pin = map.pins.find((p) => p.key === pinKey) ?? null;
  const cityOk = (p: Project) => (insetCity ? p.city === insetCity : pin ? pin.cities.includes(p.city) : true);
  const domainOk = (p: Project) => domain === "All" || p.domain === domain;
  const shown = projects.filter((p) => domainOk(p) && cityOk(p));
  const countFor = (cities: string[]) => projects.filter((p) => cities.includes(p.city)).length;
  const showInset = !!map.inset && (pin === null || pin.cities.length > 1);

  const chip = (on: boolean) =>
    `min-h-[44px] rounded-full border px-4 text-sm font-medium transition-colors ${on ? "border-fg bg-fg text-ink" : "border-line-2 bg-panel text-fg hover:border-maize"}`;

  // One filter at a time: picking a domain drops the city and picking a city drops the domain,
  // so the number on a button or pin is always how many projects it shows.
  const clear = () => { setPinKey(null); setInsetCity(null); };
  const pickDomain = (d: Domain | "All") => { clear(); setDomain(d); };
  // Picking a city jumps down to the filtered project grid.
  const toGrid = () => requestAnimationFrame(() => scrollToElement(document.getElementById("all")));
  const filterLabel = insetCity ? insetCity.split(",")[0] : pin?.label;

  return (
    <>
      <section className="border-y border-line bg-[#0a0c10]">
        <div className="mx-auto max-w-[1280px] px-4 py-20 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="flex flex-col gap-4">
              <span className="eyebrow !text-maize">Where we&apos;ve worked</span>
              <h2 className="display text-[clamp(44px,6vw,88px)]">The project map.</h2>
            </div>
            <p className="max-w-[380px] text-base leading-relaxed text-sub">Tap a city to see its projects. Pins come from real coordinates, so they line up at every screen size.</p>
          </div>
          <div className="mt-10 grid gap-4 lg:grid-cols-[minmax(0,1fr)_340px]">
            <div className="@container relative w-full overflow-hidden rounded-3xl border border-line bg-panel" style={{ aspectRatio: `${map.w} / ${map.h}` }}>
              <svg viewBox={`0 0 ${map.w} ${map.h}`} className="absolute inset-0 h-full w-full" aria-hidden>
                <path d={map.dots} stroke="#2a303a" strokeWidth={5.2} strokeLinecap="round" />
              </svg>
              {map.pins.map((p) => <MapPin key={p.key} pin={p} n={countFor(p.cities)} on={pinKey === p.key} onPick={() => { setDomain("All"); setInsetCity(null); if (pinKey === p.key) setPinKey(null); else { setPinKey(p.key); toGrid(); } }} />)}
            </div>
            {map.inset && (
              <div className={`flex flex-col gap-4 rounded-3xl border bg-ink p-5 transition-colors ${showInset && (pinKey || insetCity) ? "border-maize" : "border-line"}`}>
                <div className="flex items-center justify-between">
                  <span className="eyebrow !text-maize">{map.inset.label} · zoomed in</span>
                  <span className="eyebrow">{countFor(map.inset.pins.flatMap((p) => p.cities))} projects</span>
                </div>
                <div className="relative w-full overflow-hidden rounded-2xl bg-panel" style={{ aspectRatio: `${map.inset.w} / ${map.inset.h}` }}>
                  <svg viewBox={`0 0 ${map.inset.w} ${map.inset.h}`} className="absolute inset-0 h-full w-full" aria-hidden>
                    <path d={map.inset.dots} stroke="#262b34" strokeWidth={4.4} strokeLinecap="round" />
                  </svg>
                  {map.inset.pins.map((p) => (
                    <MapPin key={p.key} pin={p} small n={countFor(p.cities)} on={insetCity === p.key} onPick={() => { setDomain("All"); setPinKey(null); if (insetCity === p.key) setInsetCity(null); else { setInsetCity(p.key); toGrid(); } }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-sub">
                  {projects.filter((p) => map.inset?.pins.some((q) => q.cities.includes(p.city))).length} of our {projects.length} projects are close to campus. Tap a city to see just those.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
      <section id="all" className="mx-auto max-w-[1280px] scroll-mt-24 px-4 pb-24 pt-20 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="display text-[clamp(44px,6vw,88px)]">Every project.</h2>
          <span className="eyebrow">Filter by domain or tap a city above</span>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by domain">
          {(["All", ...domains] as const).map((d) => (
            <button key={d} className={chip(domain === d && !filterLabel)} aria-pressed={domain === d && !filterLabel} onClick={() => pickDomain(d)}>
              {d} <span className="opacity-55">{d === "All" ? projects.length : projects.filter((p) => p.domain === d).length}</span>
            </button>
          ))}
          {filterLabel && (
            <button onClick={clear} className="min-h-[44px] rounded-full border border-dashed border-maize px-4 text-sm text-maize">
              {filterLabel} ✕
            </button>
          )}
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-live="polite">
          {shown.map((p) => (
            <a
              key={p.id}
              id={p.id}
              href={p.partnerUrl ?? undefined}
              target="_blank"
              rel="noreferrer"
              className="group flex scroll-mt-28 flex-col overflow-hidden rounded-[20px] border border-line bg-panel transition duration-300 hover:-translate-y-1 hover:border-maize target:border-maize"
            >
              <div className="relative flex aspect-[16/9] items-center justify-center border-b border-line bg-[#0a0c10]">
                {p.logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={img(p.logo) ?? undefined} alt={`${p.partner} logo`} className="max-h-[38%] max-w-[52%] object-contain transition-transform duration-300 group-hover:scale-105" />
                ) : (
                  <span className="px-6 text-center text-[30px] font-extrabold tracking-[-0.04em] text-faint transition-colors group-hover:text-maize">{p.partner}</span>
                )}
                <span className="eyebrow absolute left-4 top-3 !text-[10px]">{p.domain}</span>
                <span className="eyebrow absolute right-4 top-3 !text-[10px]">{p.city}</span>
                {p.current && <span className="absolute bottom-3 left-4 rounded-md bg-maize px-2 py-1 font-mono text-[10.5px] uppercase tracking-[.06em] text-ink">{p.current}</span>}
              </div>
              <div className="flex flex-col gap-2.5 p-6">
                <span className="text-xl font-semibold leading-snug tracking-tight">{p.title}</span>
                <span className="text-[15px] leading-relaxed text-sub">{p.description}</span>
                <div className="flex flex-wrap gap-1.5 pt-1">{p.tags.map((t) => <span key={t} className="chip !text-[10.5px]">{t}</span>)}</div>
              </div>
            </a>
          ))}
        </div>
      </section>

    </>
  );
}

// Where a pin's label sits; usmap.ts picks the side that doesn't cover another pin or label.
const LABEL_AT: Record<Pin["side"], string> = {
  below: "top-12",
  above: "bottom-12",
  left: "right-[calc(100%-2px)] top-1/2 -translate-y-1/2",
  right: "left-[calc(100%-2px)] top-1/2 -translate-y-1/2",
};

function MapPin({ pin, n, on, onPick, small }: { pin: Pin; n: number; on: boolean; onPick: () => void; small?: boolean }) {
  const size = useMemo(() => (small ? 28 : n > 3 ? 36 : n > 1 ? 30 : 24), [n, small]);
  return (
    <button
      onClick={() => n && onPick()}
      aria-label={`${pin.label}: ${n} project${n === 1 ? "" : "s"}`}
      aria-pressed={on}
      className="absolute flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center"
      style={{ left: `${pin.x}%`, top: `${pin.y}%`, opacity: n ? 1 : 0.25 }}
    >
      <span className="absolute rounded-full transition-colors" style={{ width: size + 22, height: size + 22, background: on ? "rgba(255,203,5,.28)" : "rgba(242,243,245,.08)" }} />
      <span className="relative flex items-center justify-center rounded-full text-[13px] font-extrabold text-ink transition-colors" style={{ width: size, height: size, background: on ? "var(--color-maize)" : "var(--color-fg)" }}>
        {n || ""}
      </span>
      <span className={`absolute whitespace-nowrap font-mono text-[10px] uppercase tracking-[.05em] ${LABEL_AT[pin.side]} ${on ? "text-maize" : "text-sub"} ${small ? "" : "hidden @min-[720px]:block"}`}>{pin.label}</span>
    </button>
  );
}
