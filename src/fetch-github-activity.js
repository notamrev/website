import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const OUTPUT_FILE = path.join(ROOT, "data", "github-activity.json");
const GITHUB_USERNAME = "notamrev";
// Public Events API only returns ~90 days of history (and caps at 300
// events / 10 pages), so the heatmap window is bounded by that, not a
// deliberate design choice.
const WINDOW_DAYS = 84;
const MAX_PAGES = 10;

function warn(message) {
  console.warn(`[fetch-github-activity] ${message}`);
}

function writeOutput(days) {
  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(days, null, 2) + "\n");
}

function isoDate(date) {
  return date.toISOString().slice(0, 10);
}

function emptyWindow() {
  const counts = new Map();
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  for (let i = WINDOW_DAYS - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setUTCDate(d.getUTCDate() - i);
    counts.set(isoDate(d), 0);
  }
  return counts;
}

async function main() {
  const counts = emptyWindow();
  const windowStart = [...counts.keys()][0];

  let page = 1;
  let events = [];
  try {
    while (page <= MAX_PAGES) {
      const response = await fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/events/public?per_page=100&page=${page}`,
        {
          headers: {
            "User-Agent": "notamrev-portfolio-site-build",
            Accept: "application/vnd.github+json",
          },
        }
      );
      if (!response.ok) {
        warn(`GitHub API returned ${response.status} ${response.statusText}. Leaving existing data untouched.`);
        if (!fs.existsSync(OUTPUT_FILE)) writeOutput([]);
        return;
      }
      const batch = await response.json();
      if (!batch.length) break;
      events = events.concat(batch);
      const oldestInBatch = batch[batch.length - 1].created_at;
      if (oldestInBatch < `${windowStart}T00:00:00Z`) break;
      page += 1;
    }
  } catch (error) {
    warn(`Network error fetching GitHub events (${error.message}). Leaving existing data untouched.`);
    if (!fs.existsSync(OUTPUT_FILE)) writeOutput([]);
    return;
  }

  // The public Events API no longer includes a per-commit list on
  // PushEvent.payload, so a push (which can bundle several commits) is the
  // finest-grained signal available without an authenticated GraphQL call.
  let pushCount = 0;
  for (const event of events) {
    if (event.type !== "PushEvent") continue;
    const day = event.created_at.slice(0, 10);
    if (!counts.has(day)) continue;
    counts.set(day, counts.get(day) + 1);
    pushCount += 1;
  }

  const days = Array.from(counts, ([date, count]) => ({ date, count }));
  writeOutput(days);
  console.log(
    `[fetch-github-activity] Synced ${pushCount} push${pushCount === 1 ? "" : "es"} across ${WINDOW_DAYS} days for ${GITHUB_USERNAME}.`
  );
}

await main();
