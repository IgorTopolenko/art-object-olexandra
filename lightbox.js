document.addEventListener("DOMContentLoaded", () => {
  let images = [];
  let currentIndex = 0;

  const lightbox = document.querySelector(".lightbox");
  const lightboxImg = document.getElementById("lightboxImg");

  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");
  const closeBtn = document.querySelector(".close");

  if (!lightbox || !lightboxImg) return;

  function initGallery() {
    images = Array.from(document.querySelectorAll(".gallery img"));
  }

  function openLightbox(index) {
    if (!images.length) return;

    currentIndex = index;

    lightboxImg.src = images[currentIndex].src;
    lightbox.classList.add("active");
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
  }

  function nextImage() {
    if (!images.length) return;

    currentIndex = (currentIndex + 1) % images.length;
    lightboxImg.src = images[currentIndex].src;
  }

  function prevImage() {
    if (!images.length) return;

    currentIndex = (currentIndex - 1 + images.length) % images.length;
    lightboxImg.src = images[currentIndex].src;
  }

  document.addEventListener("click", (e) => {
    const img = e.target.closest(".gallery img");

    if (!img) return;

    initGallery();

    const index = images.indexOf(img);
    openLightbox(index);
  });

  if (nextBtn) nextBtn.addEventListener("click", nextImage);
  if (prevBtn) prevBtn.addEventListener("click", prevImage);
  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;

    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextImage();
    if (e.key === "ArrowLeft") prevImage();
  });
});
