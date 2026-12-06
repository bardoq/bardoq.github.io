/* ==========================================================================
   Portfolio behaviour
   1. Mobile menu   2. Theme toggle   3. Scroll reveal   4. Footer year
   ========================================================================== */

/* 1. Mobile menu ---------------------------------------------------------- */
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("primaryNav");

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close the mobile menu after tapping a link
nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* 2. Theme toggle --------------------------------------------------------- */
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

// Start from the saved choice, otherwise follow the system setting
const saved = localStorage.getItem("theme");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
const initial = saved || (prefersLight ? "light" : "dark");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  // The button label describes the action it performs next
  const label = theme === "light" ? "Switch to dark theme" : "Switch to light theme";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.setAttribute("title", label);
  localStorage.setItem("theme", theme);
}

applyTheme(initial);

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
  applyTheme(next);
});

/* 3. Scroll reveal -------------------------------------------------------- */
const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target); // only animate once
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item) => observer.observe(item));
} else {
  // Older browsers: just show everything
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

/* 4. Footer year ---------------------------------------------------------- */
document.getElementById("year").textContent = new Date().getFullYear();
