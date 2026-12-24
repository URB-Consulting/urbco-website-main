import Link from "@/components/Lnk";
import { site } from "@/data/site";
import { heroShots, nycTrek2026, trekCards, testimonials, hackTheLease, community } from "@/data/content";
import { LogoMarquee, PhotoMarquee, SlowOnHover, Photo, Reveal, RiseText, SectionHead } from "@/components/basics";
import { JumpLink } from "@/components/chrome";
import { DealtCards, PhotoFrame, WorkRows } from "@/components/home";
import { companyLogos } from "@/data/logos";
import { featured, projects } from "@/data/projects";
import { HeroStage, HeroHeadline } from "@/components/hero";

// The photo we'd like Google to show beside the homepage in search results. Google makes the final pick.
// Links shared in texts and on social use the banner (opengraph-image.png) instead.
const pageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  url: "https://urbumich.com/",
  primaryImageOfPage: "https://urbumich.com/images/nyc-rooftop-f26.jpg",
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(pageJsonLd) }} />
      <HeroStage initial={site.heroStyle}>
        <div className="mx-auto flex min-h-[100svh] max-w-[1280px] flex-col items-center px-4 pb-6 pt-24 text-center [@media(max-height:720px)]:pb-3 sm:px-8">
          {/* Spare height goes mostly above the button, so the text never drifts far from the bar. */}
          <div aria-hidden className="max-h-4 flex-1 sm:max-h-12" />
          <div className="flex w-full flex-col items-center gap-[clamp(12px,2.6svh,28px)] [&_h1]:!text-[clamp(min(44px,12vw),min(9.4vw,calc(24svh-73px)),148px)]">
            <Link href="/join/" className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-line-2 bg-panel py-1.5 pl-1.5 pr-3 text-[clamp(10px,3.3vw,13px)] sm:gap-2.5 sm:pr-4 text-[#c9cdd4] transition-colors hover:border-maize">
              <span className="rounded-full bg-maize px-2.5 py-0.5 text-[.92em] font-semibold text-ink">Recruiting</span>
              {site.recruitingTerm} applications {site.applicationsOpen ? "are open" : `open ${site.applicationsOpenOn ?? "soon"}`} →
            </Link>
            <HeroHeadline label={site.headline} lead={<RiseText text="Consulting for" />} items={site.headlineWords} />
            <p className="max-w-[640px] text-balance text-base leading-relaxed text-sub sm:text-xl">
              {site.subhead.startsWith(site.name) ? <><span className="font-semibold text-fg">{site.name}</span>{site.subhead.slice(site.name.length)}</> : site.subhead}
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {site.applicationsOpen
                ? <Link href={site.applyUrl} className="btn btn-maize">Apply for {site.recruitingTerm} →</Link>
                : <Link href="/join/" className="btn btn-maize">How to join →</Link>}
              <Link href="/projects/" className="btn btn-ghost max-sm:hidden">See our work</Link>
            </div>
            <p className="text-balance text-sm leading-relaxed text-dim">Affiliated with the {site.affiliations.slice(0, -1).join(", ")} and {site.affiliations.at(-1)}</p>
          </div>
          <div aria-hidden className="min-h-3 flex-1 sm:min-h-2" />
          <JumpLink to="club" className="flex h-14 w-14 [@media(max-height:720px)]:h-12 [@media(max-height:720px)]:w-12 shrink-0 items-center justify-center rounded-full bg-maize text-ink transition-colors hover:bg-[#ffd83d] motion-safe:animate-[nudge_1.6s_ease-in-out_infinite]">
            <svg role="img" aria-label="Scroll down" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 4v16M5 13l7 7 7-7" /></svg>
          </JumpLink>
        </div>
      </HeroStage>

      <section id="club" className="mx-auto max-w-[1360px] px-4 pt-24 outline-none sm:px-8">
        <PhotoFrame shots={heroShots} />
      </section>

      <section className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-4 py-28 sm:px-8">
        <Reveal className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <h2 className="display text-[clamp(44px,5vw,76px)]">Treks</h2>
          <p className="text-lg leading-relaxed text-sub">We visit companies in New York every fall and a new city every winter.</p>
          <p className="pt-2 text-sm font-semibold text-sub">New York, Fall 2026</p>
          <div className="flex flex-wrap gap-2">
            {nycTrek2026.map((c) => <span key={c} className="rounded-full border border-line-2 px-3.5 py-2 text-sm font-semibold">{c}</span>)}
          </div>
          <p className="pt-2 text-2xl font-extrabold tracking-[-0.03em]">Next up: <span className="text-[#ff5fa8]">Miami</span></p>
        </Reveal>
        <div className="min-w-0 flex-[1.3_1_480px] overflow-x-clip py-6"><DealtCards shots={trekCards} /></div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionHead title="Where we've been" className="pb-10" />
        </div>
        <SlowOnHover className="flex flex-col gap-3">
          <LogoMarquee items={companyLogos.slice(0, 16)} reverse label="Companies where members have worked, row one" />
          <LogoMarquee items={companyLogos.slice(16)} label="Companies where members have worked, row two" />
        </SlowOnHover>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <Reveal className="grid overflow-hidden rounded-[28px] border border-line sm:grid-cols-[1.3fr_1fr]">
          <div className="flex min-w-0 flex-col gap-4 bg-panel p-6 sm:gap-6 sm:p-12">
            <span className="eyebrow !text-maize">Hackathon · {hackTheLease.when}</span>
            <h2 className="display text-[38px] !leading-[.9] sm:text-[clamp(52px,6.6vw,100px)] sm:!leading-[.86]">Hack the Lease</h2>
            <p className="max-w-[540px] text-base leading-relaxed text-sub sm:text-lg">{hackTheLease.body}</p>
          </div>
          {/* Beside the text, the photo takes the text's height, so it never makes the card taller. */}
          <div className="relative aspect-video sm:aspect-auto sm:min-h-64">
            <Photo src={hackTheLease.photoPhone} alt="The Hack the Lease title slide on stage at the event" label="Photo · Hack the Lease" sizes="100vw" className="absolute inset-0 h-full w-full sm:hidden" />
            <Photo src={hackTheLease.photo} alt="The Hack the Lease title slide on stage at the event" label="Photo · Hack the Lease" sizes="45vw" className="absolute inset-0 hidden h-full w-full sm:block" style={{ objectPosition: "center 40%" }} />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <SectionHead
          small
          title="Recent clients"
          aside={<Link key="all" href="/projects/" className="font-semibold text-maize underline-offset-4 hover:underline">All {projects.length} projects →</Link>}
          className="pb-4"
        />
        <WorkRows items={featured} />
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionHead title="Life at URB" className="pb-10" />
        </div>
        <SlowOnHover className="flex flex-col gap-3">
          <PhotoMarquee photos={community[0]} label="Photos of URB members, row one" />
          <PhotoMarquee photos={community[1]} reverse label="Photos of URB members, row two" />
        </SlowOnHover>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <SectionHead title="From our members" className="pb-10" />
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal key={t.name}>
              <figure className="card m-0 flex h-full flex-col justify-between gap-8 p-8 sm:p-10">
                <blockquote className="m-0 text-[19px] leading-[1.55] text-fg sm:text-[21px]">
                  <span className="mb-4 block text-5xl font-black leading-none text-maize" aria-hidden>“</span>
                  {t.quote}
                </blockquote>
                <figcaption className="flex items-center gap-4 border-t border-line pt-6">
                  <Photo src={t.photo} alt={t.name} label="" sizes="56px" className="h-14 w-14 shrink-0 rounded-full" />
                  <span className="flex flex-col"><b className="font-semibold">{t.name}</b><span className="text-sm text-dim">{t.detail}</span></span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-20 sm:px-8">
        <Link href="/partner/" className="flex flex-wrap items-center justify-between gap-5 rounded-[20px] border border-dashed border-line-2 px-7 py-6 transition-colors hover:border-maize">
          <span className="flex flex-col gap-1.5">
            <span className="text-xl font-semibold tracking-tight sm:text-2xl">Have a project for a student team? We take on new clients every semester.</span>
          </span>
          <span className="font-semibold text-maize">Partner with us →</span>
        </Link>
      </section>

      <Link href="/join/" className="group block bg-maize px-4 pb-10 pt-16 text-ink sm:px-8">
        <div className="mx-auto flex max-w-[1360px] flex-col gap-4">
          <span className="font-mono text-[13px] uppercase tracking-[.06em]">{site.recruitingTerm} recruitment · any major</span>
          <span className="text-[13vw] font-black leading-[.8] tracking-[-0.065em] transition-transform duration-500 group-hover:translate-x-4">Join URB →</span>
        </div>
      </Link>
    </>
  );
}
