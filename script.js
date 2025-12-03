document.addEventListener("DOMContentLoaded", () => {
  setupMenuToggle();
  setupSmoothScroll();
  setupScrollProgress();
  setupContactForm();
  setCurrentYear();
});

/* ☰ menu toggle: open/close dropdown, change icon, update aria */
function setupMenuToggle() {
  const menuButton = document.getElementById("menu-button");
  const menuPanel = document.getElementById("menu-panel");

  if (!menuButton || !menuPanel) return;

  const toggleMenu = () => {
    const isOpen = menuPanel.classList.toggle("open");
    menuButton.textContent = isOpen ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuPanel.setAttribute("aria-hidden", String(!isOpen));
  };

  menuButton.addEventListener("click", toggleMenu);

  // Close when clicking a menu link
  menuPanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (menuPanel.classList.contains("open")) {
        menuPanel.classList.remove("open");
        menuButton.textContent = "☰";
        menuButton.setAttribute("aria-expanded", "false");
        menuPanel.setAttribute("aria-hidden", "true");
      }
    });
  });
}

/* Smooth scroll for internal links */
function setupSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetId = link.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

/* Scroll progress bar */
function setupScrollProgress() {
  const bar = document.getElementById("scroll-progress-bar");
  if (!bar) return;

  const update = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${progress}%`;
  };

  window.addEventListener("scroll", update);
  update();
}

/* Simple contact form validation + fake submit */
function setupContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("form-message");

  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      showFormMessage(feedback, "Please fill out all fields.", "error");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      showFormMessage(feedback, "Please enter a valid email address.", "error");
      return;
    }

    showFormMessage(
      feedback,
      "Thank you for your message! I will get back to you soon.",
      "success"
    );
    form.reset();
  });
}

function showFormMessage(element, text, type) {
  element.textContent = text;
  element.style.color = type === "error" ? "tomato" : "#22c55e";
}

/* Footer year */
function setCurrentYear() {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}