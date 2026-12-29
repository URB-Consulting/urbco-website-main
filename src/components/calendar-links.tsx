"use client";

import { rushFeed } from "@/data/rush";

/** This browser's own copy of the calendar link, so the portal can count subscribers. The same one every time it's pressed. */
function ownLink() {
  const key = "rush-calendar";
  let id: string | null = null;
  try { id = localStorage.getItem(key); } catch { /* private browsing */ }
  if (!id) {
    id = crypto.randomUUID();
    try { localStorage.setItem(key, id); } catch { /* still works, just not remembered */ }
  }
  return rushFeed.counted(id);
}

/** Without JavaScript these open the plain feed, which works the same but isn't counted. */
export function CalendarLinks() {
  const cls = "px-5 py-3.5 font-semibold transition-colors hover:text-maize";
  return (
    <>
      <a href={rushFeed.google(rushFeed.plain)} onClick={(e) => { e.currentTarget.href = rushFeed.google(ownLink()); }} target="_blank" rel="noreferrer" className={cls}>Google Calendar<span className="block text-sm font-normal text-dim">Computer only</span></a>
      <a href={rushFeed.plain} onClick={(e) => { e.currentTarget.href = ownLink(); }} className={`border-t border-line ${cls}`}>Apple Calendar or Outlook</a>
    </>
  );
}
