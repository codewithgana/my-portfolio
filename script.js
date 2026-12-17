// Intro loader, responsive navigation and subtle scroll reveals.
const loader = document.querySelector(".loader");
const loadNumber = document.querySelector("#load-number");
const loadLine = document.querySelector(".loader-line i");
let progress = 0;
const loading = setInterval(() => {
  progress = Math.min(progress + Math.ceil(Math.random() * 13), 100);
  loadNumber.textContent = progress;
  loadLine.style.width = `${progress}%`;
  if (progress >= 100) {
    clearInterval(loading);
    setTimeout(() => loader.classList.add("done"), 350);
  }
}, 65);

const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

const revealItems = document.querySelectorAll(
  ".about-grid, .about-stats, .expertise-heading, .skill-row, .work-heading, .project-card, .journey-grid, .award-row, .contact-layout"
);
revealItems.forEach(item => item.classList.add("reveal"));
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealItems.forEach(item => observer.observe(item));
