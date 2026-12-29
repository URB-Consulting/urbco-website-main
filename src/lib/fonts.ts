import localFont from "next/font/local";

// Geist, trimmed to Latin letters and the symbols the site uses so it loads fast (from the geist package, with pyftsubset).
// Display is "block" on purpose: the package's "swap" shows Arial until Geist arrives, and Arial has no 900 weight,
// so headlines flashed thin and then jumped to heavy.
export const GeistSans = localFont({
  src: "../fonts/Geist.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "block",
});

export const GeistMono = localFont({
  src: "../fonts/GeistMono.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
  display: "block",
  adjustFontFallback: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});
