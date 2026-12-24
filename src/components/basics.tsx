"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { img } from "@/data/site";
import { photoSet } from "@/data/photo";

/** Photo with a grey placeholder when the path is missing or fails to load. */
/**
 * `sizes` is how wide the photo shows on screen, so the browser picks the right copy. `priority` is for a page's top photo.
 */
export function Photo({
  src, alt, label, className = "", style, grayscale, sizes = "(min-width: 1024px) 640px, 100vw", priority,
}: { src: string | null | undefined; alt: string; label?: string; className?: string; style?: CSSProperties; grayscale?: boolean; sizes?: string; priority?: boolean }) {
  // If a WebP copy is missing, use the original; if that fails too, the placeholder.
  const [stage, setStage] = useState<"sized" | "original" | "failed">("sized");
  const ref = useRef<HTMLImageElement>(null);
  const url = img(src);
  const set = photoSet(src);
  const onError = () => setStage((s) => (s === "sized" && set ? "original" : "failed"));
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) onError();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [url]);
  if (!url || stage === "failed") {
    return (
      <div className={`ph ${className}`} style={style} role="img" aria-label={alt}>
        <span className="px-4">{label ?? "Photo"}</span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      ref={ref}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      sizes={set && stage === "sized" ? sizes : undefined}
      srcSet={stage === "sized" ? set : undefined}
      src={url}
      alt={alt}
      onError={onError}
      className={`object-cover ${grayscale ? "grayscale" : ""} ${className}`}
      style={style}
    />
  );
}

/** Inline grey placeholder for text we don't have yet. */
export function Ph({ children, value }: { children?: ReactNode; value?: ReactNode }) {
  if (value !== null && value !== undefined && value !== "") return <>{value}</>;
  return <span className="phtext">{children ?? "TBA"}</span>;
}

/** Fades/slides children in the first time they enter the viewport. */
export function Reveal({ children, className = "", delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "section" | "li" }) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShown(true); io.disconnect(); } }, { rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag
      ref={ref as never}
      className={className}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "none" : "translateY(28px)",
        transition: `opacity .8s cubic-bezier(.2,.7,.1,1) ${delay}ms, transform .8s cubic-bezier(.2,.7,.1,1) ${delay}ms`,
      }}
    >
      {children}
    </Tag>
  );
}

/** Rotating row of grey wordmarks; hover or focus slows it down and turns the name maize. */
export function Marquee({ items, reverse, duration = 60, label }: { items: string[]; reverse?: boolean; duration?: number; label: string }) {
  const doubled = [...items, ...items];
  return (
    <SlowOnHover>
    <div className="marquee-mask" aria-label={label} role="region">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ ["--dur" as string]: `${duration}s` }}>
        {doubled.map((name, i) => (
          <span key={i} tabIndex={i < items.length ? 0 : -1} aria-hidden={i >= items.length} className="wordmark">
            {name}
          </span>
        ))}
      </div>
    </div>
    </SlowOnHover>
  );
}

/** Rotating row of real company logos as grey silhouettes; hover or focus slows it and shows the logo in its real colors. */
export function LogoMarquee({ items, reverse, duration = 60, label }: { items: { name: string; src: string; w: number; h: number; color: string }[]; reverse?: boolean; duration?: number; label: string }) {
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask" aria-label={label} role="region">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ ["--dur" as string]: `${duration}s` }}>
        {doubled.map((l, i) => (
          <span key={i} tabIndex={i < items.length ? 0 : -1} aria-hidden={i >= items.length} className="logomark" title={l.name}>
            <span role="img" aria-label={l.name} className="logomark-img" style={{ width: l.w, height: l.h }}>
              <span aria-hidden className="logomark-mask" style={{ WebkitMaskImage: `url("${img(l.src)}")`, maskImage: `url("${img(l.src)}")` }} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img aria-hidden alt="" src={img(l.color)!} className="logomark-color" decoding="async" loading="lazy" />
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

/** Row of photos sliding across the page; sits inside SlowOnHover so hovering eases it to a crawl. */
/* Speed is set per photo (8s each), so both rows move at the same pace however many photos they hold. */
export function PhotoMarquee({ photos, reverse, secondsPerPhoto = 8, label }: { photos: { src: string; focus?: string }[]; reverse?: boolean; secondsPerPhoto?: number; label: string }) {
  // The track slides by half its length, so each half has to be wider than the screen. Two passes cover very wide monitors.
  const half = [...photos, ...photos];
  const duration = half.length * secondsPerPhoto;
  const doubled = [...half, ...half];
  return (
    <div className="marquee-mask" aria-label={label} role="region">
      <div className={`marquee-track ${reverse ? "reverse" : ""}`} style={{ ["--dur" as string]: `${duration}s` }}>
        {doubled.map((p, i) => (
          <div key={i} aria-hidden={i >= photos.length} className="mr-3 shrink-0">
            <Photo src={p.src} alt={i < photos.length ? "URB members together" : ""} label="" sizes="(min-width: 640px) 347px, 253px" className="aspect-[4/3] h-[190px] w-auto rounded-2xl sm:h-[260px]" style={p.focus ? { objectPosition: p.focus } : undefined} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SectionHead({ eyebrow, title, aside, small, className = "" }: { small?: boolean; eyebrow?: string; title: ReactNode; aside?: ReactNode; className?: string }) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div className="flex flex-col gap-4">
        {eyebrow && <span className="eyebrow !text-maize">{eyebrow}</span>}
        <h2 className={`display ${small ? "text-[clamp(28px,2.8vw,40px)]" : "text-[clamp(44px,6vw,88px)]"}`}>{title}</h2>
      </div>
      {aside}
    </div>
  );
}

/** Splits a headline into words that rise in on load. */
export function RiseText({ text, accent }: { text: string; accent?: string }) {
  const words = text.split(" ");
  return (
    <span className="rise">
      {words.map((w, i) => (
        <span key={i}>
          <span style={{ animationDelay: `${80 + i * 70}ms`, color: accent && w.replace(/[^\w']/g, "") === accent ? "var(--color-maize)" : undefined }}>{w}</span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}

/** Wraps marquee rows: hovering or focusing anywhere inside eases every row down to a crawl instead of stopping. */
export function SlowOnHover({ children, rate = 0.2, className = "" }: { children: ReactNode; rate?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Rows wait until someone scrolls to them, so everyone sees the first items first.
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.classList.add("moving"); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(el);
    let raf = 0, current = 1, target = 1;
    const anims = () => Array.from(el.querySelectorAll<HTMLElement>(".marquee-track")).flatMap((t) => t.getAnimations());
    const tick = () => {
      current += (target - current) * 0.12;
      if (Math.abs(target - current) < 0.005) current = target;
      anims().forEach((a) => { a.playbackRate = current; });
      if (current !== target) raf = requestAnimationFrame(tick);
    };
    const go = (t: number) => { target = t; cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); };
    const slow = () => go(rate), fast = () => { if (!el.contains(document.activeElement)) go(1); };
    const out = (e: FocusEvent) => { if (!el.contains(e.relatedTarget as Node)) go(1); };
    el.addEventListener("pointerenter", slow); el.addEventListener("pointerleave", fast);
    el.addEventListener("focusin", slow); el.addEventListener("focusout", out);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.removeEventListener("pointerenter", slow); el.removeEventListener("pointerleave", fast); el.removeEventListener("focusin", slow); el.removeEventListener("focusout", out); };
  }, [rate]);
  return <div ref={ref} className={`marquee-slow ${className}`}>{children}</div>;
}
