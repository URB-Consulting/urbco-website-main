// Homepage + shared content. photo: null = grey placeholder.

// focus: which part of the photo stays in frame when it's cropped, as a CSS object-position
// ("center 20%" keeps more of the top). Defaults to the center.
export type Shot = { when: string; place: string; photo: string | null; focus?: string };

// Photos the homepage frame steps through.
export const heroShots: Shot[] = [
  { when: "URB Consulting", place: "Our members", photo: "/images/URB_heroshot.JPG", focus: "center 18%" },
  { when: "NYC trek · Fall 2026", place: "Madison Energy, New York", photo: "/images/nyc-rooftop-f26.jpg", focus: "center 70%" },
  { when: "NYC trek · Fall 2026", place: "New York", photo: "/images/nyc-trek-f26-group.jpg", focus: "center 40%" },
  { when: "Chicago trek · Winter 2026", place: "Chicago", photo: "/images/chicago-trek-w26.jpg", focus: "center 62%" },
  { when: "Fall 2025", place: "JPMorganChase HQ, New York", photo: "/images/jpmcf25.jpeg" },
  { when: "Fall 2025", place: "Newlab, Brooklyn", photo: "/images/newlabf25.jpeg" },
  { when: "Winter 2025", place: "Newlab, Detroit", photo: "/images/IMG_0545.JPG" },
];

export const pillars = [
  { title: "Client projects", body: "A semester on a project team with a real client: go-to-market, web and app builds, product strategy, data, UI/UX, policy research, and market entry." },
  { title: "Professional development", body: "Treks and speaker events with leading companies in consulting and tech, planned so you learn as much as possible." },
  { title: "Analyst training", body: "Resume building, communication, decks, and the professional skills you'll use in your first internship." },
  { title: "Community", body: "We prioritize our community above all else. Join URB and meet your new best friends!" },
];

export const nycTrek2026 = ["Throne Labs", "FTI Consulting", "Madison Energy Infrastructure", "Baringa", "Adobe", "Uber"];

// Kept different from heroShots so no photo shows twice on the homepage.
export const trekCards: Shot[] = [
  { when: "Fall 2026", place: "Adobe, NYC", photo: "/images/adobe-f26.jpg" },
  { when: "Fall 2026", place: "Baringa, NYC", photo: "/images/baringa-f26.jpg" },
  { when: "Fall 2026", place: "Uber, NYC", photo: "/images/uber-f26.jpg" },
];

// "Life at URB": two rows that slide in opposite directions, so add as many as you like.
// focus works like Shot.focus above: what stays in frame when a tall photo is cropped to the 4:3 tile.
export type CommunityPhoto = { src: string; focus?: string };
export const community: CommunityPhoto[][] = [
  [
    { src: "/images/nyc-trek-f26-lunch.jpg" },
    { src: "/images/community/social-f26-3.jpg" },
    { src: "/images/pic4.jpeg" },
    { src: "/images/community/nyc-f25-1.jpg", focus: "center 60%" },
    { src: "/images/pic5.jpeg" },
    { src: "/images/community/social-f26-5.jpg" },
  ],
  [
    { src: "/images/social-f26-1.jpg" },
    { src: "/images/pic6.JPEG", focus: "center 30%" },
    { src: "/images/community/social-f26-4.jpg" },
    { src: "/images/pic3.jpeg" },
    { src: "/images/community/nyc-f25-2.jpg", focus: "center 55%" },
    { src: "/images/pic1.jpeg" },
    { src: "/images/community/social-f26-6.jpg" },
  ],
];

export const testimonials = [
  {
    quote:
      "URB gave me the confidence to lead a team of people with completely different strengths and approaches, and to genuinely value what each of them brought to the table. That independence carried straight into my first internship, where I could take ownership of my work from day one.",
    name: "Giselle Ritter",
    detail: "Computer Science, 2028",
    photo: "/images/about_pics/headshots/giselle.jpg",
  },
  {
    quote:
      "URB's culture of kindness paired with high expectations makes it the best filter for meeting genuinely interesting, capable people. Some of my closest friends at Michigan came from my project team. Joining URB has been nothing but a win.",
    name: "Henry Parker",
    detail: "Urban Technology, 2029",
    photo: "/images/about_pics/headshots/henry.png",
  },
];

// "Placements" on the home page: companies where members have worked or interned. Logos live in logos.ts (grey silhouettes that show their real colors on hover).
export const companies = [
  "Microsoft", "Bank of America", "Adobe", "Accenture", "Baringa", "FTI Consulting", "Datadog",
  "Colliers", "Lucid", "Coinbase", "SMBC", "KPMG", "McKinsey", "Tesla",
  "Ally", "UBS", "McDonald's", "Qualcomm", "AECOM", "Southwest", "Brookfield",
  "Brookings", "Hanbury", "GM", "Amazon", "Dick's", "Intuit",
];

export const hackTheLease = {
  when: "November 2026",
  photo: "/images/hack-the-lease-f26.jpg" as string | null,
  // Phones: a wide crop of the same photo, centered on the slide.
  photoPhone: "/images/hack-the-lease-slide.jpg" as string | null,
  body:
    "URB's hackathon, sponsored by student housing firm Hackberry Lane and run with the Michigan Real Estate Club. 18 teams from across the university built platforms for a real student housing problem and competed for a $3,000 prize in front of industry judges.",
};

export const services = [
  {
    name: "Product",
    head: "User research to product decisions",
    gets: ["Customer and user interviews", "Journey maps and key insights", "Growth and product recommendations", "Wireframes or a clickable prototype when you need one"],
    projectId: "adobe-student-spaces",
  },
  {
    name: "Strategy",
    head: "Go-to-market, market entry, and pricing",
    gets: ["Market sizing and competitive landscape", "A go-to-market or market-entry plan", "Pricing options with a financial model", "A final deck and presentation"],
    projectId: "adu-market-entry",
  },
  {
    name: "Software",
    head: "Web platforms, maps, and internal tools",
    gets: ["A working web tool your team can use", "Source code and documentation", "UX research behind the design"],
    projectId: "detroit-sustainability-map",
  },
  {
    name: "Research",
    head: "Users, stakeholders, and policy",
    gets: ["User or stakeholder interviews", "Segmentation and key insights", "A policy or regulation scan", "Recommendations you can act on"],
    projectId: "wef-brain-economy-playbook",
  },
];

export const phases = [
  { weeks: "Weeks 1–2", name: "Scope", body: "A kickoff call to agree on the question, the deliverables, and what success looks like." },
  { weeks: "Weeks 3–6", name: "Research", body: "Interviews, market and policy research, and data gathering, with a midpoint check-in." },
  { weeks: "Weeks 7–11", name: "Build", body: "Models, prototypes, code, and recommendations, reviewed with you along the way." },
  { weeks: "Weeks 12–13", name: "Deliver", body: "A final presentation and a full handoff of everything the team built." },
];

// A quote from a past client for the Partner page. null hides the card until there is a real one.
export const clientQuote = null as { quote: string; name: string; title: string; photo: string | null } | null;

// Partner-page FAQ: the questions companies ask before reaching out.
export const partnerFaq = [
  {
    q: "When do projects start, and when should we reach out?",
    a: "Projects run for a full semester, starting in September (Fall) and January (Winter). Reach out a month or two before the semester starts so we can scope the project and staff the right team. If you're too late for one semester, we'll plan for the next.",
  },
  {
    q: "Who works on our project?",
    a: "A project manager and three to five analysts, picked for the skills your project needs: strategy, software, research, or design. The same team stays with you for the whole semester.",
  },
  {
    q: "How much of our time does it take?",
    a: "About 30 minutes a week for a check-in call with the team, plus a kickoff, a midpoint review, and the final presentation.",
  },
  {
    q: "Who owns the work, and can you keep things confidential?",
    a: "Everything the team builds is handed over to you at the end of the semester. If your project involves sensitive information, tell us up front and we'll agree on how it's handled, including signing an NDA if you need one.",
  },
  {
    q: "What kinds of organizations do you work with?",
    a: "Startups, established companies, nonprofits, and cities. If there's a real question to answer or something to build, we'd like to hear about it.",
  },
];

export const clientAsks = [
  "One point of contact for the semester",
  "Regular short check-in calls with the team",
  "Access to the data or people the team needs",
  "Time for a final presentation",
];
