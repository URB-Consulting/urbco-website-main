import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { site } from "@/data/site";
import { clientNames, projects } from "@/data/projects";
import { clientAsks, clientQuote, partnerFaq, phases, services } from "@/data/content";
import { Marquee, Ph, Photo, Reveal, RiseText } from "@/components/basics";
import { ServicePicker } from "@/components/clients";

export const metadata: Metadata = { title: "Partner", description: "Work with URB Consulting, a tech consulting club at the University of Michigan: strategy, software, and research projects from student teams." };

export default function WorkWithUs() {
  const c = site.clientContact;
  const svc = services.map((s) => ({ ...s, project: projects.find((p) => p.id === s.projectId) }));
  return (
    <>
      <section className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-4 pb-16 pt-40 text-center sm:px-8">
        <span className="eyebrow !text-maize">For startups, companies, and cities</span>
        <h1 className="display text-[clamp(64px,10vw,156px)] !leading-[.84]"><RiseText text="Partner with URB." accent="URB" /></h1>
        <p className="max-w-[660px] text-lg leading-relaxed text-sub sm:text-xl">
          Put a Michigan team on what&apos;s next. Each semester, URB staffs student teams on strategy, software, and research projects, and you get a dedicated team for the full semester.
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href="#contact" className="btn btn-maize">Start a conversation →</a>
          <Link href="/projects/" className="btn btn-ghost">See past work</Link>
        </div>
      </section>

      <section className="border-y border-line py-3">
        <span className="eyebrow block pt-3 text-center">Past clients</span>
        <Marquee items={clientNames} duration={50} label="Past clients" />
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-28 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
          <h2 className="display text-[clamp(40px,5vw,72px)]">What we can do for you.</h2>
          <span className="eyebrow">Pick a service</span>
        </div>
        <ServicePicker services={svc} />
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <h2 className="display pb-8 text-[clamp(40px,5vw,72px)]">How a semester works.</h2>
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
              {clientQuote.photo ? <Photo src={clientQuote.photo} alt={clientQuote.name} className="h-11 w-11 rounded-full" /> : null}
              <span className="flex flex-col text-sm"><b>{clientQuote.name}</b><span className="text-dim">{clientQuote.title}</span></span>
            </figcaption>
          </figure>
        ) : null}
      </section>

      <section className="mx-auto max-w-[1280px] px-4 pb-28 sm:px-8">
        <h2 className="display pb-8 text-[clamp(40px,5vw,72px)]">Questions we get.</h2>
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
            <span className="font-mono text-xs uppercase tracking-[.06em]">Now booking projects for future semesters</span>
            <h2 className="display text-[clamp(40px,5vw,72px)]">Tell us what you&apos;re working on.</h2>
          </div>
          <div className="flex min-w-0 flex-[1_1_340px] items-center gap-5 rounded-3xl bg-ink p-6 text-fg">
            <Photo src={c.photo} alt={c.name ?? c.title} label="" className="h-20 w-20 shrink-0 rounded-full" />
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
