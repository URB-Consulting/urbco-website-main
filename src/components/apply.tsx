"use client";

import Link from "@/components/Lnk";
import { useEffect, useRef, useState } from "react";

type TallyWindow = Window & { Tally?: { loadEmbeds: () => void } };
const SCRIPT = "https://tally.so/widgets/embed.js";

/** The Tally application, filled out and submitted without leaving the site.
    Tally's script sizes the frame to the form. When Tally reports a submission, our own thank-you takes its place. */
export function ApplicationForm({ url, background }: { url: string; background: string }) {
  const [loaded, setLoaded] = useState(false);
  const [sent, setSent] = useState(false);
  const top = useRef<HTMLDivElement>(null);
  const formId = url.split("/").pop();

  useEffect(() => {
    const load = () => (window as TallyWindow).Tally?.loadEmbeds();
    if ((window as TallyWindow).Tally) load();
    else {
      let s = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT}"]`);
      if (!s) {
        s = document.createElement("script");
        s.src = SCRIPT;
        document.body.appendChild(s);
      }
      s.addEventListener("load", load);
      return () => s.removeEventListener("load", load);
    }
  }, []);

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== "https://tally.so" || typeof e.data !== "string" || !e.data.includes("Tally.Form")) return;
      try {
        const m = JSON.parse(e.data);
        if (m.payload?.formId !== formId) return;
        // The frame itself loads a few seconds before the form is drawn in it, so wait for the form.
        if (m.event === "Tally.FormLoaded") setLoaded(true);
        if (m.event === "Tally.FormSubmitted") setSent(true);
      } catch {}
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [formId]);

  // The form is long, so bring the thank-you into view.
  useEffect(() => {
    if (sent) top.current?.scrollIntoView({ block: "center" });
  }, [sent]);

  return (
    <div ref={top} aria-live="polite">
      {sent ? (
        <div className="flex flex-col items-start gap-5 rounded-3xl border border-line bg-panel p-8 sm:p-12">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-maize text-2xl font-black text-ink" aria-hidden>✓</span>
          <h2 className="text-4xl font-extrabold tracking-[-0.04em]">Application received</h2>
          <p className="max-w-[520px] text-lg leading-relaxed text-sub">Thanks for applying to URB. Watch your UMich email for next steps.</p>
          <Link href="/join/" className="btn btn-ghost">Back to the rush schedule</Link>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-3xl border border-line p-5 sm:p-10" style={{ background }}>
          {!loaded && <p className="absolute inset-x-0 top-16 text-center text-base text-dim">Loading the application…</p>}
          <iframe
            title="URB Consulting application"
            data-tally-src={`${url.replace("/r/", "/embed/")}?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1`}
            height={1600}
            className="relative block w-full border-0"
          />
        </div>
      )}
      {!sent && (
        <p className="pt-8 text-sub">
          Form not loading? <a href={url} target="_blank" rel="noreferrer" className="font-semibold text-maize underline underline-offset-4">Open the application in a new tab</a>.
        </p>
      )}
    </div>
  );
}
