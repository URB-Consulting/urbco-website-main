import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { site } from "@/data/site";
import { closedRush, joinFaq, majors, nextUp, openRush, rushTerm, rushWhen, scheduleOut } from "@/data/rush";
import { RiseText } from "@/components/basics";
import { RushLine, Typewriter } from "@/components/join";
import { ConstructionZone } from "@/components/construction";

export const metadata: Metadata = {
  title: "Join: Consulting Club Rush at UMich",
  description: "Rush URB Consulting, a tech consulting club at the University of Michigan. Any major, any year, no experience needed.",
};

export default function JoinPage() {
  return (
    <>
      <section className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-4 pb-16 pt-40 text-center sm:px-8">
        <span className="eyebrow !text-maize">{site.recruitingTerm} recruitment</span>
        <h1 className="display text-[clamp(72px,11vw,170px)] !leading-[.84]"><RiseText text="Join URB." accent="URB" /></h1>
        <p className="max-w-[620px] text-lg leading-relaxed text-sub sm:text-xl">UMich&apos;s fastest-growing tech consulting club wants to get to know you! Any major, any year, no experience needed.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {site.applicationsOpen
            ? <Link href={site.applyUrl} className="btn btn-maize">Apply now →</Link>
            : <span className="btn cursor-default border border-maize/40 bg-maize/10 text-maize">Applications open {rushWhen}</span>}
        </div>
        <span className="pt-4 text-lg font-semibold text-fg">{scheduleOut ? `Applications due ${site.applicationDeadline ?? `${rushWhen}, exact date TBD`} · dates may change` : "Schedule coming soon"}</span>
      </section>

      <section className="mx-auto max-w-[1100px] px-4 pb-28 sm:px-8">
        <h2 className="display pb-6 text-center text-[clamp(44px,6vw,88px)]">
          {scheduleOut ? <>All aboard: the <span className="text-maize">{rushTerm} rush line.</span></> : <>{rushTerm} <span className="text-maize">Rush</span></>}
        </h2>
        {scheduleOut ? <RushLine open={openRush} closed={closedRush} nextUp={nextUp} /> : <ConstructionZone when={rushTerm} />}
      </section>

      <section className="border-t border-line bg-[#0a0c10]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-24 sm:px-8">
          <h2 className="display max-w-[1000px] text-[clamp(36px,4.6vw,64px)] !leading-[.95]">
            Not familiar with urban tech? No problem! We look for <span className="text-maize">problem-solvers</span> from a wide variety of majors!
          </h2>
          <p className="max-w-[760px] text-lg leading-relaxed text-sub">
            We value members with unique perspectives, a bias to action, and an ambition to solve problems, regardless of major and level of familiarity with urban tech. We encourage anyone interested to apply!
          </p>
          <p className="text-[clamp(22px,2.6vw,32px)] font-medium tracking-tight">
            Our current members are majoring in <Typewriter words={majors} />
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8">
        <h2 className="display pb-8 text-[clamp(40px,5vw,72px)]">Questions we get.</h2>
        <div className="border-t border-line">
          {joinFaq.map((f) => (
            <details key={f.q} className="faq group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold tracking-[-0.02em] transition-colors hover:text-maize sm:text-2xl">
                {f.q}
                <span aria-hidden className="shrink-0 text-2xl text-maize transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[760px] pb-7 text-lg leading-relaxed text-sub">{f.a}</p>
            </details>
          ))}
        </div>
        {/* The same questions as FAQ markup, so Google and its AI answers can read them directly. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: joinFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            }).replace(/</g, "\\u003c"),
          }}
        />
      </section>

      {(() => {
        const cls = "group block bg-maize px-4 pb-10 pt-16 text-ink sm:px-8";
        const inner = (
          <div className="mx-auto flex max-w-[1360px] flex-col gap-4">
            <span className="font-mono text-[13px] uppercase tracking-[.06em]">
              {!site.applicationsOpen ? `Applications open ${rushWhen} · follow @urb.consulting for the drop` : scheduleOut && site.applicationDeadline ? `Applications close ${site.applicationDeadline} · 11:59pm` : `Rush is in ${rushWhen} · schedule coming soon`}
            </span>
            <span className="text-[11vw] font-black leading-[.82] tracking-[-0.065em] transition-transform duration-500 group-hover:translate-x-4">{site.applicationsOpen ? "Apply now →" : "Opening soon →"}</span>
          </div>
        );
        // Instagram is off-site, so it gets a plain link rather than the site's page Link.
        return site.applicationsOpen
          ? <Link href={site.applyUrl} className={cls}>{inner}</Link>
          : <a href={site.instagram} target="_blank" rel="noreferrer" className={cls}>{inner}</a>;
      })()}
    </>
  );
}
