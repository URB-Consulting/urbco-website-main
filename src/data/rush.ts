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
  /** Small label above the event name, e.g. "Required: attend at least one". */
  tag?: string;
  link?: { label: string; href: string };
  /** Exact start and end in Ann Arbor time, e.g. "2027-01-13T16:00". Shows an "Add to Google Calendar" button. */
  calendar?: { start: string; end: string; where: string };
  /** Same shape as `calendar`, for events that belong in the subscribed calendar but have no button on their card. */
  feed?: { start: string; end: string; where: string };
};

/** The rush calendar people can subscribe to (built by src/app/rush.ics/route.ts). */
export const rushFeed = {
  webcal: "webcal://urbumich.com/rush.ics",
  google: `https://calendar.google.com/calendar/render?cid=${encodeURIComponent("webcal://urbumich.com/rush.ics")}`,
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
    name: "Winterfest Central", date: "Wed, Jan 13", time: "4–7pm", place: "Michigan Union, Rogel Ballroom",
    description: "Come to our Winterfest table to meet URB members and learn what we do. Find us at table 30 in the Business & Entrepreneurship section.",
    calendar: { start: "2027-01-13T16:00", end: "2027-01-13T19:00", where: "Michigan Union, Rogel Ballroom (table 30), 530 S State St, Ann Arbor, MI" },
  },
  {
    name: "Winterfest Central", date: "Thu, Jan 14", time: "4–7pm", place: "Michigan Union",
    description: "Day two of Winterfest at the Union",
    calendar: { start: "2027-01-14T16:00", end: "2027-01-14T19:00", where: "Michigan Union, 530 S State St, Ann Arbor, MI" },
  },
  {
    name: "Winterfest North", date: "Fri, Jan 15", time: "1–4pm", place: "Pierpont Commons",
    description: "Meet URB members at Winterfest North",
    calendar: { start: "2027-01-15T13:00", end: "2027-01-15T16:00", where: "Pierpont Commons, 2101 Bonisteel Blvd, Ann Arbor, MI" },
  },
  { name: "Mass Meeting 1 (Hybrid)", date: "Mon, Jan 18", time: "6–8pm", place: "Room TBD", description: "Hear what URB has planned for the semester and meet our members. We strongly recommend coming in person.", feed: { start: "2027-01-18T18:00", end: "2027-01-18T20:00", where: "Room TBD" }, tag: "Required: attend at least one" },
  { name: "Mass Meeting 2 (Hybrid)", date: "Wed, Jan 20", time: "6–8pm", place: "Room TBD", description: "Missed the first one? Come meet the team and ask questions before applications close.", feed: { start: "2027-01-20T18:00", end: "2027-01-20T20:00", where: "Room TBD" }, tag: "Required: attend at least one" },
  { name: "Application Due", date: "Sat, Jan 23", time: "11:59pm", place: "urbumich.com/apply", description: "Submit your application before the deadline to be considered for closed rush. You need to have attended at least one mass meeting.", feed: { start: "2027-01-23T23:59", end: "2027-01-23T23:59", where: "https://urbumich.com/apply/" }, link: { label: "Apply", href: "/apply/" } },
];

// Closed rush stays blurred on the page while its dates are null.
export const closedRush: RushEvent[] = [
  { name: "Speed Dating", date: null, time: null, place: null, description: "Quick one-on-one conversations with URB members" },
  { name: "Optimization Challenge", date: null, time: null, place: null, description: "Solve a business problem in a small team with other rushees" },
  { name: "Community Service Social", date: null, time: null, place: null, description: "Volunteer alongside URB members" },
  { name: "Professional Development Event", date: null, time: null, place: null, description: "Work in a group to create and present a solution to a real urban technology problem" },
  { name: "Optional Coffee Chats", date: null, time: "Times vary", place: "Locations vary", description: "Talk one-on-one with a URB member before interviews", optional: true },
  { name: "Interviews", date: null, time: "Times vary", place: "Locations vary", description: "One-on-one interviews for selected applicants" },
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
    a: "URB Consulting is a tech and urban consulting club at the University of Michigan, affiliated with the School of Information, College of Engineering and Taubman College. Members work on semester-long projects for real clients, from startups to companies like Adobe and the World Economic Forum, and go on treks to companies in New York and Chicago. Next up: Miami.",
  },
  {
    q: "Is URB a tech consulting club or a business consulting club?",
    a: "Both. Projects include go-to-market strategy, web and app builds, product strategy, data, UX, policy research and market entry.",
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
    a: `URB recruits at the start of each semester. The next rush is in ${rushWhen}. ${scheduleOut ? "The open rush schedule is above. Dates may still change." : "The schedule will be posted on this page."}`,
  },
  {
    q: "How does recruitment work?",
    a: "Open rush is open to everyone: our tables at the semester-start club fairs and two mass meetings. You need to attend at least one mass meeting. Then you apply on this site. Applicants are invited to closed rush, which is a few group events, optional coffee chats and an interview.",
  },
];
