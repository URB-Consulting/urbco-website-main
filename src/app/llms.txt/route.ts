// /llms.txt: a plain-text summary of URB for AI assistants and search tools (see llmstxt.org).
// Anyone can open it; it says nothing the site itself doesn't. It is built from the same data files as the
// pages, so it stays current when site.ts, rush.ts, projects.ts and content.ts are updated each semester.
import { site } from "@/data/site";
import { rushWhen, majors } from "@/data/rush";
import { projects } from "@/data/projects";
import { pillars, partnerFaq, nycTrek2026 } from "@/data/content";

export const dynamic = "force-static";

const base = "https://urbumich.com";

export function GET() {
  const list = (xs: string[]) => xs.map((x) => `- ${x}`).join("\n");
  // "the School of Information, the College of Engineering and Taubman College"
  const named = site.affiliations.map((a) => (a.startsWith("College") || a.startsWith("School") ? `the ${a}` : a));
  const schools = `${named.slice(0, -1).join(", ")} and ${named[named.length - 1]}`;
  const body = `# ${site.name}

> ${site.subhead}

${site.name} (URB) is a student-run tech consulting club at the ${site.school} in Ann Arbor, affiliated with ${schools}. Student teams work with startups, companies, nonprofits and cities for a full semester on strategy, software and research projects.

## What membership is

${list(pillars.map((p) => `${p.title}: ${p.body}`))}

Recent professional-development trek (New York, 2026): ${nycTrek2026.join(", ")}.

## Joining URB

- URB recruits at the start of each semester. The next rush is in ${rushWhen}.
- Any major, any year, no experience needed. Members study ${majors.map((m) => m.replace(/\.$/, "")).join(", ")} and more.
- Rush has open events (club fairs and general meetings), then an application, then closed rush and interviews.
- Schedule and details: ${base}/join/
- Apply: ${base}/apply/

## Working with URB (for clients)

${list(partnerFaq.map((f) => `${f.q} ${f.a}`))}
- Contact: ${site.email}, or ${base}/partner/

## Client projects

${list(projects.map((p) => `${p.partner}: ${p.title} (${p.domain}, ${p.city})${p.current ? `, ${p.current.replace(" · ", ", ").toLowerCase()}` : ""}`))}

All projects: ${base}/projects/

## Pages

- [Home](${base}/): what URB is and what a semester looks like
- [Join](${base}/join/): rush schedule and how to join
- [Apply](${base}/apply/): the membership application
- [Projects](${base}/projects/): every client project
- [Team](${base}/about/): executive board and client teams
- [Partner](${base}/partner/): how to work with URB as a client

## Contact

- Email: ${site.email}
- Instagram: ${site.instagram}
- LinkedIn: ${site.linkedin}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
