import type { Metadata } from "next";
import Link from "@/components/Lnk";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

// Shown for any address that doesn't exist (exported as 404.html).
export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[78vh] max-w-[1280px] flex-col items-center justify-center gap-6 px-4 pb-20 pt-40 text-center sm:px-8">
      <span className="eyebrow !text-maize">404 · Off the map</span>
      <h1 className="display text-[clamp(64px,10vw,150px)] !leading-[.86]">
        This block isn&apos;t built yet
      </h1>
      <p className="max-w-[520px] text-lg leading-relaxed text-sub">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-maize">Back home →</Link>
        <Link href="/projects/" className="btn btn-ghost">See our work</Link>
        <Link href="/join/" className="btn btn-ghost">Join URB</Link>
      </div>
    </section>
  );
}
