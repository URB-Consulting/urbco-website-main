// Site-wide settings. Edit these first each semester.

export const site = {
  name: "URB Consulting",
  school: "University of Michigan",
  // Shown in the footer on every page, under "@ The University of Michigan".
  affiliations: ["School of Information", "College of Engineering", "Taubman College"],
  // Footer logos, in the same order (maize-and-white versions for the dark footer).
  // Each file is scaled so its block M is the same size and padded to the same height, so the M's line up.
  affiliationLogos: [
    { name: "University of Michigan School of Information", src: "/images/schools/umsi.png" },
    { name: "Michigan Engineering", src: "/images/schools/engineering.png" },
    { name: "Taubman College", src: "/images/schools/taubman.png" },
  ],
  headline: "Consulting for what's next.",
  // The headline reads "Consulting for" + one of these. Each new one decodes in.
  // Keep them to one short line. First one shows on load and for reduced motion.
  // The word after "Consulting for". Each one comes from a real project, which the small line under the headline names and links to.
  headlineWords: [
    { word: "what's next.", client: "18 projects", note: "startups, cities and companies", href: "/projects/" },
    { word: "e-bikes.", client: "CLIP", note: "e-bike attachment app", href: "/projects/#ebike-app-ux" },
    { word: "clean energy.", client: "Fram Energy", note: "multifamily solar market entry", href: "/projects/#multifamily-solar" },
    { word: "on-chain.", client: "40 Acres", note: "on-chain real estate go-to-market", href: "/projects/#on-chain-real-estate-gtm" },
    { word: "air quality.", client: "JustAir", note: "air quality awareness and market entry", href: "/projects/#air-quality-market-entry" },
    { word: "city hall.", client: "City of Ann Arbor", note: "municipal sustainability map", href: "/projects/#ann-arbor-resource-map" },
    { word: "drone tech.", client: "DroneDeploy", note: "ADU market-entry strategy", href: "/projects/#adu-market-entry" },
    { word: "batteries.", client: "ESSPI", note: "battery safety stakeholder strategy", href: "/projects/#battery-safety-stakeholder-strategy" },
    { word: "climate risk.", client: "Mira Intel", note: "infrastructure resilience pricing", href: "/projects/#infrastructure-resilience-pricing" },
    { word: "campuses.", client: "Hanbury", note: "digital campus planning platform", href: "/projects/#campus-planning-platform" },
    { word: "civic tech.", client: "Politics on the Go", note: "civic engagement app", href: "/projects/#civic-engagement-app" },
    { word: "smart cities.", client: "City of Detroit", note: "sustainability resources map", href: "/projects/#detroit-sustainability-map" },
  ],
  heroStyle: "parcels" as "survey" | "lens" | "parcels",
  subhead:
    "URB Consulting is the fastest-growing tech consulting club at the University of Michigan. Student teams doing strategy, software, and research for startups, cities, and companies building new technology.",

  // Recruiting
  recruitingTerm: "Winter 2027",
  // Set to a date string like "Jan 21" once known; null shows a grey placeholder.
  applicationDeadline: "Jan 23" as string | null,
  // The day applications open, like "Jan 13". Shown until applicationsOpen is true; null shows the month from rush.ts.
  applicationsOpenOn: "Jan 13" as string | null,
  // false until the application form is ready: every Apply button becomes "Applications open soon"
  // and /apply shows a holding message instead of the form. Set tallyUrl to the new form, then flip this.
  applicationsOpen: false,
  applyUrl: "/apply/",
  tallyUrl: "https://tally.so/r/J1Ryvr",
  // Background of the card the form sits on. Match it to the background set in Tally's design settings.
  tallyBackground: "#0e1117",
  interestFormUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSe_oYZDCmPuZW4uZrw5hjEQI5K_2umwy_V5C0tYw4y9y3a5Qw/viewform",

  // Members portal. Switch to https://portal.urbumich.com once its DNS record is added at Namecheap.
  portalUrl: "https://urb-portal.vercel.app",

  // Contact
  email: "urbumich@gmail.com",
  instagram: "https://instagram.com/urb.consulting",
  linkedin: "https://www.linkedin.com/company/urb-consulting",

  // Partner page contact card. null shows a grey placeholder.
  clientContact: {
    name: "Ethan Sapp" as string | null,
    title: "VP of Client Relations",
    email: "ethnsapp@umich.edu" as string | null,
    linkedin: "https://www.linkedin.com/in/ethansapp/" as string | null,
    photo: "/images/about_pics/headshots/ethan.jpg" as string | null,
  },
};

// Base for image paths. Empty in production (images live in /public/images like today).
// The preview build sets NEXT_PUBLIC_IMG_BASE=https://urbumich.com so the live photos show.
export const IMG_BASE = process.env.NEXT_PUBLIC_IMG_BASE ?? "";
export const img = (path: string | null | undefined) => (path ? IMG_BASE + path : null);

// One word each. The URB cube at the left of the bar is Home; Join is the maize button at the right.
export const nav: { href: string; label: string }[] = [
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "Team" },
  { href: "/partner/", label: "Partner" },
];
export const joinLink = { href: "/join/", label: "Join" };
