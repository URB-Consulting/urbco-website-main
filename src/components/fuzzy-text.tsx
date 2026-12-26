"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

// How far each row of the letters can shift: a light shake at rest, a stronger glitch on hover or touch. A little calmer than the old rush page.
const REST = 0.165;
const HOVER = 0.58;
const RANGE = 30;
// Milliseconds between shakes: 40 a second.
const EVERY = 25;
// Room either side of the letters, so shifted rows aren't cut off.
const PAD = 12;

/**
 * The glitching title from the old rush page. The real text stays in the page, so it holds the space and
 * search engines and screen readers can read it; the canvas draws over it. Reduced motion shows plain text.
 */
export function FuzzyText({ text }: { text: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const real = useRef<HTMLSpanElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = box.current, cv = canvas.current, ctx = cv?.getContext("2d");
    if (reduce || !el || !cv || !ctx) return;
    const letters = document.createElement("canvas");
    let w = 0, h = 0, dpr = 1, frame = 0, hot = false, visible = false, stopped = false;

    const setup = () => {
      const off = letters.getContext("2d");
      if (!off || !el.offsetWidth) return;
      const css = getComputedStyle(el);
      // Whole numbers only: 125% or 150% display scaling would leave thin gaps between the rows.
      dpr = window.devicePixelRatio > 1 ? 2 : 1;
      w = el.offsetWidth + PAD * 2;
      h = el.offsetHeight;
      for (const c of [letters, cv]) { c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); }
      off.scale(dpr, dpr);
      off.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
      off.fillStyle = css.getPropertyValue("--color-fg") || "#fff";
      const m = off.measureText(text);
      const baseline = (h + m.fontBoundingBoxAscent - m.fontBoundingBoxDescent) / 2;
      // Each letter goes where the page puts it. Not every Safari can space letters on a canvas, and the last one got cut off.
      const node = real.current?.firstChild;
      if (!node) return;
      const range = document.createRange(), left = el.getBoundingClientRect().left;
      for (let i = 0; i < text.length; i++) {
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        off.fillText(text[i], PAD + range.getBoundingClientRect().left - left, baseline);
      }
    };
    let drawn = -EVERY;
    const draw = (now: number) => {
      frame = requestAnimationFrame(draw);
      if (now - drawn < EVERY) return;
      // Keeps the average right on screens that refresh 60 times a second, without catching up after a pause.
      drawn = Math.max(drawn + EVERY, now - EVERY);
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (let y = 0; y < h; y++) {
        const dx = Math.floor((hot ? HOVER : REST) * (Math.random() - 0.5) * RANGE) * dpr;
        ctx.drawImage(letters, 0, y * dpr, cv.width, dpr, dx, y * dpr, cv.width, dpr);
      }
    };
    const enter = () => { hot = true; };
    const leave = () => { hot = false; };

    // Only runs while the title is on screen.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting === visible) return;
      visible = e.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });
    const ro = new ResizeObserver(setup);
    document.fonts.ready.then(() => {
      if (stopped) return;
      setup();
      setOn(true);
      ro.observe(el);
      io.observe(el);
    });
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerdown", enter);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", leave);
    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerdown", enter);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", leave);
      setOn(false);
    };
  }, [text, reduce]);

  return (
    <span ref={box} className="relative inline-block whitespace-nowrap">
      <span ref={real} className={on ? "text-transparent" : ""}>{text}</span>
      <canvas ref={canvas} aria-hidden className={`pointer-events-none absolute top-0 h-full max-w-none ${on ? "" : "hidden"}`} style={{ left: -PAD, width: `calc(100% + ${PAD * 2}px)` }} />
    </span>
  );
}
