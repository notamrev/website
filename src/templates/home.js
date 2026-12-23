import { escapeHtml } from "./util.js";
import { buildSkillsGraph } from "./graph-data.js";
import { renderActivity } from "./activity.js";

function safeJsonForScriptTag(value) {
  // Prevent a project/language name that happens to contain "</script>"
  // from breaking out of the inline JSON <script> block.
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export function renderHome(resume, projects, githubActivity) {
  const githubLink = resume.links.find((link) => link.label === "GitHub");
  const skillsGraph = buildSkillsGraph(projects ?? [], githubLink?.url);
  const activityContent = renderActivity(githubActivity, githubLink?.url);

  const bioItems = (Array.isArray(resume.bio) ? resume.bio : [resume.bio])
    .map(
      (line, index) => `<li>
          <span class="bio-index">${String(index + 1).padStart(2, "0")}</span>
          <span>${escapeHtml(line)}</span>
        </li>`
    )
    .join("\n      ");

  const graphSection = skillsGraph.nodes.length
    ? `<section class="chapter">
      <div class="chapter-aside">
        <h2 class="chapter-label">Graph</h2>
        <div>
          <h3 class="chapter-title">Engineering Map</h3>
          <p class="chapter-desc">Visualizing technical depth across repositories, languages, and core categories.</p>
        </div>
      </div>
      <div class="chapter-content">
        <canvas id="skills-graph" width="640" height="320"></canvas>
        <script type="application/json" id="skills-graph-data">${safeJsonForScriptTag(skillsGraph)}</script>
        <ul class="graph-legend">
          <li><span class="legend-dot legend-root"></span>GitHub</li>
          <li><span class="legend-dot legend-category"></span>Category</li>
          <li><span class="legend-dot legend-language"></span>Language</li>
          <li><span class="legend-dot legend-project"></span>Project</li>
        </ul>
        <script src="graph.js" defer></script>
      </div>
    </section>`
    : "";

  const activitySection = activityContent
    ? `<section class="chapter">
      <div class="chapter-aside">
        <h2 class="chapter-label">Work</h2>
        <div>
          <h3 class="chapter-title">Thermal Output</h3>
          <p class="chapter-desc">A record of recent code contributions and active maintenance cycles.</p>
        </div>
      </div>
      <div class="chapter-content">
        ${activityContent}
      </div>
    </section>`
    : "";

  return `<section class="hero">
      <div>
        <h1 class="hero-name">${escapeHtml(resume.name)}</h1>
        <hr class="hero-rule">
        <p class="hero-role">Backend &amp; Platform Engineer</p>
      </div>
      <ul class="bio-list">
        ${bioItems}
      </ul>
    </section>

    ${graphSection}

    ${activitySection}`;
}
