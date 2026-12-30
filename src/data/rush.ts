// The rush line on /join. Event names and descriptions are from the F26 rush.
// date / time / place: null shows "TBA" (or one "Date, time and place TBA" line when all three are null). Set `nextUp` to the index
// of the event to highlight (or null to highlight nothing).

export type RushEvent = {
  name: string;
  date: string | null;
  time: string | null;
  place: string | null;
  description: string;
  optional?: boolean;
  /** Small label above the event name, e.g. "Come to at least one". */
  tag?: string;
  /** The application button. Shows when applications open instead, while site.applicationsOpen is false. */
  link?: { label: string; href: string };
  /** Exact start and end in Ann Arbor time, e.g. "2027-01-13T16:00". Shows an "Add to Google Calendar" button. */
  calendar?: { start: string; end: string; where: string };
  /** Set when an event is renamed, to its old calendar id, so subscribed calendars update it instead of adding a second one. */
  calendarId?: string;
};

/** The open rush calendar people can subscribe to (built by src/app/rush.ics/route.ts). */
export const rushFeed = {
  plain: "webcal://urbumich.com/rush.ics",
  /** The same events on a link of someone's own. The portal passes them along and counts the links still in use. */
  counted: (id: string) => `webcal://urb-portal.vercel.app/cal/${id}.ics`,
  google: (feed: string) => `https://calendar.google.com/calendar/render?cid=${encodeURIComponent(feed)}`,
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
  { name: "Mass Meeting 1", calendarId: "mass-meeting-1-hybrid", date: "Wed, Jan 20", time: "6–8pm", place: "Room TBA", description: "Hear what URB has planned for the semester and meet our members. We strongly recommend coming in person, but you can join online if you can't make it.", calendar: { start: "2027-01-20T18:00", end: "2027-01-20T20:00", where: "Room TBA" }, tag: "Come to at least one" },
  { name: "Mass Meeting 2", calendarId: "mass-meeting-2-hybrid", date: "Thu, Jan 21", time: "6–8pm", place: "Room TBA", description: "Missed the first one? Come meet URB members and ask questions before applications close. We strongly recommend coming in person, but you can join online if you can't make it.", calendar: { start: "2027-01-21T18:00", end: "2027-01-21T20:00", where: "Room TBA" }, tag: "Come to at least one" },
  { name: "Application Due", date: "Sat, Jan 23", time: "11:59pm", place: null, description: "Submit your application before the deadline to be considered for closed rush.", calendar: { start: "2027-01-23T23:59", end: "2027-01-23T23:59", where: "https://urbumich.com/apply/" }, link: { label: "Apply now", href: "/apply/" } },
];

// Closed rush stays blurred on the page while its dates are null.
export const closedRush: RushEvent[] = [
  { name: "Speed Dating", date: null, time: null, place: null, description: "Quick one-on-one conversations with URB members" },
  { name: "Optimization Challenge", date: null, time: null, place: null, description: "Solve a business problem in a small group with other rushees" },
  { name: "Community Service Social", date: null, time: null, place: null, description: "Volunteer alongside URB members" },
  { name: "Professional Development Event", date: null, time: null, place: null, description: "Work in a group to create and present a solution to a real urban technology problem" },
  { name: "Interviews", date: null, time: "Times vary", place: "Locations vary", description: "One-on-one interviews for selected applicants. Coffee chats are optional." },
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
    q: "Why join URB Consulting?",
    a: "For the experience and the people. You get a real client, a team that has your back, and treks to companies in cities like New York and Chicago. You'll leave with work you're proud of and friends you'll keep long after graduation.",
  },
  {
    q: "Is URB a tech consulting club or a business consulting club?",
    a: "Both. Projects include go-to-market strategy, web and app builds, product strategy, data, UI/UX, policy research and market entry.",
  },
  {
    q: "Do I need consulting experience to join?",
    a: "No. Any major, any year, no experience needed. New members get analyst training in resumes, communication and building decks before and during their first project.",
  },
  {
    q: "What do you look for?",
    a: "Curious people who like solving problems and follow through. We'll teach you the consulting part. Just show us something you've worked hard on and come meet us during rush.",
  },
  {
    q: "What majors are in URB?",
    a: "Members come from all over the university, including Urban Technology, Computer Science, Business, Industrial and Operations Engineering, Information Analysis, Economics, Civil Engineering, Mathematics, Environment and UX Design.",
  },
  {
    q: "When is rush?",
    a: `URB recruits at the start of each semester. The next rush is in ${rushWhen}. ${scheduleOut ? "The open rush schedule is above." : "The schedule will be posted on this page."}`,
  },
  {
    q: "How does recruitment work?",
    a: "Open rush is open to everyone: our tables at the semester-start club fairs and two mass meetings. You apply on this site and need to attend at least one mass meeting. Can't make either one? Email us at urbumich@gmail.com. Applicants are invited to closed rush, which is a few group events, optional coffee chats and an interview.",
  },
];
