import { img } from "@/data/site";

// The WebP copies scripts/photos.mjs makes: /images/a.jpg -> /images/sized/a.jpg-800.webp
const WIDTHS = [160, 480, 800, 1280, 1920]; // keep in step with scripts/photos.mjs

export const sized = (path: string, width: number) => img(`${path.replace("/images/", "/images/sized/")}-${width}.webp`)!;

/** srcSet for a photo in /images, or undefined for anything else (SVGs, logos, other sites). */
export const photoSet = (path: string | null | undefined, extra: number[] = []) =>
  path && /^\/images\/.+\.(jpe?g|png|webp)$/i.test(path) ? [...WIDTHS, ...extra].map((w) => `${sized(path, w)} ${w}w`).join(", ") : undefined;
