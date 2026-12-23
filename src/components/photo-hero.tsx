import type { CSSProperties, ReactNode } from "react";
import { img } from "@/data/site";
import { photoSet } from "@/data/photo";

/**
 * Page opener with a team photo behind the headline. `photo` names two crops of the same picture, both with the
 * team in view: /images/<photo>.jpg (wide) and /images/<photo>-phone.jpg.
 * `phone` is for narrow screens: how tall the picture is, and how far down the headline starts so it clears the faces.
 */
export function PhotoHero({ photo, alt, phone, className = "", children }: { photo: string; alt: string; phone: { height: string; text: string }; className?: string; children: ReactNode }) {
  return (
    <section className={`relative flex flex-col justify-end pt-[var(--text)] lg:min-h-[min(48.1vw,616px)] lg:pt-0 ${className}`} style={{ "--shot": phone.height, "--text": phone.text } as CSSProperties}>
      <picture>
        <source media="(min-width: 1024px)" srcSet={photoSet(`/images/${photo}.jpg`, [3200])} sizes="max(1940px, 100vw)" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img srcSet={photoSet(`/images/${photo}-phone.jpg`)} sizes="100vw" src={img(`/images/${photo}-phone.jpg`) ?? undefined} alt={alt} fetchPriority="high" className="absolute inset-x-0 top-0 h-[var(--shot)] w-full object-cover object-top lg:h-full" />
      </picture>
      <div aria-hidden className="absolute inset-x-0 top-0 h-[calc(var(--shot)+2px)] bg-gradient-to-t from-ink from-2% via-ink/25 via-35% to-transparent lg:-bottom-px lg:h-auto lg:via-ink/50" />
      {children}
    </section>
  );
}
