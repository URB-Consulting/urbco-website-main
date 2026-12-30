import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { site } from "@/data/site";
import { closedRush, joinFaq, majors, nextUp, openRush, rushTerm, rushWhen, scheduleOut } from "@/data/rush";
import { CalendarLinks } from "@/components/calendar-links";
import { JumpLink } from "@/components/chrome";
import { PhotoHero } from "@/components/photo-hero";
import { FuzzyText } from "@/components/fuzzy-text";
import { RushLine, Typewriter } from "@/components/join";
import { ConstructionZone } from "@/components/construction";

export const metadata: Metadata = {
  title: "Join: Consulting Club Rush at UMich",
  description: "Rush URB Consulting, the fastest-growing tech consulting club at the University of Michigan. Any major, any year, no experience needed.",
};

export default function JoinPage() {
  return (
    <>
      <PhotoHero photo="join-team" phone={{ height: "76.4vw", text: "56vw" }} alt="An URB project team at their final presentation" className="mb-2">
        <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-6 px-4 pb-4 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-col gap-4 lg:shrink-0">
            <h1 className="display text-[18vw] !leading-[.84] sm:text-[clamp(76px,11vw,144px)] xl:text-[122px]"><FuzzyText text="RUSH URB" /></h1>
            <p className="text-lg leading-relaxed text-[#d5d9e0] sm:text-xl">Any major, any year, no consulting experience needed.</p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="text-lg font-semibold leading-relaxed">
              <h2 className="pb-1 text-2xl font-extrabold leading-tight tracking-[-0.03em]">{site.recruitingTerm} Rush</h2>
              {!site.applicationsOpen && <p className="text-maize">Applications open {site.applicationsOpenOn ?? rushWhen}</p>}
              {scheduleOut && <p>{site.applicationsOpen ? "Applications due" : "Due"} {site.applicationDeadline ? `${site.applicationDeadline}, 11:59pm` : "date TBA"}</p>}
            </div>
            <div className="flex flex-wrap gap-2 sm:gap-3 xl:flex-nowrap">
              {site.applicationsOpen && <Link href={site.applyUrl} className="btn btn-maize">Apply now →</Link>}
              {!site.applicationsOpen && <a href={site.interestFormUrl} target="_blank" rel="noreferrer" className="btn btn-maize">Interest form →</a>}
              {scheduleOut && (
                <details className="group relative z-20 w-fit max-sm:order-last">
                  <summary className="btn cursor-pointer list-none border border-line-2 bg-panel text-fg transition-colors hover:border-maize [&::-webkit-details-marker]:hidden">
                    Subscribe to Calendar <span aria-hidden className="text-maize transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <div className="absolute left-0 top-full mt-2 flex w-[260px] flex-col overflow-hidden rounded-2xl border border-line-2 bg-panel lg:left-auto lg:right-0 xl:left-0 xl:right-auto">
                    <CalendarLinks />
                  </div>
                </details>
              )}
              <JumpLink to="questions" className="btn btn-ghost max-sm:px-5">Questions ↓</JumpLink>
            </div>
            <p className="text-[#d5d9e0]">Follow <a href={site.instagram} target="_blank" rel="noreferrer" className="font-semibold text-maize underline-offset-4 hover:underline">@urb.consulting</a> on Instagram for live updates</p>
          </div>
        </div>
      </PhotoHero>

      <section className="mx-auto max-w-[1100px] px-4 pb-28 sm:px-8">
        {scheduleOut ? <RushLine open={openRush} closed={closedRush} nextUp={nextUp} /> : <ConstructionZone when={rushTerm} />}
      </section>

      <section className="border-t border-line bg-[#0a0c10]">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-4 py-24 sm:px-8">
          <h2 className="display max-w-[1000px] text-[clamp(36px,4.6vw,64px)] !leading-[.95]">
            No urban tech background needed
          </h2>
          <p className="max-w-[760px] text-lg leading-relaxed text-sub">
            New members get training in research, communication and building decks before and during their first project.
          </p>
          {/* The typed part has its own line below lg, with room for the longest major, so nothing moves while it types. */}
          <p className="text-[clamp(22px,2.6vw,32px)] font-medium leading-[1.25] tracking-tight">
            Our members are majoring in <span className="block min-h-[2.5em] sm:min-h-[1.25em] lg:inline"><Typewriter words={majors} /></span>
          </p>
        </div>
      </section>

      <section id="questions" className="outline-none mx-auto max-w-[1280px] px-4 py-24 sm:px-8">
        <h2 className="display pb-8 text-[clamp(40px,5vw,72px)]">Common questions</h2>
        <div className="border-t border-line">
          {joinFaq.map((f) => (
            <details key={f.q} className="faq group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold tracking-[-0.02em] transition-colors hover:text-maize sm:text-2xl">
                {f.q}
                <span aria-hidden className="shrink-0 text-2xl text-maize transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[760px] pb-7 text-lg leading-relaxed text-sub">
                {f.a.split(site.email).flatMap((part, i) => i ? [<a key={i} href={`mailto:${site.email}`} className="text-maize underline-offset-4 hover:underline">{site.email}</a>, part] : [part])}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-lg text-sub">Other questions? Email us at <a href={`mailto:${site.email}`} className="text-maize underline-offset-4 hover:underline">{site.email}</a></p>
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
              {!site.applicationsOpen ? `Applications open ${site.applicationsOpenOn ?? rushWhen}` : scheduleOut && site.applicationDeadline ? `Applications close ${site.applicationDeadline} · 11:59pm` : `Rush is in ${rushWhen} · schedule coming soon`}
            </span>
            <span className="text-[11vw] font-black leading-[.82] tracking-[-0.065em] transition-transform duration-500 group-hover:translate-x-4">{site.applicationsOpen ? "Apply now →" : "Opening soon"}</span>
            {!site.applicationsOpen && <span className="mt-2 text-lg font-semibold sm:text-2xl">Follow @urb.consulting on Instagram for live updates →</span>}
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
