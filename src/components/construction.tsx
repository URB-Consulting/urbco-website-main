import { TrainIcon } from "./join";

// Top-down construction vehicles in the same style as the rush-line train and plane:
// solid maize bodies with ink cut-outs.

/** Excavator: tracks stay put while the cab and arm swing between digging (arm down) and the dirt pile to its right. */
function Excavator({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 84" className={className} fill="none" overflow="visible" aria-hidden>
      {[6, 48].map((x) => (
        <g key={x}>
          <rect x={x} y="12" width="10" height="40" rx="4" fill="currentColor" fillOpacity="0.55" />
          {[17, 23, 29, 35, 41, 47].map((y) => <rect key={y} x={x + 1.5} y={y} width="7" height="1.6" rx=".8" fill="var(--color-ink)" fillOpacity="0.6" />)}
        </g>
      ))}
      <g className="cz-anim cz-swing">
        <rect x="14" y="14" width="36" height="36" rx="6" fill="currentColor" />
        <rect x="17" y="17" width="12" height="14" rx="2" fill="var(--color-ink)" fillOpacity="0.85" />
        {[19, 23, 27].map((y) => <rect key={y} x="35" y={y} width="11" height="1.6" rx=".8" fill="var(--color-ink)" fillOpacity="0.5" />)}
        <rect x="28.5" y="42" width="7" height="28" rx="2" fill="currentColor" />
        <rect x="31" y="44" width="2" height="22" rx="1" fill="var(--color-ink)" fillOpacity="0.5" />
        <circle cx="32" cy="69" r="2.6" fill="var(--color-ink)" fillOpacity="0.7" />
        <path d="M24.5 70H39.5L37.5 79.5C35 82.5 29 82.5 26.5 79.5Z" fill="currentColor" />
        {[27.5, 31, 34.5].map((x) => <rect key={x} x={x} y="80" width="2" height="3.4" rx="1" fill="currentColor" />)}
      </g>
    </svg>
  );
}

/** Dump truck facing right, with a load of dirt in the bed. */
export function DumpTruck({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 88 44" className={className} fill="none" aria-hidden>
      {[10, 30, 66].map((x) => (
        <g key={x} fill="currentColor" fillOpacity="0.55">
          <rect x={x} y="0" width="12" height="5" rx="2" />
          <rect x={x} y="39" width="12" height="5" rx="2" />
        </g>
      ))}
      <rect x="2" y="5" width="56" height="34" rx="3" fill="currentColor" />
      <rect x="6" y="9" width="48" height="26" rx="2" fill="var(--color-ink)" fillOpacity="0.85" />
      {[[17, 20, 6.5], [28, 25, 7.5], [40, 19, 6.5], [47, 28, 4.5], [12, 29, 4]].map(([cx, cy, r]) => (
        <circle key={cx} cx={cx} cy={cy} r={r} fill="currentColor" fillOpacity="0.4" />
      ))}
      <rect x="57" y="17" width="7" height="10" fill="currentColor" />
      <rect x="63" y="6" width="22" height="32" rx="5" fill="currentColor" />
      <rect x="77" y="10" width="4" height="24" rx="1.5" fill="var(--color-ink)" fillOpacity="0.85" />
      <rect x="66.5" y="18" width="3" height="8" rx="1" fill="var(--color-ink)" fillOpacity="0.5" />
    </svg>
  );
}

/** Road roller facing right: ribbed drum up front, seat in the middle. */
export function Roller({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 44" className={className} fill="none" aria-hidden>
      <g fill="currentColor" fillOpacity="0.55">
        <rect x="10" y="2" width="12" height="6" rx="2" />
        <rect x="10" y="36" width="12" height="6" rx="2" />
      </g>
      <rect x="6" y="7" width="46" height="30" rx="6" fill="currentColor" />
      <circle cx="21" cy="22" r="5.5" fill="var(--color-ink)" fillOpacity="0.85" />
      {[15, 19.5, 24, 28.5].map((y) => <rect key={y} x="34" y={y} width="14" height="1.6" rx=".8" fill="var(--color-ink)" fillOpacity="0.5" />)}
      <rect x="51" y="18" width="12" height="8" fill="currentColor" />
      <rect x="61" y="1" width="18" height="42" rx="5" fill="currentColor" />
      {[65, 70, 75].map((x) => <rect key={x} x={x} y="4" width="1.6" height="36" rx=".8" fill="var(--color-ink)" fillOpacity="0.35" />)}
    </svg>
  );
}

/** Traffic cone seen from above. */
export function Cone({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="none" aria-hidden>
      <rect x="1.5" y="1.5" width="17" height="17" rx="3" fill="currentColor" fillOpacity="0.3" />
      <circle cx="10" cy="10" r="6.2" fill="currentColor" />
      <circle cx="10" cy="10" r="3.8" fill="var(--color-ink)" fillOpacity="0.85" />
      <circle cx="10" cy="10" r="1.8" fill="currentColor" />
    </svg>
  );
}

/** Little work site along the bottom of a rush card that has no date yet: cones at one end, a truck or roller working back and forth.
    `seed` picks the vehicle and offsets the timing so neighbouring cards don't move in step. */
export function CardWorkSite({ seed }: { seed: number }) {
  const roller = seed % 2 === 1;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 block h-12 border-t border-line-2 bg-ink/70 text-maize">
      <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed border-line-2" />
      <span className="absolute right-3 top-1/2 flex -translate-y-1/2 gap-2"><Cone className="h-4 w-4" /><Cone className="h-4 w-4" /></span>
      <span className="cz-card absolute top-1/2 -translate-y-1/2" style={{ animationDelay: `-${(seed * 2.3) % 9}s` }}>
        {roller ? <Roller className="h-6 w-[46px]" /> : <DumpTruck className="h-6 w-12" />}
      </span>
    </span>
  );
}

const stripes = "[background-image:repeating-linear-gradient(135deg,var(--color-maize)_0_12px,var(--color-ink)_12px_24px)]";

/** Stands in for the rush line until the schedule is out: the train waits at a barricade while the crew builds the track. */
export function ConstructionZone({ when }: { when: string }) {
  return (
    <div className="relative overflow-hidden rounded-[28px] border border-line bg-panel text-maize">
      <div aria-hidden className="absolute inset-0 opacity-[.35] [background-image:radial-gradient(var(--color-line-2)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden className={`absolute inset-x-0 top-0 h-3 ${stripes}`} />

      {/* The line so far: the train has pulled up to the barricade. */}
      <div aria-hidden className="relative flex flex-col items-center pt-3">
        <div className="h-10 w-1 rounded bg-maize" />
        <TrainIcon className="h-20 w-20 drop-shadow-[0_0_10px_rgba(255,203,5,.6)]" />
        <div className="relative mt-3 flex items-center gap-3">
          <Cone className="h-6 w-6" />
          <span className="relative block h-5 w-[180px] overflow-hidden rounded-md border-2 border-maize sm:w-[240px]">
            <span className={`absolute inset-0 ${stripes}`} />
          </span>
          <Cone className="h-6 w-6" />
          <span className="cz-anim cz-blink absolute -top-2 left-8 h-2.5 w-2.5 rounded-full bg-maize shadow-[0_0_10px_3px_rgba(255,203,5,.7)]" />
          <span className="cz-anim cz-blink absolute -top-2 right-8 h-2.5 w-2.5 rounded-full bg-maize shadow-[0_0_10px_3px_rgba(255,203,5,.7)] [animation-delay:.6s]" />
        </div>
      </div>

      {/* A roller packs down the ground off to the side (wide screens only, so it never covers the words). */}
      <div aria-hidden className="absolute right-[5%] top-14 hidden h-11 w-[300px] lg:block">
        <div className="cz-anim cz-roll absolute top-0"><Roller className="h-11 w-[84px]" /></div>
      </div>
      <div aria-hidden className="absolute left-[7%] top-16 hidden gap-5 lg:flex">
        <Cone className="h-6 w-6" /><Cone className="mt-6 h-6 w-6" /><Cone className="h-6 w-6" />
      </div>

      <div className="relative flex flex-col items-center gap-4 px-6 pb-4 pt-10 text-center">
        <span className="eyebrow !text-maize">Under construction</span>
        <h3 className="display text-[clamp(40px,5.4vw,76px)] !leading-[.9] text-fg">Rush schedule<br /><span className="text-maize">coming soon.</span></h3>
        <p className="max-w-[520px] text-base leading-relaxed text-sub sm:text-lg">
          Our crew is laying the track for {when} rush. Check back soon for the full schedule.
        </p>
      </div>

      {/* The work site: an excavator digs, a dump truck hauls the dirt back and forth. */}
      <div aria-hidden className="relative h-[210px] sm:h-[230px]">
        <div className="absolute left-[6%] top-2 sm:left-[10%]"><Excavator className="h-[92px] w-[70px] sm:h-[110px] sm:w-[84px]" /></div>
        <div className="absolute left-[calc(6%+82px)] top-[34px] sm:left-[calc(10%+100px)] sm:top-[42px]">
          <span className="absolute h-7 w-11 rounded-[50%] bg-maize/35" />
          <span className="absolute left-5 top-2 h-6 w-9 rounded-[50%] bg-maize/25" />
        </div>
        <div className="absolute right-[8%] top-6 flex gap-4 sm:right-[14%]">
          <Cone className="h-5 w-5 sm:h-6 sm:w-6" /><Cone className="mt-5 h-5 w-5 sm:h-6 sm:w-6" />
        </div>
        <div className="absolute inset-x-0 bottom-[30px] flex h-[64px] items-center border-y border-line-2 bg-ink/60">
          <span className="w-full border-t-2 border-dashed border-line-2" />
        </div>
        <div className="cz-anim cz-haul absolute bottom-[40px]"><DumpTruck className="h-10 w-[80px] sm:h-11 sm:w-[88px]" /></div>
      </div>

      <div aria-hidden className={`absolute inset-x-0 bottom-0 h-3 ${stripes}`} />

      <style>{`
        .cz-swing{transform-box:view-box;transform-origin:32px 32px;animation:cz-swing 5s ease-in-out infinite}
        @keyframes cz-swing{0%,15%{transform:rotate(8deg)}45%,62%{transform:rotate(-78deg)}92%,100%{transform:rotate(8deg)}}
        .cz-haul{animation:cz-haul 11s ease-in-out infinite}
        @keyframes cz-haul{0%,10%{left:calc(6% + 150px)}45%,58%{left:calc(94% - 88px)}100%{left:calc(6% + 150px)}}
        .cz-roll{animation:cz-roll 7s ease-in-out infinite}
        @keyframes cz-roll{0%,8%{left:0}50%,58%{left:calc(100% - 84px)}100%{left:0}}
        .cz-blink{animation:cz-blink 1.2s steps(1) infinite}
        @keyframes cz-blink{50%{opacity:.15}}
        @media (prefers-reduced-motion:reduce){.cz-anim{animation:none}.cz-haul{left:calc(94% - 88px)}}
      `}</style>
    </div>
  );
}
