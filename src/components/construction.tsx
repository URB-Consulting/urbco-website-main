"use client";

import { useId, useRef } from "react";
import { useInView } from "motion/react";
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

// ---------- Rush cards with no date yet ----------
// One of five machines holds the card's "Details coming soon" sign: a crane hangs it from its hook, a forklift
// raises it, a flatbed drives it in and parks, a digger lifts it on its arm, or a drone flies it in.
// All but the crane start when the card scrolls into view, then hold for most of a slow cycle before going again; the crane's sign sways gently. Timing lives in globals.css (.uc-*).

const sign = "whitespace-nowrap rounded-full border border-maize/60 bg-ink px-3 py-1.5 font-mono text-[11px] uppercase tracking-[.06em] text-fg";
const Sign = ({ className = "" }: { className?: string }) => <span className={`${sign} ${className}`}>Details coming soon</span>;
const Ground = () => <span aria-hidden className="absolute inset-x-0 bottom-[10px] h-px bg-maize/40" />;

/** Tower crane: the jib runs along the top of the card, the mast stands at one side, and the sign hangs from the hook. */
function CraneScene({ flip }: { flip: boolean }) {
  // Pattern ids must be unique: each card renders twice (phone and desktop), and a pattern inside the hidden copy would not paint.
  const id = useId().replace(/:/g, "");
  // Positions on the mast's side, written out in full so Tailwind finds them.
  const at = flip ? { weight: "left-4", mast: "left-[42px]", peak: "left-[41px]", cab: "left-[54px]" } : { weight: "right-4", mast: "right-[42px]", peak: "right-[41px]", cab: "right-[54px]" };
  return (
    <>
      <Ground />
      {/* Jib: a lattice beam inset from the card's edges, with the counterweight on the mast's short end. */}
      <svg aria-hidden className="absolute inset-x-4 top-[14px] h-[8px] w-[calc(100%-2rem)]">
        <defs>
          <pattern id={`jib${id}`} width="16" height="8" patternUnits="userSpaceOnUse">
            <rect width="16" height="8" fill="var(--color-maize)" />
            <path d="M0 1.5L8 6.5L16 1.5" stroke="var(--color-ink)" strokeOpacity=".75" strokeWidth="1.3" fill="none" />
          </pattern>
        </defs>
        <rect width="100%" height="8" rx="2" fill={`url(#jib${id})`} />
      </svg>
      <span aria-hidden className={`absolute top-[22px] h-[14px] w-[18px] rounded-b-[3px] bg-maize/75 [background-image:repeating-linear-gradient(90deg,transparent_0_5px,rgba(10,12,16,.45)_5px_6px)] ${at.weight}`} />
      {/* Mast, from the ground up through the jib, with a peak and tie lines above it. */}
      <svg aria-hidden className={`absolute top-[8px] h-[calc(100%-18px)] w-[10px] ${at.mast}`}>
        <defs>
          <pattern id={`mast${id}`} width="10" height="12" patternUnits="userSpaceOnUse">
            <rect width="10" height="12" fill="var(--color-maize)" fillOpacity=".9" />
            <path d="M2 0L8 6L2 12" stroke="var(--color-ink)" strokeOpacity=".75" strokeWidth="1.2" fill="none" />
          </pattern>
        </defs>
        <rect width="10" height="100%" fill={`url(#mast${id})`} />
      </svg>
      <span aria-hidden className={`absolute top-[3px] h-0 w-0 border-x-[6px] border-b-[11px] border-x-transparent border-b-maize ${at.peak}`} />
      {/* Cab just under the jib, on the working side of the mast. */}
      <span aria-hidden className={`absolute top-[22px] flex h-[13px] w-[14px] items-center justify-center rounded-[3px] bg-maize ${at.cab}`}>
        <span className="h-[6px] w-[7px] rounded-[1px] bg-ink/80" />
      </span>
      {/* Trolley, cable, hook block and the sign, swaying a little. The sign hangs a bit below the middle of the card. */}
      <span className="absolute left-1/2 top-[20px] flex h-[calc(58%-20px)] -translate-x-1/2 flex-col items-center">
        <span aria-hidden className="h-[5px] w-5 rounded-sm bg-maize" />
        <span className="uc-sway flex flex-1 flex-col items-center">
          <span aria-hidden className="flex w-[5px] flex-1 justify-between"><span className="w-px bg-maize/90" /><span className="w-px bg-maize/90" /></span>
          <span aria-hidden className="flex h-[9px] w-[14px] items-center justify-center rounded-[2px] bg-maize"><span className="h-[3px] w-[3px] rounded-full bg-ink/80" /></span>
          <span aria-hidden className="h-[7px] w-[9px] rounded-b-full border-2 border-t-0 border-maize" />
          <Sign className="-mt-px" />
        </span>
      </span>
    </>
  );
}

/** Forklift seen from the side, facing right; the forks are drawn separately so they can rise. */
function Forklift({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 84" className={className} fill="none" aria-hidden>
      <rect x="2" y="40" width="16" height="26" rx="4" fill="currentColor" fillOpacity=".75" />
      <rect x="12" y="44" width="64" height="22" rx="3" fill="currentColor" />
      <path d="M22 44V13H56L66 44" stroke="currentColor" strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="18" y="9" width="42" height="5" rx="2" fill="currentColor" />
      <rect x="28" y="34" width="12" height="10" rx="2" fill="currentColor" fillOpacity=".6" />
      <rect x="31" y="25" width="10" height="12" rx="3" fill="currentColor" fillOpacity=".9" />
      <circle cx="36" cy="20" r="4" fill="currentColor" fillOpacity=".9" />
      <path d="M50 44L56 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="76" y="48" width="8" height="8" fill="currentColor" />
      <rect x="84" y="2" width="5" height="78" rx="1" fill="currentColor" />
      <rect x="90" y="2" width="3" height="78" rx="1" fill="currentColor" fillOpacity=".6" />
      {[26, 64].map((x) => <g key={x}><circle cx={x} cy="70" r="11" fill="currentColor" /><circle cx={x} cy="70" r="4.5" fill="var(--color-ink)" fillOpacity=".75" /></g>)}
    </svg>
  );
}

function ForkliftScene({ flip }: { flip: boolean }) {
  return (
    <>
      <Ground />
      <span className={`absolute bottom-[10px] left-1/2 flex -translate-x-1/2 items-end ${flip ? "flex-row-reverse" : ""}`}>
        <Forklift className={`h-[66px] w-[76px] sm:h-[84px] sm:w-[96px] ${flip ? "-scale-x-100" : ""}`} />
        <span className="uc-lift relative mb-[6px] block h-[5px] w-[150px] [--lift:-40px] sm:w-[170px] sm:[--lift:-54px]">
          <span aria-hidden className={`absolute bottom-0 h-8 w-[5px] rounded-sm bg-maize ${flip ? "right-0" : "left-0"}`} />
          <span aria-hidden className="absolute inset-0 rounded-sm bg-maize" />
          <Sign className={`absolute bottom-[5px] ${flip ? "right-2" : "left-2"}`} />
        </span>
      </span>
    </>
  );
}

/** Flatbed truck seen from the side, facing right, with a beacon on the cab. */
function Flatbed({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 64" className={className} fill="none" aria-hidden>
      <rect x="4" y="36" width="160" height="7" rx="2" fill="currentColor" />
      <rect x="159" y="20" width="5" height="16" rx="1" fill="currentColor" />
      <rect x="4" y="43" width="174" height="5" fill="currentColor" fillOpacity=".7" />
      <path d="M166 16H192L210 33V50H166Z" fill="currentColor" />
      <path d="M172 20H190L202 33H172Z" fill="var(--color-ink)" fillOpacity=".8" />
      <rect x="208" y="38" width="4" height="5" rx="1" fill="currentColor" />
      <circle className="uc-blink" cx="178" cy="13" r="3" fill="currentColor" />
      {[32, 58, 188].map((x) => (
        <g key={x} className="uc-wheel">
          <circle cx={x} cy="52" r="9" fill="currentColor" />
          <circle cx={x} cy="52" r="5.5" fill="var(--color-ink)" fillOpacity=".75" />
          <path d={`M${x - 5.5} 52H${x + 5.5}M${x} 46.5V57.5`} stroke="currentColor" strokeWidth="1.6" />
          <circle cx={x} cy="52" r="1.8" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
}

function TruckScene({ flip }: { flip: boolean }) {
  return (
    <>
      <Ground />
      <span className={`uc-truck absolute bottom-[7px] block h-16 w-[220px] ${flip ? "uc-from-right" : ""}`}>
        <Flatbed className={`h-16 w-[220px] ${flip ? "-scale-x-100" : ""}`} />
        <Sign className={`absolute bottom-[28px] ${flip ? "right-[10px]" : "left-[10px]"}`} />
      </span>
    </>
  );
}

/** Digger (excavator) seen from the side, facing right: tracks, house and cab. The arm is drawn separately so it can lift. */
function DiggerBody({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 62" className={className} fill="none" aria-hidden>
      <rect x="2" y="44" width="80" height="17" rx="8.5" fill="currentColor" fillOpacity=".6" />
      {[11, 26, 41, 56, 71].map((x) => <circle key={x} cx={x} cy="52.5" r="4" fill="var(--color-ink)" fillOpacity=".7" />)}
      <rect x="2" y="22" width="16" height="18" rx="3" fill="currentColor" fillOpacity=".75" />
      <rect x="8" y="26" width="66" height="18" rx="3" fill="currentColor" />
      <rect x="40" y="4" width="28" height="22" rx="3" fill="currentColor" />
      <rect x="50" y="8" width="14" height="13" rx="1.5" fill="var(--color-ink)" fillOpacity=".8" />
      <rect x="44" y="8" width="3" height="13" rx="1" fill="var(--color-ink)" fillOpacity=".45" />
    </svg>
  );
}

/** Boom, stick and bucket. The boom's pivot is at (6, 100); the sign hangs from the bucket at (151, 80). */
function DiggerArm({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 170 110" className={className} fill="none" aria-hidden>
      <path d="M20 104L72 50" stroke="currentColor" strokeOpacity=".6" strokeWidth="4" strokeLinecap="round" />
      <path d="M6 100L98 14" stroke="currentColor" strokeWidth="10" strokeLinecap="round" />
      <path d="M98 14L150 62" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
      <path d="M112 16L140 44" stroke="currentColor" strokeOpacity=".6" strokeWidth="3" strokeLinecap="round" />
      <circle cx="6" cy="100" r="3" fill="var(--color-ink)" fillOpacity=".7" />
      <circle cx="98" cy="14" r="3" fill="var(--color-ink)" fillOpacity=".7" />
      <path d="M143 57L161 60L159 75Q151 83 142 75Z" fill="currentColor" />
      {[145, 150, 155].map((x) => <rect key={x} x={x} y="77" width="2.4" height="4" rx="1" fill="currentColor" />)}
    </svg>
  );
}

/** The digger raises the sign, hung from its bucket by a short chain, and the sign stays level as the arm turns. */
function DiggerScene({ flip }: { flip: boolean }) {
  return (
    <>
      <Ground />
      <span className={`absolute bottom-[10px] left-1/2 block h-[150px] w-[248px] -translate-x-1/2 ${flip ? "-scale-x-100" : ""}`}>
        <DiggerBody className="absolute bottom-0 left-0 h-[62px] w-[100px]" />
        <span className="uc-dig absolute left-[66px] top-[18px] block h-[110px] w-[170px] origin-[6px_100px]">
          <DiggerArm className="h-[110px] w-[170px]" />
          <span className="uc-level absolute left-[151px] top-[79px] block origin-top-left">
            <span aria-hidden className="absolute left-0 top-0 block h-3 w-px bg-maize/90" />
            <Sign className={`absolute right-[-30px] top-3 ${flip ? "-scale-x-100" : ""}`} />
          </span>
        </span>
      </span>
    </>
  );
}

/** Delivery drone seen from the front: four rotors (the back pair fainter), a camera, and landing legs. */
function Drone({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 176 56" className={className} fill="none" aria-hidden>
      <g fillOpacity=".5" fill="currentColor">
        {[52, 124].map((x) => <g key={x}><rect className="uc-rotor" x={x - 20} y="6" width="40" height="2.5" rx="1.25" /><rect x={x - 2} y="7" width="4" height="12" rx="1" /></g>)}
      </g>
      <path d="M26 20L72 28M150 20L104 28" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
      {[26, 150].map((x) => (
        <g key={x} fill="currentColor">
          <rect className="uc-rotor" x={x - 25} y="8" width="50" height="3" rx="1.5" />
          <rect x={x - 1.5} y="9" width="3" height="6" />
          <rect x={x - 5} y="14" width="10" height="12" rx="2.5" />
        </g>
      ))}
      <path d="M70 40L62 54M106 40L114 54M56 54H68M108 54H120" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="64" y="16" width="48" height="26" rx="10" fill="currentColor" />
      <rect x="71" y="21" width="34" height="8" rx="4" fill="var(--color-ink)" fillOpacity=".85" />
      <circle className="uc-blink" cx="98" cy="25" r="1.8" fill="currentColor" />
      <circle cx="88" cy="41" r="6" fill="currentColor" />
      <circle cx="88" cy="41" r="3" fill="var(--color-ink)" fillOpacity=".85" />
    </svg>
  );
}

/** The drone flies in with the sign hanging under it, hovers over its landing pad, then flies on. */
function DroneScene({ flip }: { flip: boolean }) {
  return (
    <>
      <Ground />
      <span aria-hidden className="absolute bottom-[10px] left-1/2 h-[5px] w-24 -translate-x-1/2 rounded-t-sm bg-maize/70" />
      <span className={`uc-fly absolute inset-x-0 top-[16px] flex justify-center ${flip ? "[--side:1]" : "[--side:-1]"}`}>
        <span className="uc-hover flex flex-col items-center">
          <Drone className="h-[56px] w-[176px]" />
          <span aria-hidden className="-mt-[2px] flex h-[22px] w-[52px] justify-between"><span className="w-px bg-maize/90" /><span className="w-px bg-maize/90" /></span>
          <Sign />
        </span>
      </span>
    </>
  );
}

const cardScenes = [CraneScene, ForkliftScene, TruckScene, DiggerScene, DroneScene];

/** The machine and sign over a rush card that has no date yet. `n` counts the undated cards down the line, so
    neighbours get different machines (crane, forklift, truck, digger, drone, then round again), facing alternate ways. */
export function UndatedCardScene({ n }: { n: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  // Starts once the card is well in view, and pauses whenever it is off screen so it costs nothing.
  const seen = useInView(ref, { once: true, amount: 0.6 });
  const visible = useInView(ref);
  const Scene = cardScenes[n % cardScenes.length];
  return (
    <span ref={ref} className={`uc-scene absolute inset-0 z-10 overflow-hidden text-maize ${seen ? "uc-on" : ""} ${visible ? "" : "uc-paused"}`}>
      <Scene flip={(n + Math.floor(n / cardScenes.length)) % 2 === 1} />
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
        <h3 className="display text-[clamp(40px,5.4vw,76px)] !leading-[.9] text-fg">Rush schedule<br />coming soon</h3>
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
