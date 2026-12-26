// Fixes a Next.js bug in static export: if the network drops while a link is loading,
// Next falls back to opening the raw data file (/about/index.txt) instead of the page (/about/).
// Next already has a helper that cleans the address; its error path just doesn't call it.
// Runs before every build. If a Next upgrade changes this code, the build stops here on purpose:
// check whether Next fixed the bug, then update or delete this script.
import { readFileSync, writeFileSync } from "node:fs";

const file = "client/components/router-reducer/fetch-server-response.js";
const targets = [
  [`node_modules/next/dist/${file}`, "(0, _routeparams.urlToUrlWithoutFlightMarker)"],
  [`node_modules/next/dist/esm/${file}`, "urlToUrlWithoutFlightMarker"],
];
const before = "flightData: url.toString(),";

for (const [path, clean] of targets) {
  const after = `flightData: ${clean}(new URL(url, location.origin)).toString(),`;
  const code = readFileSync(path, "utf8");
  const parts = code.split(before);
  if (parts.length === 2) writeFileSync(path, parts.join(after));
  else if (parts.length !== 1 || code.split("Falling back to browser navigation")[1]?.includes(after) !== true) {
    throw new Error(`patch-next: ${path} changed, so the index.txt fix could not be applied. See scripts/patch-next.mjs.`);
  }
}
console.log("patch-next: index.txt fallback fixed");
