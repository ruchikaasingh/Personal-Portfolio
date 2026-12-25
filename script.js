const menuButton = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const themeButton = document.querySelector(".theme-toggle");
const themeIcon = themeButton?.querySelector(".theme-toggle-icon");
const themeLabel = themeButton?.querySelector(".theme-toggle-label");
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

const applyTheme = (theme, persist = true) => {
  const isDark = theme === "dark";
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  themeButton?.setAttribute("aria-pressed", String(isDark));
  themeButton?.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  if (themeIcon) themeIcon.textContent = isDark ? "☼" : "☾";
  if (themeLabel) themeLabel.textContent = isDark ? "Light" : "Dark";
  themeColorMeta?.setAttribute("content", isDark ? "#191a18" : "#f4f1ea");

  if (persist) {
    try {
      window.localStorage.setItem("ruchika-portfolio-theme", isDark ? "dark" : "light");
    } catch {
      // The theme still works for this page view when storage is unavailable.
    }
  }
};

let savedTheme = "light";
try {
  savedTheme = window.localStorage.getItem("ruchika-portfolio-theme") === "dark" ? "dark" : "light";
} catch {
  savedTheme = "light";
}
applyTheme(savedTheme, false);

themeButton?.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  siteNav?.classList.toggle("is-open", !isOpen);
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    siteNav.classList.remove("is-open");
  });
});

const revealTargets = document.querySelectorAll(
  ".section-heading, .project-card, .proof-card, .about-copy, .about-stamp, .contact-inner > *",
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -20px 0px" },
  );

  revealTargets.forEach((target) => {
    target.classList.add("reveal");
    revealObserver.observe(target);
  });
}
