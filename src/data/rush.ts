// The rush line on /join. Event names and descriptions are from the F26 rush.
// date / time / place: null shows "TBD" (or one "Date, time and place TBD" line when all three are null). Set `nextUp` to the index
// of the event to highlight (or null to highlight nothing).

export type RushEvent = {
  name: string;
  date: string | null;
  time: string | null;
  place: string | null;
  description: string;
  optional?: boolean;
  link?: { label: string; href: string };
  /** Exact start and end in Ann Arbor time, e.g. "2027-01-13T16:00". Shows an "Add to Google Calendar" button. */
  calendar?: { start: string; end: string; where: string };
};

/** Google Calendar "add event" link for an event with exact times (Ann Arbor time zone). */
export function googleCalendarUrl(e: RushEvent) {
  if (!e.calendar) return null;
  const t = (s: string) => s.replace(/[-:]/g, "") + "00";
  const q = new URLSearchParams({
    action: "TEMPLATE",
    text: `URB Consulting: ${e.name}`,
    dates: `${t(e.calendar.start)}/${t(e.calendar.end)}`,
    ctz: "America/Detroit",
    location: e.calendar.where,
    details: `${e.description}\n\nhttps://urbumich.com/join/`,
  });
  return `https://calendar.google.com/calendar/render?${q}`;
}

export const rushTerm = "W27";
// When rush happens, shown until the exact dates are set.
export const rushWhen = "January 2027";
// false hides every date, time and place on /join and shows "Rush schedule coming soon" instead.
// Flip to true once the schedule is final.
export const scheduleOut = true;

export const openRush: RushEvent[] = [
  {
    name: "Winterfest Central", date: "Jan 13", time: "4–7pm", place: "Michigan Union, Rogel Ballroom",
    description: "Come to our Winterfest table to meet URB members and learn about what we do! Find us at table 30 in the Business & Entrepreneurship section.",
    calendar: { start: "2027-01-13T16:00", end: "2027-01-13T19:00", where: "Michigan Union, Rogel Ballroom (table 30), 530 S State St, Ann Arbor, MI" },
  },
  {
    name: "Winterfest North", date: "Jan 15", time: "1–4pm", place: "Pierpont Commons",
    description: "Come find us at Winterfest North to learn more about URB!",
    calendar: { start: "2027-01-15T13:00", end: "2027-01-15T16:00", where: "Pierpont Commons, 2101 Bonisteel Blvd, Ann Arbor, MI" },
  },
  { name: "General Meeting 1 (Hybrid)", date: null, time: null, place: null, description: "Come to a general meeting to learn what URB has planned for the semester and meet a ton of our members. Attending a general meeting in-person is HIGHLY recommended!" },
  { name: "General Meeting 2 (Hybrid)", date: null, time: null, place: null, description: "Final opportunity to meet the team and ask questions before applications close." },
  { name: "Application Due", date: null, time: "11:59pm", place: "urbumich.com/apply", description: "Submit your application before the deadline to be considered for closed rush.", link: { label: "Apply", href: "/apply/" } },
];

export const closedRush: RushEvent[] = [
  { name: "Slideshow Karaoke", date: null, time: null, place: null, description: "Show off your impromptu presentation and collaboration skills!" },
  { name: "Optimization Challenge", date: null, time: null, place: null, description: "Does your team have what it takes to fly? This challenge will push you to solve a fun business problem with fellow rushees." },
  { name: "Speed Dating", date: null, time: null, place: null, description: "Answer a barrage of fun questions from URB members." },
  { name: "Professional Development Event", date: null, time: null, place: null, description: "Work in a group to create and present a solution to a real urban technology problem." },
  { name: "Optional Coffee Chats", date: null, time: "Times vary", place: "Locations vary", description: "An optional opportunity to speak with an URB member ahead of interviews.", optional: true },
  { name: "Interviews", date: null, time: "Times vary", place: "Locations vary", description: "Individual interviews offered to qualified applicants so we can learn as much about you as we can." },
];

// Index across openRush + closedRush (0-based). null = nothing highlighted.
export const nextUp: number | null = null;

export const majors = [
  "Urban Technology.", "Computer Science.", "Business.", "Industrial and Operations Engineering.",
  "Information Analysis.", "Environment.", "Economics.", "Civil Engineering.", "Mathematics.", "UX Design.",
];

// Join-page FAQ: the questions rushees ask (also given to Google as FAQ markup). The rush answer
// follows rushWhen and scheduleOut above, so it stays right from one semester to the next.
export const joinFaq = [
  {
    q: "What is URB Consulting?",
    a: "URB Consulting is a tech and urban consulting club at the University of Michigan, affiliated with the School of Information, College of Engineering and Taubman College. Members work on semester-long projects for real clients, from startups to companies like Adobe and the World Economic Forum, and go on treks to companies in New York and Chicago.",
  },
  {
    q: "Is URB a tech consulting club or a business consulting club?",
    a: "Both. Projects include go-to-market strategy, web and app builds, product strategy, data, UX, policy research and market entry. Most of them sit where technology meets cities and real-world problems.",
  },
  {
    q: "Do I need consulting experience to join?",
    a: "No. Any major, any year, no experience needed. New members get analyst training in resumes, communication and building decks before and during their first project.",
  },
  {
    q: "What majors are in URB?",
    a: "Members come from all over the university, including Urban Technology, Computer Science, Business, Industrial and Operations Engineering, Information Analysis, Economics, Civil Engineering, Mathematics, Environment and UX Design.",
  },
  {
    q: "When is rush?",
    a: `URB recruits at the start of each semester. The next rush is in ${rushWhen}. ${scheduleOut ? "The full schedule is above." : "The schedule will be posted on this page."}`,
  },
  {
    q: "How does recruitment work?",
    a: "Open rush is open to everyone: our tables at the semester-start club fairs and two general meetings. Then you apply on this site. Applicants are invited to closed rush, which is a few group events, optional coffee chats and an interview.",
  },
];
