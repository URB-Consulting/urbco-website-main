// Every client project. Order = order on the Projects page.
// `featured` puts a project in the Projects page stack and the homepage list (lower = first).
// lat/lng place the pin on the map automatically.

export type Domain = "Mobility" | "Real Estate" | "Energy" | "Architecture" | "Government" | "Civic Tech" | "Product";

export type Project = {
  id: string;
  partner: string;
  /** Partner's website. null = no live site; the name shows without a link. */
  partnerUrl: string | null;
  domain: Domain;
  /** Kind of work, shown on the homepage list. Same names as the services on the Partner page. */
  work?: string;
  city: string;
  lat: number;
  lng: number;
  title: string;
  short: string;
  description: string;
  tags: string[];
  featured?: number;
  image?: string | null; // deliverable screenshot; null = grey placeholder
  /** Client logo, e.g. "/images/clients/fram.svg". Without one, the Partner page shows the name as a wordmark. */
  logo?: string | null;
  /** Set on this semester's projects, which are still underway; the card shows it as a badge. */
  current?: string;
  /** false leaves the project off the US map (e.g. a client outside the US); it still shows in the grid. */
  onMap?: boolean;
};

export const domains: Domain[] = ["Mobility", "Real Estate", "Energy", "Architecture", "Government", "Civic Tech", "Product"];

const DETROIT = { city: "Detroit, MI", lat: 42.3314, lng: -83.0458 };
const NYC = { city: "New York City, NY", lat: 40.7128, lng: -74.006 };

const NOW = "In progress · Fall 2026";

export const projects: Project[] = [
  // Fall 2026 client teams (see team.ts). Move `current` off each once its work wraps up.
  {
    id: "chip-ev-gtm",
    current: NOW,
    partner: "Chip Motors",
    partnerUrl: null,
    logo: "/images/clients/chip.png",
    domain: "Mobility",
    city: "Miami, FL", lat: 25.7617, lng: -80.1918,
    title: "Pre-Launch EV Strategy and Product Build",
    short: "Go-to-market and product work for a pre-launch EV",
    description:
      "Go-to-market positioning, research, and product development for a Miami startup's street-legal electric vehicle for short trips, working directly with its co-founder and CTO.",
    tags: ["GTM", "Product Development", "Research"],
  },
  {
    id: "detroit-developer-resource-guide",
    current: NOW,
    partner: "SpaceLab / ULI",
    partnerUrl: null,
    logo: "/images/clients/spacelab-uli.png",
    domain: "Real Estate",
    ...DETROIT,
    title: "Resource Guide for Detroit Developers",
    short: "Resource guide for underrepresented developers",
    description:
      "Mapping the development process and organizing funding and technical-assistance resources into an easy-to-use website for underrepresented real estate developers across Metro Detroit.",
    tags: ["Web Development", "Research", "Real Estate"],
  },
  {
    id: "solar-bus-stop-order-tool",
    current: NOW,
    partner: "Urban Solar",
    partnerUrl: null,
    logo: "/images/clients/urbansolar.png",
    domain: "Energy",
    city: "Victoria, BC", lat: 48.4284, lng: -123.3656,
    title: "Partner Portal and Order Tool",
    short: "Partner portal for solar bus stop lighting",
    description:
      "Designing a partner portal and order tool that routes orders straight to engineering for North America's leading maker of solar-powered bus stop lighting, installed at 30,000+ stops for 200+ transit agencies.",
    tags: ["Product Design", "Operations", "Data Strategy"],
  },
  {
    id: "adobe-student-spaces",
    featured: 1,
    current: NOW,
    partner: "Adobe",
    partnerUrl: "https://www.adobe.com",
    logo: "/images/clients/adobe.svg",
    domain: "Product",
    work: "Product",
    city: "San Jose, CA", lat: 37.3382, lng: -121.8863,
    title: "Growing Adobe's AI Study Hub",
    short: "Student growth strategy for Adobe's AI study hub",
    description:
      "Interviewing students across Michigan about Student Spaces, Adobe's new AI study hub in Acrobat that turns class notes into flashcards, quizzes, and podcasts, to find where it fits their week and how to turn first-time users into monthly ones.",
    tags: ["User Research", "Product Strategy", "AI"],
  },
  {
    id: "wef-brain-economy-playbook",
    featured: 2,
    current: NOW,
    partner: "World Economic Forum",
    partnerUrl: "https://www.weforum.org",
    logo: "/images/clients/wef.svg",
    domain: "Government",
    work: "Research",
    ...NYC,
    title: "Brain Economy Playbook",
    short: "A brain-health playbook for cities",
    description:
      "Building a playbook, action strategies for Houston and Santiago, and a prototype online diagnostic that cities can use to strengthen brain health and economic resilience.",
    tags: ["Policy Research", "Strategy", "Prototype"],
  },
  {
    id: "throne-restroom-funding",
    featured: 5,
    current: NOW,
    partner: "Throne Labs",
    partnerUrl: null,
    logo: "/images/clients/throne.svg",
    domain: "Government",
    work: "Strategy",
    city: "Washington, D.C.", lat: 38.9072, lng: -77.0369,
    title: "Restroom Operations Funding Playbook",
    short: "How cities can fund public restrooms",
    description:
      "Comparing how U.S. cities fund ongoing public restroom operations, from utility funding to special districts and tourism revenue, with financial models and a playbook cities can use.",
    tags: ["Policy", "Finance", "Strategy"],
  },
  {
    id: "adu-market-entry",
    featured: 3,
    partner: "DroneDeploy",
    partnerUrl: "https://www.dronedeploy.com",
    logo: "/images/clients/dronedeploy.svg",
    domain: "Architecture",
    work: "Strategy",
    city: "San Francisco, CA", lat: 37.7749, lng: -122.4194,
    title: "ADU Market-Entry GTM Strategy",
    short: "ADU market-entry strategy for California",
    description:
      "Conducted policy research and developed a go-to-market strategy for DroneDeploy's entry into California's accessory dwelling unit market.",
    tags: ["GTM", "Market Research", "Housing Policy"],
  },
  {
    id: "detroit-sustainability-map",
    featured: 4,
    logo: "/images/clients/detroit.svg",
    partner: "City of Detroit",
    partnerUrl: "https://detroitmi.gov/government/mayors-office/office-sustainability",
    domain: "Government",
    work: "Software",
    ...DETROIT,
    title: "Sustainability Resources Map",
    short: "Sustainability map for the Office of Sustainability",
    description:
      "Built a web-based sustainability resource map and developed community outreach recommendations to help Detroit residents live more sustainably.",
    tags: ["Web Development", "Community Outreach", "Sustainability"],
  },
  {
    id: "on-chain-real-estate-gtm",
    partner: "40 Acres",
    partnerUrl: "https://www.40acresapp.com",
    logo: "/images/clients/40acres.png",
    domain: "Real Estate",
    ...DETROIT,
    title: "On-Chain Real Estate GTM Strategy",
    short: "Go-to-market for on-chain community real estate",
    description:
      "Built a ground-up go-to-market strategy, conducted policy research, and positioned 40 Acres' community real estate ownership platform.",
    tags: ["GTM", "Policy Research", "Market Positioning"],
  },
  {
    id: "ebike-app-ux",
    logo: "/images/clients/clip.svg",
    partner: "CLIP",
    partnerUrl: "https://clip.bike",
    domain: "Mobility",
    ...NYC,
    title: "E-Bike Attachment App UX Research",
    short: "App design for a portable e-bike upgrade",
    description:
      "Conducted UX research and designed a mobile app integrating the hardware and software experience for CLIP's portable e-bike upgrade.",
    tags: ["UX Research", "Product Design"],
  },
  {
    id: "campus-planning-platform",
    partner: "Hanbury",
    partnerUrl: "https://hanbury.design",
    logo: "/images/clients/hanbury.png",
    domain: "Architecture",
    city: "Norfolk, VA", lat: 36.8508, lng: -76.2859,
    title: "Digital Campus Planning Platform",
    short: "Digital campus planning platform",
    description:
      "Conducted UX research and built a web platform that digitized part of Hanbury's campus planning process.",
    tags: ["UX Research", "Web Development", "Campus Planning"],
  },
  {
    id: "infrastructure-resilience-pricing",
    partner: "Mira Intel",
    partnerUrl: "https://miraintel.com",
    logo: "/images/clients/mira.png",
    domain: "Real Estate",
    ...NYC,
    title: "Infrastructure Resilience Pricing Strategy",
    short: "Pricing for drone-based infrastructure resilience",
    description:
      "Built a tiered pricing strategy and financial model for Mira Intel's drone-based infrastructure resilience platform.",
    tags: ["Financial Modeling", "Pricing Strategy"],
  },
  {
    id: "multifamily-solar",
    logo: "/images/clients/fram.png",
    partner: "Fram Energy",
    partnerUrl: "https://www.framenergy.com",
    domain: "Energy",
    city: "Los Angeles, CA", lat: 34.0522, lng: -118.2437,
    title: "Multifamily Solar Market Entry",
    short: "Multifamily solar market entry",
    description:
      "Developed a go-to-market strategy for Fram Energy's solar billing software to enter California's multifamily real estate market.",
    tags: ["GTM", "Market Entry", "Multifamily Solar"],
  },
  {
    id: "ann-arbor-resource-map",
    partner: "City of Ann Arbor",
    partnerUrl: "https://www.a2gov.org/sustainability-innovations-home/",
    logo: "/images/clients/annarbor.svg",
    domain: "Government",
    city: "Ann Arbor, MI", lat: 42.2808, lng: -83.743,
    title: "Municipal Sustainability Resource Map",
    short: "Sustainability resource map",
    description:
      "Designed and built a web-based map that helps Ann Arbor residents discover local sustainability resources.",
    tags: ["Web Development", "GIS", "Government"],
  },
  {
    id: "air-quality-market-entry",
    logo: "/images/clients/justair.svg",
    partner: "JustAir",
    partnerUrl: "https://www.justair.co",
    domain: "Civic Tech",
    ...DETROIT,
    title: "Air Quality Awareness & Market Entry",
    short: "Air quality awareness and market entry",
    description:
      "Led user segmentation, product strategy, and market-entry planning for JustAir's expansion across Wayne County.",
    tags: ["User Research", "Product Strategy", "Market Entry"],
  },
  {
    id: "battery-safety-stakeholder-strategy",
    partner: "ESSPI",
    partnerUrl: "https://esspi.com",
    logo: "/images/clients/esspi.png",
    domain: "Energy",
    ...DETROIT,
    title: "Battery Safety Stakeholder Strategy",
    short: "Battery safety stakeholder strategy",
    description:
      "Conducted stakeholder research and developed a marketing strategy to support ESSPI's collaboration with university partners.",
    tags: ["Stakeholder Research", "Marketing Strategy"],
  },
  {
    id: "campus-gtm",
    partner: "CLIP",
    partnerUrl: "https://clip.bike",
    logo: "/images/clients/clip.svg",
    domain: "Mobility",
    ...NYC,
    title: "Campus Market GTM Strategy",
    short: "Campus go-to-market strategy",
    description:
      "Conducted user research and developed a go-to-market strategy for bringing CLIP's e-bike upgrade to college students.",
    tags: ["User Research", "GTM"],
  },
  {
    id: "civic-engagement-app",
    partner: "Politics on the Go",
    partnerUrl: null, // politicsonthego.info stopped resolving (Dec 2026)
    logo: "/images/clients/pogo.png",
    domain: "Civic Tech",
    ...DETROIT,
    title: "Civic Engagement App UX Research",
    short: "Civic engagement app",
    description:
      "Led UX research and designed an app that makes political information more accessible and helps students stay informed.",
    tags: ["UX Research", "Civic Tech"],
  },
];

export const featured = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featured ?? 0) - (b.featured ?? 0));

// Every client we've worked with, current ones included (each name once). Feeds the logo strips.
// Featured clients first, then everyone else in Projects-page order.
export const clientNames = [...new Set([...projects].sort((a, b) => (a.featured ?? 99) - (b.featured ?? 99)).map((p) => p.partner))];
