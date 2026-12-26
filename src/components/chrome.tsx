"use client";

import Link from "@/components/Lnk";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { nav, joinLink, site } from "@/data/site";
import { URB_DEPTH, URB_FACE } from "@/data/urbLogo";

let smooth: Lenis | null = null;

export function SmoothScroll() {
  const pathname = usePathname();
  // The Apply page scrolls natively: with the mouse over the embedded form the browser does the scrolling,
  // and Lenis, still easing from the last wheel turn, would pull the page back.
  const native = /\/apply\/?$/.test(pathname ?? "");
  useEffect(() => {
    if (native || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
    smooth = lenis;
    let id = 0;
    const raf = (t: number) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); smooth = null; };
  }, [native]);
  // Lenis keeps its scroll position across page changes, so a new page would open partway down.
  // Start each page at the top, unless the link points at a section (#hash).
  useEffect(() => {
    if (window.location.hash) return;
    smooth?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

/**
 * Scrolls to an element, leaving room for the top bar. Goes through Lenis when it's running,
 * so a jump started while the page is still easing from a wheel scroll isn't pulled back.
 */
export function scrollToElement(el: HTMLElement | null, offset = 96) {
  if (!el) return;
  // Lenis already honors the element's scroll-margin-top, so only add what's left.
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  if (smooth) { smooth.scrollTo(el, { offset: -(offset - margin), duration: 1.1, force: true }); return; }
  window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "auto" });
}

/**
 * The homepage intro: a slow glide that centres an element on screen. Only runs when Lenis is
 * (it's off for reduced motion). Returns false when it didn't run.
 */
export function glideToCenter(el: HTMLElement, duration = 1.4) {
  if (!smooth) return false;
  const gap = Math.max(0, (window.innerHeight - el.offsetHeight) / 2);
  const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  smooth.scrollTo(el, { offset: -gap, duration, easing: easeInOut });
  return true;
}

/** A button that scrolls to a section of the same page, fast but eased. Instant for reduced motion. */
export function JumpLink({ to, className, children }: { to: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={`#${to}`} className={className} onClick={(e) => {
      const el = document.getElementById(to);
      if (!el || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      // The section's own top padding leaves room for the bar.
      if (smooth) smooth.scrollTo(el, { duration: 0.9, easing: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2), force: true });
      else window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
      // Keyboard users carry on from the section they jumped to.
      el.tabIndex = -1;
      el.focus({ preventScroll: true });
    }}>{children}</a>
  );
}

/** The URB cube: white letter faces with grey depth; turns maize when its link is hovered or focused. */
export function Logo({ size = 44 }: { size?: number }) {
  const layer = (uri: string, cls: string) => (
    <span aria-hidden className={`absolute inset-0 transition-colors duration-200 ${cls}`}
      style={{ WebkitMaskImage: `url("${uri}")`, maskImage: `url("${uri}")`, WebkitMaskSize: "100% 100%", maskSize: "100% 100%" }} />
  );
  return (
    <span className="relative block" style={{ width: size, height: size }}>
      {layer(URB_DEPTH, "bg-[#4a505b] group-hover:bg-[#9a7a00] group-focus-visible:bg-[#9a7a00]")}
      {layer(URB_FACE, "bg-fg group-hover:bg-maize group-focus-visible:bg-maize")}
    </span>
  );
}

/*
  One floating bar, centred at the top: [URB cube | Projects · Team · Services | Join →].
  The cube is Home. The bar hides when scrolling down and returns when scrolling up.
*/
export function Nav() {
  const path = usePathname();
  // Phones: the page links live in a menu, so the logo and full name fit in the bar.
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    const onDown = (e: PointerEvent) => { if (!header.current?.contains(e.target as Node)) setOpen(false); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("pointerdown", onDown); };
  }, [open]);

  // Works at the site root and inside the preview's folder: compare the last path segment.
  const seg = (path ?? "/").replace(/index\.html$/, "").replace(/\/$/, "").split("/").pop() ?? "";
  const active = (href: string) => seg === href.replace(/\//g, "");
  const row = "block rounded-xl px-4 py-3.5 text-xl font-bold tracking-[-0.02em] transition-colors hover:bg-line";

  return (
    <header ref={header} className="pointer-events-none fixed inset-x-0 top-0 z-50 flex flex-col items-center px-3 pt-4">
      <nav aria-label="Main" className="pointer-events-auto relative w-full max-w-[460px] rounded-[20px] border border-line-2 bg-[#141821]/95 p-1.5 text-[15px] font-semibold shadow-[0_16px_40px_rgba(0,0,0,.55)] md:w-auto md:max-w-none lg:bg-[#141821]/90 lg:backdrop-blur-md">
        <div className="flex items-center gap-1.5 md:gap-1">
          <Link href="/" aria-label="URB Consulting, home" onClick={() => setOpen(false)} className="group mr-auto flex items-center gap-2 py-1 pl-1 outline-none md:mr-1 md:gap-2.5 md:border-r md:border-line-2 md:pr-4">
            <span className="block md:hidden"><Logo size={32} /></span><span className="hidden md:block"><Logo size={38} /></span>
            <span className="whitespace-nowrap text-[19px] font-extrabold tracking-[-0.035em] text-fg max-[359px]:text-[17px] md:text-xl">URB Consulting</span>
          </Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined}
              className={`hidden rounded-xl px-4 py-2.5 transition-[transform,color,background-color] duration-200 hover:-translate-y-0.5 md:block ${active(n.href) ? "bg-line text-fg" : "text-sub hover:bg-line hover:text-fg"}`}>
              {n.label}
            </Link>
          ))}
          <a href={site.portalUrl} aria-label="Member sign-in" title="Member sign-in"
            className="hidden items-center gap-2 rounded-xl px-3.5 py-2.5 text-sub transition-[transform,color,background-color] duration-200 hover:-translate-y-0.5 hover:bg-line hover:text-fg md:flex">
            <svg viewBox="0 0 20 20" className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="10" cy="6.5" r="3.2" />
              <path d="M3.5 17c.8-3.3 3.4-5.2 6.5-5.2s5.7 1.9 6.5 5.2" />
            </svg>
            <span className="hidden lg:inline">Sign in</span>
          </a>
          <Link href={joinLink.href} aria-current={active(joinLink.href) ? "page" : undefined} onClick={() => setOpen(false)}
            className="whitespace-nowrap rounded-[14px] bg-maize px-5 py-2.5 text-ink transition-colors hover:bg-[#ffd83d] max-[359px]:px-3.5 md:ml-1 md:px-5">
            {/* No arrow on phones: it would point at the menu button beside it. */}
            {joinLink.label}<span className="hidden md:inline"> →</span>
          </Link>
          <button ref={toggle} type="button" aria-expanded={open} aria-controls="site-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 shrink-0 cursor-pointer place-items-center rounded-[14px] bg-line text-fg md:hidden">
            <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
              <path d={open ? "M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5" : "M3 6.5H17M3 13.5H17"} />
            </svg>
          </button>
        </div>
        <div id="site-menu" hidden={!open} className="absolute inset-x-0 top-full mt-2 rounded-[20px] border border-line-2 bg-[#141821] p-1.5 shadow-[0_16px_40px_rgba(0,0,0,.55)] md:!hidden">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={active(n.href) ? "page" : undefined} onClick={() => setOpen(false)} className={`${row} ${active(n.href) ? "bg-line text-fg" : "text-fg"}`}>{n.label}</Link>
          ))}
          <a href={site.portalUrl} className={`${row} text-sub`}>Member sign-in</a>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-10 px-4 py-14 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-3">
          <Link href="/" className="group flex items-center gap-4" aria-label="URB Consulting, home">
            <Logo size={56} />
            <span className="text-2xl font-bold tracking-tight">URB Consulting</span>
          </Link>
          <span className="text-sub">@ The University of Michigan</span>
          <span className="max-w-[420px] text-sm leading-relaxed text-dim">
            Affiliated with the {site.affiliations.slice(0, -1).join(", ")} and {site.affiliations.at(-1)}
          </span>
          <div className="mt-2 flex items-start gap-7">
            {site.affiliationLogos.map((l) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={l.src} src={l.src} alt={l.name} className="h-14 w-auto opacity-90 sm:h-[72px]" />
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-x-14 gap-y-0 text-sm sm:gap-y-3 sm:grid-cols-3">
          {[{ href: "/", label: "Home" }, ...nav, joinLink].map((n) => <Link key={n.href} href={n.href} className="py-2 text-sub hover:text-maize sm:py-0">{n.label}</Link>)}
          <a href={site.instagram} className="py-2 text-sub hover:text-maize sm:py-0" target="_blank" rel="noreferrer">Instagram</a>
          <a href={site.linkedin} className="py-2 text-sub hover:text-maize sm:py-0" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={site.portalUrl} className="py-2 text-sub hover:text-maize sm:py-0">Member sign-in</a>
          <a href={`mailto:${site.email}`} className="py-2 text-sub hover:text-maize sm:py-0">{site.email}</a>
        </div>
      </div>
    </footer>
  );
}
