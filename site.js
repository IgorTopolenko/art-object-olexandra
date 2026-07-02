let lastScrollY = window.scrollY;

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
  if (!header) return;

  if (window.scrollY > lastScrollY && window.scrollY > 80) {
    header.style.transform = "translateY(-100%)";
    header.style.opacity = "0";
  } else {
    header.style.transform = "translateY(0)";
    header.style.opacity = "1";
  }

  lastScrollY = window.scrollY;
});

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;

    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

const toast = document.getElementById("toast");

document.querySelectorAll(".coming-soon").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();

    let message = "Coming soon...";

    switch (this.getAttribute("aria-label")) {
      case "TikTok":
        message = "TikTok is coming soon. Stay tuned.";
        break;

      case "YouTube":
        message = "The YouTube channel will be launched soon.";
        break;
    }

    toast.querySelector("span").textContent = message;

    toast.classList.add("show");

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  });
});
