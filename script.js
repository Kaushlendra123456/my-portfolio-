/* =====================
   SCROLL RESTORATION
===================== */
if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}
if (location.hash) {
  history.replaceState(null, "", location.pathname);
}
window.scrollTo(0, 0);

/* =====================
   REVEAL ON SCROLL
===================== */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

/* =====================
   NAVBAR HAMBURGER
===================== */
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

/* =====================
   SMOOTH SCROLL
===================== */
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", e => {
    const href = link.getAttribute("href");
    if (href === "#") return;
    const target = document.querySelector(href);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth" });
    history.pushState(null, "", location.pathname);
  });
});

/* =====================
   TABS FILTER
===================== */
const tabBtns      = document.querySelectorAll(".tab-btn");
const projectCards = document.querySelectorAll(".project-card");

tabBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    tabBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.tab;

    projectCards.forEach(card => {
      const cat = card.dataset.category;
      if (filter === "all" || cat === filter) {
        card.classList.remove("hidden");
        card.classList.remove("visible");
        setTimeout(() => card.classList.add("visible"), 30);
      } else {
        card.classList.add("hidden");
      }
    });
  });
});