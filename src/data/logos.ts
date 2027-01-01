// Company logos as single-colour silhouettes (alpha masks), from urbumich.com.
// Rendered with CSS mask-image so they can be grey; `color` is the full-color version shown on hover
// (same shape, tuned for the dark page).
// w/h are display size in px (files are 2x).
export type Logo = { name: string; src: string; w: number; h: number; color: string };

export const companyLogos: Logo[] = [
  // Row one. Rows start with their first logos on screen: lead with a big name, then keep mixing big and smaller ones.
  { name: "Microsoft", w: 32, h: 32, src: "/images/logos/microsoft.png", color: "/images/logos/microsoft-color.webp" },
  { name: "McKinsey", w: 79.5, h: 24.5, src: "/images/logos/mckinsey.webp", color: "/images/logos/mckinsey-color.webp" },
  { name: "FTI Consulting", w: 99, h: 19.5, src: "/images/logos/fti-consulting.webp", color: "/images/logos/fti-consulting-color.webp" },
  { name: "Amazon", w: 76, h: 25.5, src: "/images/logos/amazon.webp", color: "/images/logos/amazon-color.webp" },
  { name: "Baringa", w: 87.5, h: 22.5, src: "/images/logos/baringa.webp", color: "/images/logos/baringa-color.webp" },
  { name: "Tesla", w: 24.5, h: 32, src: "/images/logos/tesla.webp", color: "/images/logos/tesla-color.webp" },
  { name: "EY", w: 32, h: 32, src: "/images/logos/ey.svg", color: "/images/logos/ey-color.svg" },
  { name: "Lucid", w: 172.5, h: 11.5, src: "/images/logos/lucid.webp", color: "/images/logos/lucid-color.webp" },
  { name: "Adobe", w: 35, h: 32, src: "/images/logos/adobe.png", color: "/images/logos/adobe-color.webp" },
  { name: "Colliers", w: 56.5, h: 32, src: "/images/logos/colliers.webp", color: "/images/logos/colliers-color.webp" },
  { name: "Qualcomm", w: 103, h: 19, src: "/images/logos/qualcomm.webp", color: "/images/logos/qualcomm-color.webp" },
  { name: "SMBC", w: 84, h: 23.5, src: "/images/logos/smbc.webp", color: "/images/logos/smbc-color.webp" },
  { name: "Accenture", w: 30.5, h: 32, src: "/images/logos/accenture.png", color: "/images/logos/accenture-color.webp" },
  { name: "Datadog", w: 32, h: 32, src: "/images/logos/datadog.webp", color: "/images/logos/datadog-color.webp" },
  { name: "Hanbury", w: 42, h: 32, src: "/images/logos/hanbury.png", color: "/images/logos/hanbury-color.webp" },
  { name: "Southwest", w: 116, h: 17, src: "/images/logos/southwest.webp", color: "/images/logos/southwest-color.webp" },
  // Row two.
  { name: "S&P Global", w: 101, h: 22, src: "/images/logos/sp-global.svg", color: "/images/logos/sp-global-color.svg" },
  { name: "KPMG", w: 69.5, h: 28, src: "/images/logos/kpmg.webp", color: "/images/logos/kpmg-color.webp" },
  { name: "Alvarez & Marsal", w: 40.5, h: 36, src: "/images/logos/alvarez-marsal.svg", color: "/images/logos/alvarez-marsal-color.svg" },
  { name: "Deloitte", w: 110, h: 21, src: "/images/logos/deloitte.svg", color: "/images/logos/deloitte-color.svg" },
  { name: "Coinbase", w: 32, h: 32, src: "/images/logos/coinbase.webp", color: "/images/logos/coinbase-color.webp" },
  { name: "Brookfield", w: 66.5, h: 29.5, src: "/images/logos/brookfield.webp", color: "/images/logos/brookfield-color.webp" },
  { name: "UBS", w: 70.5, h: 27, src: "/images/logos/ubs.webp", color: "/images/logos/ubs-color.webp" },
  { name: "Insight2Profit", w: 120.5, h: 18, src: "/images/logos/insight2profit.svg", color: "/images/logos/insight2profit-color.svg" },
  { name: "GM", w: 32, h: 32, src: "/images/logos/gm.webp", color: "/images/logos/gm-color.webp" },
  { name: "AECOM", w: 92.5, h: 20.5, src: "/images/logos/aecom.webp", color: "/images/logos/aecom-color.webp" },
  { name: "Wells Fargo", w: 32, h: 32, src: "/images/logos/wells-fargo.svg", color: "/images/logos/wells-fargo-color.svg" },
  { name: "Intuit", w: 77.5, h: 24.5, src: "/images/logos/intuit.webp", color: "/images/logos/intuit-color.webp" },
  { name: "Ally", w: 56, h: 32, src: "/images/logos/ally.webp", color: "/images/logos/ally-color.webp" },
  { name: "Bank of America", w: 59, h: 32, src: "/images/logos/bank-of-america.png", color: "/images/logos/bank-of-america-color.webp" },
  { name: "Brookings", w: 125, h: 15.5, src: "/images/logos/brookings.webp", color: "/images/logos/brookings-color.webp" },
  { name: "McDonald's", w: 36.5, h: 32, src: "/images/logos/mcdonalds.webp", color: "/images/logos/mcdonalds-color.webp" },
  { name: "Dick's", w: 71, h: 27, src: "/images/logos/dicks.webp", color: "/images/logos/dicks-color.webp" },
];
