/* ========== EDITORIAL JAVASCRIPT ========== */

// Custom Cursor
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

window.addEventListener("mousemove", (e) => {
  const posX = e.clientX;
  const posY = e.clientY;

  cursorDot.style.left = `${posX}px`;
  cursorDot.style.top = `${posY}px`;

  // Smooth outline follows with slight lag
  cursorOutline.style.left = `${posX}px`;
  cursorOutline.style.top = `${posY}px`;
});

// Expand cursor on clickable links
document.querySelectorAll("a, button").forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursorOutline.style.transform = "translate(-50%, -50%) scale(1.5)";
    cursorOutline.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
  });
  el.addEventListener("mouseleave", () => {
    cursorOutline.style.transform = "translate(-50%, -50%) scale(1)";
    cursorOutline.style.backgroundColor = "transparent";
  });
});

// Navbar Scroll Effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ========== LIVE CLOCK IN FOOTER ==========
// Updates the footer time automatically (was hardcoded "12:00 PM IST")
function updateFooterTime() {
  const p = document.querySelector(".footer-bottom p:nth-child(3)");
  if (p) {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    const hour12 = hours % 12 || 12;
    p.textContent = `${hour12}:${minutes} ${ampm} IST`;
  }
}

updateFooterTime();
setInterval(updateFooterTime, 60000); // update every minute

// ========== MAGNETIC HOVER EFFECT ==========
// Elements with data-magnetic get a subtle "magnetic" pull toward the cursor
const magneticElements = document.querySelectorAll("[data-magnetic]");

magneticElements.forEach((el) => {
  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = e.clientX - centerX;
    const y = e.clientY - centerY;
    // Pull slightly toward cursor
    el.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "";
  });
});

// ========== SMOOTH SCROLL FOR ANCHOR LINKS ==========
// Add to nav links and work buttons for even smoother navigation
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const targetId = link.getAttribute("href");
    if (targetId && targetId !== "#") {
      const target = document.querySelector(targetId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});
