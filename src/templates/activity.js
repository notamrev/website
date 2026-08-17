import { escapeHtml } from "./util.js";

// Buckets a daily push count into one of 5 shading levels, same idea as
// GitHub's own contribution graph (0 = none, 4 = busiest).
function level(count) {
  if (count <= 0) return 0;
  if (count <= 2) return 1;
  if (count <= 4) return 2;
  if (count <= 7) return 3;
  return 4;
}

// Groups a flat, chronologically-ordered list of {date, count} days into
// Sunday-to-Saturday week columns, padding the first week with empty cells
// so the grid lines up like GitHub's calendar.
function toWeeks(days) {
  if (!days.length) return [];
  const firstDow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const padded = [...Array(firstDow).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < padded.length; i += 7) {
    weeks.push(padded.slice(i, i + 7));
  }
  return weeks;
}

export function renderActivity(days, githubProfileUrl) {
  if (!days?.length) return "";

  const weeks = toWeeks(days);
  const total = days.reduce((sum, d) => sum + d.count, 0);
  const weeksHtml = weeks
    .map((week) => {
      const cellsHtml = week
        .map((day) => {
          if (!day) return `<span class="activity-cell activity-empty"></span>`;
          const title = `${day.count} push${day.count === 1 ? "" : "es"} on ${escapeHtml(day.date)}`;
          return `<span class="activity-cell" data-level="${level(day.count)}" title="${title}"></span>`;
        })
        .join("");
      return `<span class="activity-week">${cellsHtml}</span>`;
    })
    .join("\n        ");

  const profileLink = githubProfileUrl
    ? ` on <a href="${escapeHtml(githubProfileUrl)}">GitHub</a>`
    : "";

  return `<section class="section">
      <h2>Recent Activity</h2>
      <p class="activity-summary">${total} push${total === 1 ? "" : "es"} in the last 12 weeks${profileLink}</p>
      <div class="activity-grid">
        ${weeksHtml}
      </div>
    </section>`;
}
