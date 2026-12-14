import { useId } from "react";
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

/** One building block: a maize floor with two windows. */
function Block({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect x={x} y={y} width="16" height="9" rx="1" fill="currentColor" />
      <rect x={x + 3} y={y + 3} width="3.5" height="3" rx=".5" fill="var(--color-ink)" fillOpacity="0.8" />
      <rect x={x + 9.5} y={y + 3} width="3.5" height="3" rx=".5" fill="var(--color-ink)" fillOpacity="0.8" />
    </g>
  );
}

/** Side view of a tower crane building a four-floor block: the trolley picks a block off the pile, carries it over,
    and lowers it onto the stack, then the finished building clears and it starts again (timing in globals.css, .cz-*). */
function CraneSite({ className, style }: { className?: string; style?: React.CSSProperties }) {
  // Each crane needs its own clip id: the card is rendered twice (mobile and desktop), and a clip inside the hidden copy would not apply.
  const clip = `cz-clip${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 200 64" className={className} style={style} fill="none" overflow="visible" aria-hidden>
      <defs><clipPath id={clip}><rect x="-200" y="11" width="600" height="60" /></clipPath></defs>
      <rect x="0" y="58" width="200" height="1.5" rx=".75" fill="currentColor" fillOpacity="0.45" />
      {/* Supply pile */}
      <Block x={3} y={49} /><Block x={6} y={40} />
      {/* The building, one floor at a time */}
      {[0, 1, 2, 3].map((i) => <g key={i} className={`cz-floor cz-floor-${i}`}><Block x={122} y={49 - 9 * i} /></g>)}
      {/* Crane: lattice mast, jib with counterweight, cab and tie lines */}
      <rect x="157" y="7" width="6" height="51" fill="currentColor" fillOpacity="0.9" />
      <path d="M157 14L163 21M163 21L157 28M157 28L163 35M163 35L157 42M157 42L163 49M163 49L157 56" stroke="var(--color-ink)" strokeOpacity="0.7" strokeWidth="1.2" />
      <path d="M160 0L156.5 6H163.5Z" fill="currentColor" />
      <path d="M160 1L14 6.5M160 1L176 7" stroke="currentColor" strokeOpacity="0.6" strokeWidth=".8" />
      <rect x="12" y="6" width="166" height="3" rx="1" fill="currentColor" />
      <rect x="168" y="9" width="10" height="7" rx="1" fill="currentColor" fillOpacity="0.75" />
      <rect x="151" y="10" width="7" height="7" rx="1.5" fill="currentColor" />
      <rect x="152.5" y="11.5" width="3" height="3" rx=".5" fill="var(--color-ink)" fillOpacity="0.8" />
      {/* Trolley, cable, hook and the block it's carrying */}
      <g className="cz-trolley">
        <rect x="26" y="8.5" width="8" height="3" rx="1" fill="currentColor" />
        <g clipPath={`url(#${clip})`}>
          <g className="cz-hoist">
            <rect x="29.5" y="-40" width="1" height="86" fill="currentColor" fillOpacity="0.8" />
            <path d="M27 46H33L31.5 48.5H28.5Z" fill="currentColor" />
            <g className="cz-carry"><Block x={22} y={49} /></g>
          </g>
        </g>
      </g>
    </svg>
  );
}

/** Bulldozer pushes dirt to the right; the pile it leaves grows over three pushes, then clears. */
function DozerSite({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 64" className={className} style={style} fill="none" overflow="visible" aria-hidden>
      <rect x="0" y="58" width="200" height="1.5" rx=".75" fill="currentColor" fillOpacity="0.45" />
      <path className="cz-a cz-dz-pile" d="M150 58Q167 36 190 58Z" fill="currentColor" fillOpacity="0.45" />
      <g className="cz-a cz-dz-move">
        <path className="cz-a cz-dz-load" d="M45 58Q52 46 62 58Z" fill="currentColor" fillOpacity="0.45" />
        <rect x="2" y="48" width="38" height="10" rx="5" fill="currentColor" fillOpacity="0.6" />
        {[7, 14, 21, 28, 35].map((x) => <circle key={x} cx={x} cy="53" r="2.4" fill="var(--color-ink)" fillOpacity="0.7" />)}
        <rect x="6" y="35" width="28" height="13" rx="2" fill="currentColor" />
        <rect x="10" y="23" width="14" height="12" rx="2" fill="currentColor" />
        <rect x="12.5" y="25.5" width="9" height="6" rx="1" fill="var(--color-ink)" fillOpacity="0.8" />
        <rect x="27" y="27" width="2.4" height="8" rx="1" fill="currentColor" />
        <rect x="33" y="43" width="8" height="3" rx="1" fill="currentColor" />
        <path d="M40 35Q47 46 45 58H40Z" fill="currentColor" />
      </g>
    </svg>
  );
}

/** Road roller drives along and leaves smooth pavement behind it, then the strip clears and it backs up to start over. */
function RollerSite({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 200 64" className={className} style={style} fill="none" overflow="visible" aria-hidden>
      {Array.from({ length: 33 }, (_, i) => <rect key={i} x={4 + i * 6} y="56.5" width="2.5" height="1.5" rx=".75" fill="currentColor" fillOpacity="0.35" />)}
      <rect className="cz-a cz-rl-pave" x="2" y="55" width="168" height="4" rx="1" fill="currentColor" fillOpacity="0.75" />
      <g className="cz-a cz-rl-move">
        <circle cx="9" cy="51" r="6" fill="currentColor" />
        <circle cx="9" cy="51" r="2.4" fill="var(--color-ink)" fillOpacity="0.7" />
        <rect x="3" y="37" width="26" height="12" rx="2" fill="currentColor" />
        <rect x="9" y="26" width="2" height="11" fill="currentColor" />
        <rect x="5" y="24" width="16" height="2.5" rx="1" fill="currentColor" />
        <rect x="14" y="30" width="6" height="7" rx="1" fill="currentColor" fillOpacity="0.7" />
        <rect x="27" y="40" width="7" height="4" fill="currentColor" />
        <circle cx="39" cy="49" r="9" fill="currentColor" />
        <circle cx="39" cy="49" r="6" fill="var(--color-ink)" fillOpacity="0.55" />
        <circle cx="39" cy="49" r="2" fill="currentColor" />
      </g>
    </svg>
  );
}

/** Cement mixer: the drum turns and concrete pours down the chute until the foundation form is full. */
function MixerSite({ className, style }: { className?: string; style?: React.CSSProperties }) {
  const drum = `cz-drum${useId().replace(/:/g, "")}`;
  return (
    <svg viewBox="0 0 200 64" className={className} style={style} fill="none" overflow="visible" aria-hidden>
      <defs><clipPath id={drum}><ellipse cx="138" cy="35" rx="29" ry="11.5" transform="rotate(-10 138 35)" /></clipPath></defs>
      <rect x="0" y="58" width="200" height="1.5" rx=".75" fill="currentColor" fillOpacity="0.45" />
      {/* Foundation form, filling up */}
      <rect x="56" y="45" width="40" height="13" rx="1" stroke="currentColor" strokeOpacity="0.8" strokeWidth="1.5" />
      <rect className="cz-a cz-mx-fill" x="57.5" y="46.5" width="37" height="11.5" fill="currentColor" fillOpacity="0.6" />
      {/* Concrete falling from the chute */}
      <g className="cz-a cz-mx-pour">
        {[0, 1, 2].map((i) => <circle key={i} className="cz-a cz-mx-drop" cx="93" cy="45" r="1.6" fill="currentColor" style={{ animationDelay: `calc(var(--cz-delay, 0s) - ${i * 0.3}s)` }} />)}
      </g>
      <path d="M108 40L95 44.5L96 46.5L109 43Z" fill="currentColor" />
      {/* Truck: chassis, wheels, cab facing right */}
      <rect x="104" y="47" width="72" height="5" rx="1" fill="currentColor" fillOpacity="0.8" />
      {[116, 132, 180].map((x) => <g key={x}><circle cx={x} cy="53" r="5" fill="currentColor" /><circle cx={x} cy="53" r="2" fill="var(--color-ink)" fillOpacity="0.7" /></g>)}
      <path d="M170 31H186L192 41V52H170Z" fill="currentColor" />
      <path d="M175 34H185L189 41H175Z" fill="var(--color-ink)" fillOpacity="0.8" />
      {/* Drum with turning stripes */}
      <ellipse cx="138" cy="35" rx="29" ry="11.5" transform="rotate(-10 138 35)" fill="currentColor" />
      <g clipPath={`url(#${drum})`}>
        <g className="cz-a cz-mx-turn">
          {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${92 + i * 9} 52L${100 + i * 9} 18H${104 + i * 9}L${96 + i * 9} 52Z`} fill="var(--color-ink)" fillOpacity="0.45" />)}
        </g>
      </g>
      <rect x="160" y="40" width="10" height="7" fill="currentColor" />
    </svg>
  );
}

const scenes = [CraneSite, DozerSite, RollerSite, MixerSite];

/** Little work site along the bottom of a rush card that has no date yet: cones at one end and, at the other, one of four
    crews at work (crane, bulldozer, roller, cement mixer). `seed` picks the crew, mirrors some of them, and offsets the
    timing so neighbouring cards don't move in step. Timing lives in globals.css (.cz-*). */
export function CardWorkSite({ seed }: { seed: number }) {
  const Scene = scenes[seed % scenes.length];
  const flip = Math.floor(seed / scenes.length) % 2 === 1;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 block h-[76px] border-t border-line-2 bg-ink/70 text-maize">
      <span className={`absolute bottom-3 flex gap-2 ${flip ? "right-4" : "left-4"}`}><Cone className="h-4 w-4" /><Cone className="h-4 w-4" /></span>
      <Scene
        className={`absolute bottom-1.5 h-16 w-[200px] ${flip ? "left-3 -scale-x-100" : "right-3"}`}
        style={{ ["--cz-delay" as string]: `-${((seed * 3.7) % 14.5).toFixed(1)}s` }}
      />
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
