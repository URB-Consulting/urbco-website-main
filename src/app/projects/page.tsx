import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { clientNames, domains, projects } from "@/data/projects";
import { buildMap } from "@/lib/usmap";
import { Marquee, RiseText } from "@/components/basics";
import { ProjectExplorer } from "@/components/projects";

export const metadata: Metadata = { title: "Projects", description: "Strategy, product, and engineering work URB Consulting teams at the University of Michigan have delivered for clients." };

export default function ProjectsPage() {
  const map = buildMap(projects);
  return (
    <>
      <section className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 px-4 pb-12 pt-40 text-center sm:px-8">
        <span className="eyebrow !text-maize">Client engagements</span>
        <h1 className="display text-[clamp(72px,11vw,170px)] !leading-[.84]"><RiseText text="The portfolio." /></h1>
        <p className="max-w-[620px] text-lg leading-relaxed text-sub sm:text-xl">Strategy, product, and engineering for startups, cities, and established companies.</p>
      </section>
      <div className="pb-20"><Marquee items={clientNames} duration={55} label="Clients" /></div>

      <ProjectExplorer projects={projects} domains={domains} map={map} />

      <section className="mx-auto grid max-w-[1280px] gap-4 px-4 py-24 sm:px-8 md:grid-cols-2">
        <Link href="/join/" className="group flex min-h-[220px] flex-col justify-between gap-4 rounded-3xl bg-maize p-10 text-ink">
          <span className="font-mono text-xs uppercase tracking-[.06em]">Students</span>
          <span className="text-[44px] font-black leading-[.95] tracking-[-0.05em]">Work on the next one. <span className="inline-block transition-transform group-hover:translate-x-2">→</span></span>
        </Link>
        <Link href="/partner/" className="group flex min-h-[220px] flex-col justify-between gap-4 rounded-3xl border border-line-2 bg-panel p-10 transition-colors hover:border-maize">
          <span className="eyebrow">Organizations</span>
          <span className="text-[44px] font-black leading-[.95] tracking-[-0.05em]">Bring us a project. <span className="inline-block transition-transform group-hover:translate-x-2">→</span></span>
        </Link>
      </section>
    </>
  );
}
