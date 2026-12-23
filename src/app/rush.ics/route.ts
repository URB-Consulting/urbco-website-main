import { openRush, scheduleOut } from "@/data/rush";

// The rush calendar people subscribe to from /join. It is rebuilt from src/data/rush.ts on every deploy,
// so changing a date there updates everyone's calendar. Events show up once they have a `calendar` or `feed` time.
// Open rush only: anyone can subscribe, and closed rush is by invitation, so its events must never be added here.
export const dynamic = "force-static";

const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
const time = (s: string) => s.replace(/[-:]/g, "") + "00";

/** Calendar files allow 75 bytes a line; longer lines continue on the next one after a space. */
function fold(line: string) {
  const out: string[] = [];
  let cur = "";
  for (const ch of line) {
    if (Buffer.byteLength(cur + ch) > 74) { out.push(cur); cur = ""; }
    cur += ch;
  }
  return [...out, cur].join("\r\n ");
}

export function GET() {
  const stamp = new Date().toISOString().replace(/[-:]|\.\d+/g, "");
  const seen: Record<string, number> = {};
  const events = (scheduleOut ? openRush : []).flatMap((e) => {
    // Ids come from the name, not the date, so a moved event updates instead of showing up twice.
    const slug = e.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    const nth = (seen[slug] = (seen[slug] ?? 0) + 1);
    const c = e.calendar ?? e.feed;
    if (!c) return [];
    return [
      "BEGIN:VEVENT",
      `UID:${slug}-${nth}-${c.start.slice(0, 4)}@urbumich.com`,
      `DTSTAMP:${stamp}`,
      `DTSTART;TZID=America/Detroit:${time(c.start)}`,
      // A deadline is a single moment, and an end has to be later than the start.
      ...(c.end > c.start ? [`DTEND;TZID=America/Detroit:${time(c.end)}`] : []),
      `SUMMARY:${esc(`URB: ${e.name}`)}`,
      `LOCATION:${esc(c.where)}`,
      `DESCRIPTION:${esc(`${e.description}\n\nhttps://urbumich.com/join/`)}`,
      "END:VEVENT",
    ];
  });
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//URB Consulting//Rush//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "X-WR-CALNAME:URB Open Rush", "X-WR-TIMEZONE:America/Detroit",
    "REFRESH-INTERVAL;VALUE=DURATION:PT6H", "X-PUBLISHED-TTL:PT6H",
    "BEGIN:VTIMEZONE", "TZID:America/Detroit",
    "BEGIN:DAYLIGHT", "TZOFFSETFROM:-0500", "TZOFFSETTO:-0400", "TZNAME:EDT", "DTSTART:20070311T020000", "RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=2SU", "END:DAYLIGHT",
    "BEGIN:STANDARD", "TZOFFSETFROM:-0400", "TZOFFSETTO:-0500", "TZNAME:EST", "DTSTART:20071104T020000", "RRULE:FREQ=YEARLY;BYMONTH=11;BYDAY=1SU", "END:STANDARD",
    "END:VTIMEZONE",
    ...events,
    "END:VCALENDAR",
  ];
  return new Response(lines.map(fold).join("\r\n") + "\r\n", { headers: { "Content-Type": "text/calendar; charset=utf-8" } });
}
