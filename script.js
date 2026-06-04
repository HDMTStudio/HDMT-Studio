// Current year in footer
const yearText = document.querySelector("[data-year]");

if (yearText) {
  yearText.textContent = new Date().getFullYear();
}

// Reveal sections on scroll
const revealElements = document.querySelectorAll(
  ".about-section, .services-section, .portfolio-section, .why-section, .contact-section, .service-card, .project-card"
);

const revealOnScroll = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => {
  element.classList.add("hidden");
  revealOnScroll.observe(element);
});

// Back to top button
const backToTopBtn = document.createElement("button");
backToTopBtn.textContent = "↑";
backToTopBtn.classList.add("back-to-top");
document.body.appendChild(backToTopBtn);

window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTopBtn.classList.add("visible");
  } else {
    backToTopBtn.classList.remove("visible");
  }
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});