// Shared script for every page. Loaded in the <head>, so the "js" class is set
// before the page paints; everything that touches the page waits for the DOM.

// Lets the CSS hide timeline entries until they scroll in. Without JS everything just shows.
document.documentElement.classList.add("js");

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // Mobile nav toggle
  const navToggle = document.querySelector(".nav-toggle");
  const mainNav = document.querySelector(".main-nav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const open = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open);
    });
  }

  // Fade each timeline entry in as it scrolls into view
  const revealItems = document.querySelectorAll(".timeline-item, .reveal");
  if (revealItems.length) {
    const observer = new IntersectionObserver((entries) => {
      // If several arrive together (e.g. on first load), show them one after another
      entries
        .filter((entry) => entry.isIntersecting)
        .forEach((entry, i) => {
          entry.target.style.transitionDelay = `${i * 150}ms`;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
    }, { threshold: 0.2, rootMargin: "0px 0px -10% 0px" });
    revealItems.forEach((item) => observer.observe(item));
  }

  // Fill the timeline line as you scroll down it
  const timeline = document.querySelector(".timeline");
  const progress = document.querySelector(".timeline-progress");
  if (timeline && progress) {
    let ticking = false;
    function updateProgress() {
      const rect = timeline.getBoundingClientRect();
      const reached = window.innerHeight * 0.6 - rect.top;
      const amount = Math.min(Math.max(reached / rect.height, 0), 1);
      progress.style.transform = `scaleY(${amount})`;
      ticking = false;
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateProgress);
        ticking = true;
      }
    }, { passive: true });
    window.addEventListener("resize", updateProgress);
    updateProgress();
  }
});
