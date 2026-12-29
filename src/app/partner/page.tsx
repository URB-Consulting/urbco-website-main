import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { site } from "@/data/site";
import { clientNames, projects } from "@/data/projects";
import { clientAsks, clientQuote, partnerFaq, phases, services } from "@/data/content";
import { Ph, Photo, Reveal, RiseText } from "@/components/basics";
import { PhotoHero } from "@/components/photo-hero";
import { ServicePicker } from "@/components/clients";

export const metadata: Metadata = { title: "Partner", description: "Work with URB Consulting, a tech consulting club at the University of Michigan: strategy, software, and research projects from student teams." };

export default function WorkWithUs() {
  const c = site.clientContact;
  const svc = services.map((s) => ({ ...s, project: projects.find((p) => p.id === s.projectId) }));
  return (
    <>
      <PhotoHero photo="partner-team" phone={{ height: "87.2vw", text: "54vw" }} alt="The World Economic Forum project team in front of their presentation" className="mb-12 lg:max-xl:!min-h-[600px]">
        <div className="relative mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-4 pb-4 sm:px-8">
          <h1 className="display text-[12.8vw] sm:text-[clamp(64px,8.4vw,120px)] !leading-[.84]"><RiseText text="Work with URB" /></h1>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
            <p className="max-w-[720px] text-lg leading-relaxed text-[#d5d9e0]">
              Each semester, a team of four to six University of Michigan students works on one client&apos;s project for the full term: strategy, software or research. Startups, companies, nonprofits and cities have all worked with us.
            </p>
            <div className="flex shrink-0 flex-wrap gap-3">
              <a href="#contact" className="btn btn-maize">Contact us →</a>
              <Link href="/projects/" className="btn btn-ghost">See past work</Link>
            </div>
          </div>
        </div>
      </PhotoHero>

      <section className="border-y border-line py-10">
        <h2 className="pb-5 text-center text-sm font-semibold uppercase tracking-[.08em] text-dim">Past clients</h2>
        <p className="mx-auto flex max-w-[1100px] flex-wrap justify-center gap-x-7 gap-y-2 px-4 text-lg font-semibold text-sub sm:px-8">{clientNames.map((n) => <span key={n}>{n}</span>)}</p>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-28 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
          <h2 className="display text-[clamp(40px,5vw,72px)]">What we do</h2>
        </div>
        <ServicePicker services={svc} />
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <h2 className="display pb-8 text-[clamp(40px,5vw,72px)]">How a project runs</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {phases.map((p, i) => (
            <Reveal key={p.name} delay={i * 80} className={`card flex flex-col gap-3 p-7 ${i === 0 ? "!border-maize" : ""}`}>
              <span className={`eyebrow ${i === 0 ? "!text-maize" : ""}`}>{String(i + 1).padStart(2, "0")} · {p.weeks}</span>
              <span className="text-2xl font-bold tracking-[-0.03em]">{p.name}</span>
              <span className="text-[15px] leading-relaxed text-sub">{p.body}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-[1280px] flex-wrap gap-4 px-4 pb-28 sm:px-8">
        <div className="card flex min-w-0 flex-[1_1_420px] flex-col gap-4 p-8">
          <span className="text-[28px] font-extrabold tracking-[-0.04em]">What we ask of you</span>
          <ul className="flex flex-col gap-3">
            {clientAsks.map((a) => <li key={a} className="flex gap-3 text-base text-[#c9cdd4]"><span className="text-maize">→</span>{a}</li>)}
          </ul>
        </div>
        {clientQuote ? (
          <figure className="card m-0 flex min-w-0 flex-[1_1_420px] flex-col justify-between gap-6 p-8">
            <blockquote className="text-2xl font-semibold leading-snug tracking-tight">&ldquo;{clientQuote.quote}&rdquo;</blockquote>
            <figcaption className="flex items-center gap-3">
              {clientQuote.photo ? <Photo src={clientQuote.photo} alt={clientQuote.name} sizes="44px" className="h-11 w-11 rounded-full" /> : null}
              <span className="flex flex-col text-sm"><b>{clientQuote.name}</b><span className="text-dim">{clientQuote.title}</span></span>
            </figcaption>
          </figure>
        ) : null}
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <h2 className="display pb-8 text-[clamp(40px,5vw,72px)]">Common questions</h2>
        <div className="border-t border-line">
          {partnerFaq.map((f) => (
            <details key={f.q} className="faq group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold tracking-[-0.02em] transition-colors hover:text-maize sm:text-2xl">
                {f.q}
                <span aria-hidden className="shrink-0 text-2xl text-maize transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="max-w-[760px] pb-7 text-lg leading-relaxed text-sub">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-[1280px] scroll-mt-28 px-4 pb-28 sm:px-8">
        <div className="flex flex-wrap items-center justify-between gap-10 rounded-[28px] bg-maize p-8 text-ink sm:p-12">
          <div className="flex min-w-0 flex-[1.3_1_420px] flex-col gap-4">
            <h2 className="display text-[clamp(40px,5vw,72px)]">Tell us about your project</h2>
          </div>
          <div className="flex min-w-0 flex-[1_1_340px] items-center gap-5 rounded-3xl bg-ink p-6 text-fg">
            <Photo src={c.photo} alt={c.name ?? c.title} label="" sizes="80px" className="h-20 w-20 shrink-0 rounded-full" />
            <div className="flex min-w-0 flex-col gap-1.5">
              <span className="text-xl font-bold"><Ph value={c.name}>Name</Ph></span>
              <span className="eyebrow !text-[11px] !text-maize">{c.title}</span>
              {/* Falls back to the club inbox when there's no personal email. */}
              <a href={`mailto:${c.email ?? site.email}`} className="break-all text-base font-semibold underline underline-offset-4">{c.email ?? site.email}</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
