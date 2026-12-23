import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { domains, projects } from "@/data/projects";
import { buildMap } from "@/lib/usmap";
import { RiseText } from "@/components/basics";
import { PhotoHero } from "@/components/photo-hero";
import { ProjectExplorer } from "@/components/projects";

export const metadata: Metadata = { title: "Projects", description: "Strategy, product, and engineering work URB Consulting teams at the University of Michigan have delivered for clients." };

export default function ProjectsPage() {
  const map = buildMap(projects);
  return (
    <>
      <PhotoHero photo="projects-team" phone={{ height: "94.6vw", text: "69vw" }} alt="The Adobe project team in front of their presentation" className="mb-12">
        <div className="relative mx-auto w-full max-w-[1280px] px-4 pb-6 sm:px-8">
          <h1 className="display text-[clamp(76px,11vw,144px)] !leading-[.84]"><RiseText text="Projects" /></h1>
        </div>
      </PhotoHero>

      <ProjectExplorer projects={projects} domains={domains} map={map} />

      <section className="mx-auto grid max-w-[1280px] gap-4 px-4 py-24 sm:px-8 md:grid-cols-2">
        <Link href="/join/" className="group flex min-h-[220px] flex-col justify-between gap-4 rounded-3xl bg-maize p-10 text-ink">
          <span className="font-mono text-xs uppercase tracking-[.06em]">Students</span>
          <span className="text-[44px] font-black leading-[.95] tracking-[-0.05em]">Join a project team <span className="inline-block transition-transform group-hover:translate-x-2">→</span></span>
        </Link>
        <Link href="/partner/" className="group flex min-h-[220px] flex-col justify-between gap-4 rounded-3xl border border-line-2 bg-panel p-10 transition-colors hover:border-maize">
          <span className="eyebrow">Organizations</span>
          <span className="text-[44px] font-black leading-[.95] tracking-[-0.05em]">Bring us a project <span className="inline-block transition-transform group-hover:translate-x-2">→</span></span>
        </Link>
      </section>
    </>
  );
}
