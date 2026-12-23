import { escapeHtml } from "./util.js";

export function renderResume(resume) {
  const summaryHtml = (Array.isArray(resume.summary) ? resume.summary : [resume.summary])
    .map((line) => `<p>${escapeHtml(line)}</p>`)
    .join("\n    ");

  const contactLinks = [
    resume.email ? `<a href="mailto:${escapeHtml(resume.email)}">${escapeHtml(resume.email)}</a>` : "",
    ...resume.links.map((link) => `<a href="${escapeHtml(link.url)}">${escapeHtml(link.label)}</a>`),
  ]
    .filter(Boolean)
    .join("\n    ");

  const resumesHtml = (resume.resumes ?? [])
    .map(
      (r) => `<li>
        <a href="${escapeHtml(r.url)}">${escapeHtml(r.label)} (PDF)</a>
        <p>${escapeHtml(r.blurb)}</p>
      </li>`
    )
    .join("\n      ");

  const experienceHtml = resume.experience
    .map(
      (job) =>
        `<li>${escapeHtml(job.title)}, ${escapeHtml(job.company)} <span class="dates">(${escapeHtml(job.dates)})</span></li>`
    )
    .join("\n      ");

  const projectsHtml = resume.projects
    .map((project) => `<li><strong>${escapeHtml(project.name)}</strong>: ${escapeHtml(project.description)}</li>`)
    .join("\n      ");

  const educationHtml = resume.education
    .map(
      (edu) => `<li><strong>${escapeHtml(edu.degree)}</strong>, ${escapeHtml(edu.school)}<br>
      <span class="dates">${escapeHtml(edu.detail)}</span></li>`
    )
    .join("\n      ");

  const additionalHtml = [...(resume.additional?.certifications ?? []), ...(resume.additional?.openSource ?? []), ...(resume.additional?.awards ?? []), ...(resume.additional?.publications ?? [])]
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("\n      ");

  return `<h2>About Me</h2>
    <p class="contact-links">
    ${contactLinks}
    </p>
    ${summaryHtml}

    <section class="section">
      <h2>Résumés</h2>
      <ul class="resume-links">
      ${resumesHtml}
      </ul>
    </section>

    <section class="section">
      <h2>Work</h2>
      <ul>
      ${experienceHtml}
      </ul>
    </section>

    <section class="section">
      <h2>Projects</h2>
      <ul>
      ${projectsHtml}
      </ul>
    </section>

    <section class="section">
      <h2>Education</h2>
      <ul>
      ${educationHtml}
      </ul>
    </section>

    <section class="section">
      <h2>Additional</h2>
      <ul>
      ${additionalHtml}
      </ul>
    </section>`;
}
