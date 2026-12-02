// Edit this array to add, remove or update portfolio projects.
const projects = [
  {
    number: "01", category: "WEB DEVELOPMENT", title: "Money Management System",
    description: "A web-based project concept for tracking income and expenses, organizing transactions and helping users understand their spending.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    github: "", label: "MONEY / TRACKER"
  },
  {
    number: "02", category: "DATABASE MANAGEMENT", title: "Online Quiz System",
    description: "An academic DBMS project concept for conducting online quizzes, managing questions and recording participant responses.",
    technologies: ["Database Management", "SQL", "Web Technologies"],
    github: "", label: "QUIZ / PLATFORM"
  }
  // Add another project object here, following the same structure.
];

const projectGrid = document.querySelector("#projects-grid");
projectGrid.innerHTML = projects.map(project => `
  <article class="project-card reveal">
    <div class="project-art"><span class="project-art-label">${project.label}</span></div>
    <div class="project-body">
      <div class="project-top"><span class="project-category">${project.category}</span><span class="project-number">${project.number}</span></div>
      <h3>${project.title}</h3><p>${project.description}</p>
      <div class="tech-list">${project.technologies.map(tech => `<span>${tech}</span>`).join("")}</div>
      <div class="project-links">${project.github ? `<a href="${project.github}" target="_blank" rel="noopener noreferrer">View on GitHub ↗</a>` : `<span class="coming-soon">GITHUB LINK TO BE ADDED</span>`}<span class="coming-soon">ACADEMIC PROJECT</span></div>
    </div>
  </article>
`).join("");

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

// Scroll reveal, with a reduced-motion-friendly fallback.
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

// Simple rotating role text.
const roles = ["Aspiring Full Stack Developer", "Web Development Learner", "Future Software Developer"];
let roleIndex = 0;
const roleElement = document.querySelector("#typed-role");
setInterval(() => {
  roleIndex = (roleIndex + 1) % roles.length;
  roleElement.style.opacity = "0";
  setTimeout(() => {
    roleElement.textContent = roles[roleIndex];
    roleElement.style.opacity = "1";
  }, 220);
}, 2600);
roleElement.style.transition = "opacity .22s";

// Back-to-top visibility.
const topButton = document.querySelector(".to-top");
window.addEventListener("scroll", () => topButton.classList.toggle("visible", window.scrollY > 500), { passive: true });
topButton.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.querySelector("#year").textContent = new Date().getFullYear();

// Front-end validated contact form. Uses mailto so it works without a server.
// For direct delivery without opening an email app, connect a backend or form service.
document.querySelector("#contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  document.querySelector("#form-note").textContent = "Opening your email app…";
  window.location.href = `mailto:sohamlone657@gmail.com?subject=${subject}&body=${body}`;
});
