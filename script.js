/* ==========================================================================
   Portfolio behaviour
   1. Mobile menu   2. Theme toggle   3. Scroll reveal   4. Footer year
   5. Contact form feedback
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
const themeIcon = themeToggle.querySelector(".theme-icon");
const root = document.documentElement;

// Start from the saved choice, otherwise follow the system setting
const saved = localStorage.getItem("theme");
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
const initial = saved || (prefersLight ? "light" : "dark");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  themeIcon.textContent = theme === "light" ? "☀️" : "🌙";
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

/* 5. Contact form feedback ------------------------------------------------ */
const form = document.querySelector(".contact-form");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const note = form.querySelector(".form-note");
  const button = form.querySelector("button[type='submit']");
  const payload = Object.fromEntries(new FormData(form).entries());

  button.disabled = true;
  button.textContent = "Sending...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok && String(data.success) === "true") {
      form.reset();
      note.textContent = "Thanks! Your message has been sent.";
    } else {
      // FormSubmit asks for a one-time confirmation on the very first message
      note.textContent = data.message || "Something went wrong. Please email me instead.";
    }
  } catch {
    note.textContent = "Network error. Please email me instead.";
  } finally {
    note.classList.add("sent");
    button.disabled = false;
    button.textContent = "Send message";
  }
});
