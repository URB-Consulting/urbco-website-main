import type { Metadata } from "next";
import Link from "@/components/Lnk";
import { ApplicationForm } from "@/components/apply";
import { site } from "@/data/site";
import { rushWhen } from "@/data/rush";

export const metadata: Metadata = { title: "Apply", description: "Apply to URB Consulting." };

export default function ApplyPage() {
  if (!site.applicationsOpen)
    return (
      <section className="mx-auto flex min-h-[70vh] max-w-[900px] flex-col items-start justify-center gap-6 px-4 pb-24 pt-40 sm:px-8">
        <span className="eyebrow !text-maize">{site.recruitingTerm} recruitment</span>
        <h1 className="display text-[clamp(56px,8vw,112px)]">Applications open soon</h1>
        <p className="max-w-[560px] text-lg leading-relaxed text-sub">
          The {site.recruitingTerm} application opens in {rushWhen}. Follow us on Instagram to hear the moment it&apos;s live.
        </p>
        <div className="flex flex-wrap gap-3">
          <a href={site.instagram} target="_blank" rel="noreferrer" className="btn btn-maize">Follow @urb.consulting →</a>
          <Link href="/join/" className="btn btn-ghost">How rush works</Link>
        </div>
      </section>
    );
  return (
    <section className="mx-auto flex max-w-[860px] flex-col gap-8 px-4 pb-24 pt-36 sm:px-8">
      <div className="flex flex-col gap-5">
        <span className="eyebrow !text-maize">{site.recruitingTerm} recruitment</span>
        <h1 className="display text-[clamp(52px,8vw,96px)]">Apply to URB</h1>
        <p className="max-w-[600px] text-lg leading-relaxed text-sub">
          {site.applicationDeadline && <><span className="font-semibold text-fg">Due {site.applicationDeadline} at 11:59pm.</span> </>}
          You also need to come to at least one <Link href="/join/" className="font-semibold text-maize underline-offset-4 hover:underline">mass meeting</Link>. Have a headshot and a project you&apos;re proud of ready to upload.
        </p>
      </div>
      <ApplicationForm url={site.tallyUrl} background={site.tallyBackground} />
    </section>
  );
}
