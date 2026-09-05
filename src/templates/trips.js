import { escapeHtml, formatDate } from "./util.js";

const ASSET_BASE_PLACEHOLDER = "__ASSET_BASE__";
const IMG_TAG_RE = /<img[^>]*src="([^"]+)"[^>]*alt="([^"]*)"[^>]*>/g;
const IMG_ONLY_PARAGRAPH_RE = /<p>\s*<img[^>]*>\s*<\/p>\s*/g;

// Notion trip posts today are pure photo dumps (one <img> per <p>, no
// captions), but future posts could mix in real prose — so pull every
// image out into a gallery array, and keep whatever text is left (if any)
// as a normal content block above the gallery rather than interleaved.
function extractGalleryImages(contentHtml, base) {
  const images = [];
  let match;
  IMG_TAG_RE.lastIndex = 0;
  while ((match = IMG_TAG_RE.exec(contentHtml))) {
    images.push({ src: match[1].split(ASSET_BASE_PLACEHOLDER).join(base), alt: match[2] });
  }
  return images;
}

function stripGalleryParagraphs(contentHtml) {
  return contentHtml.replace(IMG_ONLY_PARAGRAPH_RE, "").trim();
}

export function renderTripsIndex(trips, base) {
  if (!trips.length) {
    return `<h2>Trips</h2>
    <p class="empty-state">No trips posted yet — check back soon.</p>`;
  }

  const cards = trips
    .map((trip) => {
      const cover = trip.coverImage
        ? `<img src="${base}${escapeHtml(trip.coverImage)}" alt="">`
        : "";
      return `<li class="trip-card">
        <a href="${escapeHtml(trip.slug)}.html">
          <div class="trip-card-image">${cover}</div>
          <span class="trip-tag">${escapeHtml(trip.type)}</span>
          <h3>${escapeHtml(trip.title)}</h3>
          <div class="post-meta">
            ${formatDate(trip.date)}${trip.location ? ` · ${escapeHtml(trip.location)}` : ""}
          </div>
          ${trip.summary ? `<p>${escapeHtml(trip.summary)}</p>` : ""}
        </a>
      </li>`;
    })
    .join("\n      ");

  return `<div class="trips-header">
      <h2>Trips</h2>
      <p class="trips-subtitle">Expeditions, treks, and travels.</p>
    </div>
    <ul class="trip-grid">
      ${cards}
    </ul>`;
}

export function renderTripPost(trip, base) {
  const images = extractGalleryImages(trip.contentHtml || "", base);
  const proseHtml = stripGalleryParagraphs(trip.contentHtml || "");

  const galleryHtml = images.length
    ? `<div class="trip-gallery">
      ${images
        .map(
          (img, i) => `<button type="button" class="trip-gallery-item" aria-label="View photo ${i + 1} of ${images.length} full size">
        <img src="${escapeHtml(img.src)}" alt="${escapeHtml(img.alt)}" loading="lazy">
      </button>`
        )
        .join("\n      ")}
    </div>
    <div id="lightbox" class="lightbox">
      <button type="button" id="lightbox-close" class="lightbox-close" aria-label="Close">&times;</button>
      <button type="button" id="lightbox-prev" class="lightbox-nav lightbox-prev" aria-label="Previous photo">&lsaquo;</button>
      <img id="lightbox-img" src="" alt="">
      <button type="button" id="lightbox-next" class="lightbox-nav lightbox-next" aria-label="Next photo">&rsaquo;</button>
    </div>
    <script src="${base}lightbox.js" defer></script>`
    : "";

  return `<a class="back-link" href="index.html">&larr; All trips</a>
    <header class="trip-header">
      <span class="trip-tag">${escapeHtml(trip.type)}</span>
      <h2>${escapeHtml(trip.title)}</h2>
      <div class="post-meta">
        ${formatDate(trip.date)}${trip.location ? ` · ${escapeHtml(trip.location)}` : ""}
      </div>
      ${trip.summary ? `<p class="trip-summary">${escapeHtml(trip.summary)}</p>` : ""}
    </header>
    ${proseHtml ? `<div class="post-content trip-content">${proseHtml}</div>` : ""}
    ${galleryHtml}`;
}
