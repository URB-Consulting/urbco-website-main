import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { avatar, eboard, teams, teamsTag, type Person } from "@/data/team";
import { Ph, Photo, Reveal, RiseText } from "@/components/basics";
import { IntroGlide } from "@/components/home";

export const metadata: Metadata = { title: "Team", description: "The executive board and project teams behind URB Consulting, a tech consulting club at the University of Michigan." };

function Card({ p, square }: { p: Person; square?: boolean }) {
  return (
    <div className="group relative flex flex-col gap-3">
      <Photo
        sizes="(min-width: 1024px) 292px, (min-width: 768px) 33vw, 50vw"
        src={p.photo}
        alt={p.name ?? "Team member"}
        label={p.name ? "Headshot" : ""}
        className={`${square ? "aspect-square rounded-[14px]" : "aspect-[4/5] rounded-2xl"} w-full transition duration-300 group-hover:ring-2 group-hover:ring-maize`}
      />
      <div className="flex items-start justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className={`${square ? "text-[15px] font-semibold" : "text-[22px] font-bold tracking-[-0.025em]"} transition-colors group-hover:text-maize`}><Ph value={p.name}>Name</Ph></span>
          <span className={square ? "font-mono text-[10.5px] uppercase tracking-[.05em] text-dim" : "text-[15px] text-sub"}>{p.role}</span>
        </div>
        {/* The link stretches over the whole card, so clicking the photo works too. */}
        {p.linkedin && (
          <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label={`${p.name} on LinkedIn`} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line-2 text-xs font-bold text-sub transition-colors after:absolute after:inset-0 after:content-[''] group-hover:border-maize group-hover:text-maize">in</a>
        )}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <>
      {/* Headline beside the e-board group photo; after a short hold the page glides down to the headshots. */}
      <section className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 pt-40 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <h1 className="display text-[clamp(64px,9vw,140px)] !leading-[.84]"><RiseText text="Our team" /></h1>
        </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[22px] border border-line">
          <Photo src="/images/about_pics/eboard-w27.jpg" alt="The URB Consulting executive board" label="E-board photo" priority sizes="(min-width: 1280px) 620px, (min-width: 1024px) 52vw, 100vw" className="h-full w-full" style={{ objectPosition: "50% 50%" }} />
        </div>
      </section>

      <IntroGlide>
        <section className="mx-auto max-w-[1280px] px-4 py-28 sm:px-8">
          <h2 className="display pb-10 text-[clamp(44px,6vw,88px)]">Executive board</h2>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
            {eboard.map((p, i) => <Reveal key={p.name} delay={(i % 4) * 70}><Card p={p} /></Reveal>)}
          </div>
        </section>
      </IntroGlide>

      <section className="border-t border-line bg-[#0a0c10]">
        <div className="mx-auto max-w-[1280px] px-4 py-28 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-6 pb-10">
            <h2 className="display text-[clamp(44px,6vw,88px)]">{teamsTag} client teams</h2>
            <p className="max-w-[440px] text-lg leading-relaxed text-sub">
              Each team has one client, a project manager and three to five analysts.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {teams.map((t, i) => (
              <Reveal key={i} delay={i * 80}>
                <article className="card flex h-full flex-col gap-7 p-7">
                  <div className="flex flex-col gap-2">
                    <span className="text-[30px] font-extrabold leading-none tracking-[-0.04em]"><Ph value={t.client}>Client</Ph></span>
                    <span className="text-[15px] leading-relaxed text-sub"><Ph value={t.blurb}>One line about the project</Ph></span>
                  </div>
                  <div className="flex pl-2" aria-hidden>
                    {t.members.map((m, j) => (
                      <Photo key={j} sizes="48px" src={avatar(m.photo)} alt="" label="" className={`-ml-2 h-12 w-12 rounded-full ring-[3px] ${j === 0 ? "ring-maize" : "ring-panel"}`} />
                    ))}
                  </div>
                  <ul className="m-0 flex list-none flex-col p-0">
                    {t.members.map((m, j) => (
                      <li key={j} className="flex items-baseline justify-between gap-4 border-t border-line py-2.5 text-[15px]">
                        <span className={j === 0 ? "font-semibold text-fg" : "text-fg"}><Ph value={m.name}>Name</Ph></span>
                        <span className={`text-right text-[13px] ${j === 0 ? "text-maize" : "text-dim"}`}>{j === 0 ? "Project manager" : m.role}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-4 py-24 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-7 rounded-[28px] bg-maize p-10 text-ink sm:p-14">
          <h2 className="display max-w-[700px] text-[clamp(40px,5vw,72px)]">Want to join next semester?</h2>
          <Link href="/join/" className="btn bg-ink text-fg">How to join →</Link>
        </div>
      </section>
    </>
  );
}
