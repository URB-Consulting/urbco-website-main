import Link from "@/components/Lnk";
import { site } from "@/data/site";
import { heroShots, pillars, nycTrek2026, trekCards, testimonials, hackTheLease, community } from "@/data/content";
import { companyLogos as companies } from "@/data/logos";
import { LogoMarquee, PhotoMarquee, SlowOnHover, Photo, Reveal, RiseText, SectionHead } from "@/components/basics";
import { DealtCards, IntroGlide, PhotoFrame, PinnedPanels } from "@/components/home";
import { HeroStage, HeroHeadline } from "@/components/hero";

export default function Home() {
  const half = Math.ceil(companies.length / 2);
  return (
    <>
      <HeroStage initial={site.heroStyle}>
        <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-7 px-4 pb-14 pt-36 text-center sm:px-8 sm:pt-44">
          <Link href="/join/" className="inline-flex items-center gap-2.5 rounded-full border border-line-2 bg-panel py-1.5 pl-1.5 pr-4 text-[13px] text-[#c9cdd4] transition-colors hover:border-maize">
            <span className="rounded-full bg-maize px-2.5 py-0.5 text-xs font-semibold text-ink">Recruiting</span>
            {site.recruitingTerm} applications {site.applicationsOpen ? "are open" : `open ${site.applicationsOpenOn ?? "soon"}`} →
          </Link>
          <HeroHeadline label={site.headline} lead={<RiseText text="Consulting for" />} items={site.headlineWords} />
          <p className="max-w-[640px] text-lg leading-relaxed text-sub sm:text-xl">
            {site.subhead.startsWith(site.name) ? <><span className="font-semibold text-fg">{site.name}</span>{site.subhead.slice(site.name.length)}</> : site.subhead}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {site.applicationsOpen
              ? <Link href={site.applyUrl} className="btn btn-maize">Apply for {site.recruitingTerm} →</Link>
              : <Link href="/join/" className="btn btn-maize">How to join →</Link>}
            <Link href="/projects/" className="btn btn-ghost">See our work</Link>
          </div>
        </div>
      </HeroStage>

      <section className="mx-auto max-w-[1360px] px-4 sm:px-8">
        <IntroGlide><PhotoFrame shots={heroShots} /></IntroGlide>
      </section>

      <PinnedPanels
        items={pillars}
        head={<SectionHead eyebrow="What membership is" title="A semester at URB." aside={<span className="eyebrow hidden lg:block">Scroll to slide through</span>} />}
      />

      <section className="pb-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionHead eyebrow="Our journeys" title="Where we've been." className="pb-10" />
        </div>
        <SlowOnHover className="flex flex-col gap-1">
          <LogoMarquee items={companies.slice(0, half)} label="Companies, row one" />
          <LogoMarquee items={companies.slice(half)} reverse label="Companies, row two" />
        </SlowOnHover>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <Reveal className="grid overflow-hidden rounded-[28px] border border-line sm:grid-cols-[1.3fr_1fr]">
          <div className="flex min-w-0 flex-col gap-6 bg-panel p-8 sm:p-12">
            <span className="eyebrow !text-maize">We host events too · {hackTheLease.when}</span>
            <h2 className="display text-[clamp(52px,6.6vw,100px)] !leading-[.86]">Hack the <span className="text-maize">Lease.</span></h2>
            <p className="max-w-[540px] text-lg leading-relaxed text-sub">{hackTheLease.body}</p>
          </div>
          {/* The photo takes the text's height beside it, so it never makes the card taller. */}
          <div className="relative min-h-64">
            <Photo src={hackTheLease.photo} alt="The Hack the Lease title slide on stage at the event" label="Photo · Hack the Lease" className="absolute inset-0 h-full w-full" style={{ objectPosition: "center 40%" }} />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto flex max-w-[1280px] flex-wrap items-center gap-14 px-4 pb-28 sm:px-8">
        <Reveal className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <span className="eyebrow !text-maize">Treks</span>
          <h2 className="display text-[clamp(44px,5vw,76px)]">We go where it&apos;s built.</h2>
          <p className="text-lg leading-relaxed text-sub">Our annual NYC trek: six companies in two days.</p>
          <div className="flex flex-wrap gap-2">
            {nycTrek2026.map((c) => <span key={c} className="rounded-full border border-line-2 px-3.5 py-2 text-sm font-semibold">{c}</span>)}
          </div>
          <span className="eyebrow">Also: Chicago, AECOM, JPMorganChase HQ, Newlab Brooklyn + Detroit</span>
        </Reveal>
        <div className="min-w-0 flex-[1.3_1_480px] overflow-x-clip py-6"><DealtCards shots={trekCards} /></div>
      </section>

      <section className="pb-28">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-8">
          <SectionHead eyebrow="Community" title="Life at URB." className="pb-10" />
        </div>
        <SlowOnHover className="flex flex-col gap-3">
          <PhotoMarquee photos={community[0]} label="Photos of URB members, row one" />
          <PhotoMarquee photos={community[1]} reverse label="Photos of URB members, row two" />
        </SlowOnHover>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <SectionHead eyebrow="Testimonials" title="Hear from our members." className="pb-10" />
        <div className="grid gap-4 md:grid-cols-2">
          {testimonials.map((t) => (
            <Reveal key={t.name}>
              <figure className="card m-0 flex h-full flex-col justify-between gap-8 p-8 sm:p-10">
                <blockquote className="m-0 text-[19px] leading-[1.55] text-fg sm:text-[21px]">
                  <span className="mb-4 block text-5xl font-black leading-none text-maize" aria-hidden>“</span>
                  {t.quote}
                </blockquote>
                <figcaption className="flex items-center gap-4 border-t border-line pt-6">
                  <Photo src={t.photo} alt={t.name} label="" className="h-14 w-14 shrink-0 rounded-full" />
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
            <span className="eyebrow">For organizations</span>
            <span className="text-xl font-semibold tracking-tight sm:text-2xl">Have a project for a Michigan team? We take on new clients every semester.</span>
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
