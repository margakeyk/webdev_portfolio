// Theme: start dark and remember the visitor's choice.
const themeButton = document.querySelector("#theme");
const page = document.documentElement;

function setTheme(theme) {
  page.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "light"));
  themeButton.textContent = theme === "light" ? "☾" : "☀";
}

try {
  setTheme(localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark");
} catch {
  setTheme("dark");
}

themeButton.hidden = false;
themeButton.addEventListener("click", () => {
  const nextTheme = page.dataset.theme === "dark" ? "light" : "dark";
  setTheme(nextTheme);
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch {
    // The toggle still works while storage is unavailable.
  }
});

// Greeting based on the visitor's local time.
const hour = new Date().getHours();
let greeting = "Good evening";
if (hour < 12) {
  greeting = "Good morning";
} else if (hour < 18) {
  greeting = "Good afternoon";
}
document.querySelector("#greeting").textContent = greeting;

// Mobile navigation: toggle, close after choosing a link, or press Escape.
const menuButton = document.querySelector("#menu");
const navLinks = document.querySelector("#nav-links");

function setMenu(open) {
  navLinks.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

navLinks.classList.add("is-enhanced");
menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  setMenu(menuButton.getAttribute("aria-expanded") === "false");
});
navLinks.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (link) {
    const section = document.querySelector(link.hash);
    setMenu(false);
    section.setAttribute("tabindex", "-1");
    section.focus({ preventScroll: true });
  }
});
document.querySelector(".nav").addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});

// Copy the displayed email and announce the result.
const copyButton = document.querySelector("#copy");
const emailLink = document.querySelector("#email-link");
const copyStatus = document.querySelector("#copy-status");

copyButton.hidden = false;
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(emailLink.textContent.trim());
    copyStatus.textContent = "Email copied.";
  } catch {
    copyStatus.textContent = "Copy unavailable. Select the email address to copy it.";
  }
});

// Demo form: trim inputs, validate, show the required alert and reset.
const form = document.querySelector("#contact-form");
const fields = document.querySelectorAll("#form-fields input, #form-fields textarea");

document.querySelector("#form-fields").disabled = false;
form.noValidate = true;
fields.forEach((field) => {
  field.addEventListener("input", () => field.setCustomValidity(""));
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  fields.forEach((field) => {
    field.value = field.value.trim();
    field.setCustomValidity("");
  });
  const email = form.elements.namedItem("email");
  if (email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    email.setCustomValidity("Enter an email address such as name@example.com.");
  }
  if (!form.reportValidity()) return;

  alert("Thank you for contacting me!");
  form.reset();
});

// Fade each visible project card in once. Cards remain readable without JS.
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: .15 });

  document.querySelectorAll(".card").forEach((card) => observer.observe(card));
}
