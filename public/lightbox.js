(function () {
  const items = document.querySelectorAll(".trip-gallery-item");
  if (!items.length) return;

  const images = Array.from(items).map((item) => item.querySelector("img").src);
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  let currentIndex = 0;

  function show(index) {
    currentIndex = (index + images.length) % images.length;
    lightboxImg.src = images[currentIndex];
  }

  function open(index) {
    show(index);
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  items.forEach((item, index) => {
    item.addEventListener("click", () => open(index));
  });

  closeBtn.addEventListener("click", close);
  prevBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    show(currentIndex - 1);
  });
  nextBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    show(currentIndex + 1);
  });
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) close();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("active")) return;
    if (event.key === "Escape") close();
    if (event.key === "ArrowRight") show(currentIndex + 1);
    if (event.key === "ArrowLeft") show(currentIndex - 1);
  });
})();
