import type { Metadata } from "next";
import "./globals.css";
import { Footer, Nav, SmoothScroll } from "@/components/chrome";
import { GeistMono, GeistSans } from "@/lib/fonts";
import { site } from "@/data/site";

export const metadata: Metadata = {
  metadataBase: new URL("https://urbumich.com"),
  title: { default: "URB Consulting | UMich Tech Consulting Club", template: "%s | URB Consulting" },
  description:
    "The fastest-growing tech consulting club at the University of Michigan. Student teams do strategy, software and research projects for startups, cities and Fortune 500 companies like Adobe.",
  openGraph: {
    title: "URB Consulting | UMich Tech Consulting Club",
    description: "The fastest-growing tech consulting club at the University of Michigan. Student teams do strategy, software and research projects for startups, cities and Fortune 500 companies like Adobe.",
    url: "https://urbumich.com/",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: ["URB", "URB UMich", "URB Consulting at the University of Michigan"],
  url: "https://urbumich.com/",
  logo: "https://urbumich.com/images/urb-logo.png",
  email: site.email,
  description: "The fastest-growing tech consulting club at the University of Michigan. Student teams do strategy, software and research projects for startups, cities and Fortune 500 companies like Adobe.",
  parentOrganization: { "@type": "CollegeOrUniversity", name: "University of Michigan", url: "https://umich.edu" },
  location: { "@type": "Place", name: "Ann Arbor, Michigan" },
  sameAs: [site.instagram, site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-maize focus:px-4 focus:py-2 focus:text-ink">Skip to content</a>
        <SmoothScroll />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        {/* Tells Google what URB is (a student org at U-M) and ties the site to its Instagram and LinkedIn. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
