import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { site } from "@/data/site";
import { closedRush, joinFaq, nextUp, openRush, rushFeed, rushTerm, rushWhen, scheduleOut } from "@/data/rush";
import { RiseText } from "@/components/basics";
import { RushLine } from "@/components/join";
import { ConstructionZone } from "@/components/construction";

export const metadata: Metadata = {
  title: "Join: Consulting Club Rush at UMich",
  description: "Rush URB Consulting, a tech consulting club at the University of Michigan. Any major, any year, no experience needed.",
};

export default function JoinPage() {
  return (
    <>
      <section className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-4 pb-16 pt-40 text-center sm:px-8">
        <h1 className="display text-[clamp(72px,11vw,170px)] !leading-[.84]"><RiseText text="Join URB" /></h1>
        <p className="max-w-[620px] text-lg leading-relaxed text-sub sm:text-xl">We recruit at the start of every semester. Any major, any year, no consulting experience needed.</p>
        <div className="flex flex-wrap justify-center gap-3">
          {site.applicationsOpen
            ? <Link href={site.applyUrl} className="btn btn-maize">Apply now →</Link>
            : <span className="btn cursor-default border border-maize/40 bg-maize/10 text-maize">Applications open {site.applicationsOpenOn ?? rushWhen}</span>}
        </div>
        <span className="pt-4 text-lg font-semibold text-fg">{scheduleOut ? `Applications due ${site.applicationDeadline ?? `${rushWhen}, exact date TBA`} · dates may change` : "Schedule coming soon"}</span>
      </section>

      <section className="mx-auto max-w-[1100px] px-4 pb-28 sm:px-8">
        <h2 className="display pb-6 text-center text-[clamp(44px,6vw,88px)]">
          {scheduleOut ? <>{site.recruitingTerm} rush</> : <>{site.recruitingTerm} rush</>}
        </h2>
        {scheduleOut && (
          <details className="group relative z-20 mx-auto mb-4 w-fit">
            <summary className="btn cursor-pointer list-none border border-line-2 bg-panel text-fg transition-colors hover:border-maize [&::-webkit-details-marker]:hidden">
              Subscribe to Calendar <span aria-hidden className="text-maize transition-transform group-open:rotate-45">+</span>
            </summary>
            <div className="absolute left-1/2 top-full mt-2 flex w-[260px] -translate-x-1/2 flex-col overflow-hidden rounded-2xl border border-line-2 bg-panel">
              <a href={rushFeed.google} target="_blank" rel="noreferrer" className="px-5 py-3.5 font-semibold transition-colors hover:text-maize">Google Calendar<span className="block text-sm font-normal text-dim">On a computer only</span></a>
              <a href={rushFeed.webcal} className="border-t border-line px-5 py-3.5 font-semibold transition-colors hover:text-maize">Apple Calendar or Outlook<span className="block text-sm font-normal text-dim">iPhone, Mac, or Outlook on a computer</span></a>
            </div>
          </details>
        )}
        {scheduleOut ? <RushLine open={openRush} closed={closedRush} nextUp={nextUp} /> : <ConstructionZone when={rushTerm} />}
      </section>

      <section className="border-t border-line bg-[#0a0c10]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-24 sm:px-8">
          <h2 className="display max-w-[1000px] text-[clamp(36px,4.6vw,64px)] !leading-[.95]">
            No urban tech background needed
          </h2>
          <p className="max-w-[760px] text-lg leading-relaxed text-sub">
            We look for people who solve problems and follow through. New members get training in research, communication and building decks before and during their first project.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8">
        <h2 className="display pb-8 text-[clamp(40px,5vw,72px)]">Common questions</h2>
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
              {!site.applicationsOpen ? `Applications open ${site.applicationsOpenOn ?? rushWhen} · follow @urb.consulting for the drop` : scheduleOut && site.applicationDeadline ? `Applications close ${site.applicationDeadline} · 11:59pm` : `Rush is in ${rushWhen} · schedule coming soon`}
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
