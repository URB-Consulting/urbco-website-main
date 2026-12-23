// About page. photo: path under /images, or null for a grey placeholder.

export type Person = { name: string | null; role: string; photo?: string | null; linkedin?: string | null };

// Spring 2027 e-board. Headshots: run `scripts/headshot.sh <photo> <firstname>` from site/;
// until a file exists the card shows a grey placeholder.
// List in any order: the page shows the President first, then everyone else by last name.
const board: Person[] = [
  { name: "Yoshi Sarkar", role: "President", photo: "/images/about_pics/headshots/yoshi.jpg", linkedin: "https://www.linkedin.com/in/yoshi-sarkar/" },
  { name: "Charles Agnew", role: "VP Finance", photo: "/images/about_pics/headshots/charles.jpg", linkedin: "https://www.linkedin.com/in/charles-agnew-75bba138a/" },
  { name: "Rahul Boaz", role: "VP External Affairs", photo: "/images/about_pics/headshots/rahul.jpg", linkedin: "https://www.linkedin.com/in/rahulboaz/" },
  { name: "Ethan Sapp", role: "VP Client Relations", photo: "/images/about_pics/headshots/ethan.jpg", linkedin: "https://www.linkedin.com/in/ethansapp/" },
  { name: "Natalie Beckman", role: "VP Community", photo: "/images/about_pics/headshots/natalie.jpg", linkedin: "https://www.linkedin.com/in/natalie-beckman/" },
  { name: "Arunima Vasudev", role: "VP Professional Development", photo: "/images/about_pics/headshots/arunima.jpg", linkedin: "https://www.linkedin.com/in/arunima-vasudev/" },
  { name: "Joyce Kim", role: "VP Marketing", photo: "/images/about_pics/headshots/joyce.jpg", linkedin: "https://www.linkedin.com/in/joyce-kim-341176378/" },
  { name: "Alexa Kahn", role: "VP Recruitment", photo: "/images/about_pics/headshots/alexa.jpg", linkedin: "https://www.linkedin.com/in/alexa-kahn-b19700284/" },
];

const lastName = (p: Person) => (p.name ?? "").split(" ").slice(-1)[0];
export const eboard: Person[] = [...board].sort(
  (a, b) => Number(b.role === "President") - Number(a.role === "President") || lastName(a).localeCompare(lastName(b)),
);

// The small round avatars on the client-team cards use a square crop centered on the face
// (public/images/about_pics/avatars/, made by scripts/avatars.sh from each headshot).
export const avatar = (photo: string | null | undefined) => photo?.replace(/\/headshots\/(.+)\.\w+$/, "/avatars/$1.jpg") ?? null;

export type Team = { client: string | null; url?: string; blurb: string | null; members: Person[] };

// Current semester's project teams. The first member is the PM; for analysts, role is their major.
// Short term label for the heading, e.g. "F26 Client Teams".
export const teamsTag = "F26";
export const teams: Team[] = [
  {
    client: "Urban Solar",
    blurb: "A partner portal and order tool for North America's leading maker of solar-powered bus stop lighting, at 30,000+ stops.",
    members: [
      { name: "Ethan Sapp", role: "Project Manager", photo: "/images/about_pics/headshots/ethan.jpg" },
      { name: "Henry Parker", role: "Urban Technology", photo: "/images/about_pics/headshots/henry.png" },
      { name: "Julia Rogers", role: "Economics", photo: "/images/about_pics/headshots/julia.jpg" },
      { name: "Skylar Vanhecke", role: "Physics", photo: "/images/about_pics/headshots/skylar-vanhecke.jpg" },
      { name: "Richard Geng", role: "Computer Science", photo: "/images/about_pics/headshots/richard-geng.jpg" },
    ],
  },
  {
    client: "Throne Labs",
    blurb: "A funding playbook, city comparisons, and financial models to help cities pay to keep public restrooms running.",
    members: [
      { name: "Yoshi Sarkar", role: "Project Manager", photo: "/images/about_pics/headshots/yoshi.jpg" },
      { name: "Amy Mei", role: "Economics", photo: "/images/about_pics/headshots/amy-mei.jpg" },
      { name: "Shivani Angadi", role: "IOE", photo: "/images/about_pics/headshots/shivani-angadi.jpg" },
      { name: "Ashu Mathiyazhagan", role: "Business", photo: "/images/about_pics/headshots/ashu-mathiyazhagan.jpg" },
      { name: "Akaash Ejantkar", role: "Economics", photo: "/images/about_pics/headshots/akaash-ejantkar.jpg" },
      { name: "Julian Deines", role: "Civil Engineering", photo: "/images/about_pics/headshots/julian-deines.jpg" },
    ],
  },
  {
    client: "Adobe",
    blurb: "User research across Michigan to turn students into monthly users of Adobe Student Spaces in Acrobat.",
    members: [
      { name: "Charles Agnew", role: "Project Manager", photo: "/images/about_pics/headshots/charles.jpg" },
      { name: "Jared Meryn", role: "Economics + IA", photo: "/images/about_pics/headshots/jared-meryn.jpg" },
      { name: "Reese Atwater", role: "Economics", photo: "/images/about_pics/headshots/reese-atwater.jpg" },
      { name: "Tyler Endres", role: "Business", photo: "/images/about_pics/headshots/tyler-endres.jpg" },
      { name: "Kate Dudnick", role: "Data Science", photo: "/images/about_pics/headshots/kate-dudnick.jpg" },
      { name: "Hayden Beaver", role: "Business", photo: "/images/about_pics/headshots/hayden-beaver.jpg" },
    ],
  },
  {
    client: "Chip Motors",
    blurb: "Go-to-market strategy, research, and product work for a Miami startup's street-legal electric vehicle ahead of launch.",
    members: [
      { name: "Raj Dixit", role: "Project Manager", photo: "/images/about_pics/headshots/raj-dixit.jpg" },
      { name: "Natalie Beckman", role: "Economics", photo: "/images/about_pics/headshots/natalie.jpg" },
      { name: "Marek Alent", role: "Business", photo: "/images/about_pics/headshots/marek-alent.jpg" },
      { name: "Gigi Ritter", role: "Computer Science", photo: "/images/about_pics/headshots/giselle.jpg" },
      { name: "Ritvik Goyal", role: "Computer Engineering", photo: "/images/about_pics/headshots/ritvik-goyal.jpg" },
    ],
  },
  {
    client: "World Economic Forum",
    blurb: "A Brain Economy Playbook for cities, with strategies for Houston and Santiago and a prototype online diagnostic.",
    members: [
      { name: "Alexa Kahn", role: "Project Manager", photo: "/images/about_pics/headshots/alexa.jpg" },
      { name: "Alira Walker", role: "Math", photo: "/images/about_pics/headshots/alira-walker.jpg" },
      { name: "Everett Wang", role: "Political Science + Data Science", photo: "/images/about_pics/headshots/everett-wang.jpg" },
      { name: "Ishan Patel", role: "Engineering", photo: "/images/about_pics/headshots/ishan-patel.jpg" },
      { name: "Shaurya Sharma", role: "Computer Science", photo: "/images/about_pics/headshots/shaurya-sharma.jpg" },
    ],
  },
  {
    client: "SpaceLab / ULI",
    blurb: "A resource guide and website for underrepresented real estate developers across Metro Detroit.",
    members: [
      { name: "Sofia Boussouf", role: "Project Manager", photo: "/images/about_pics/headshots/sofia-boussouf.jpg" },
      { name: "Analu Jahi", role: "Urban Technology", photo: "/images/about_pics/headshots/analu-jahi.jpg" },
      { name: "Kate Liechty", role: "Urban Technology", photo: "/images/about_pics/headshots/kate-liechty.jpg" },
      { name: "Charlie Zast", role: "Urban Technology", photo: "/images/about_pics/headshots/charlie-zast.jpg" },
      { name: "Gianna Gentile", role: "Actuarial Mathematics", photo: "/images/about_pics/headshots/gianna-gentile.jpg" },
      { name: "Ryan Panepucci", role: "Economics + Statistics", photo: "/images/about_pics/headshots/ryan-panepucci.jpg" },
    ],
  },
];
