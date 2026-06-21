import initScrollReveal from "./scripts/scrollReveal";
import initTiltEffect from "./scripts/tiltAnimation";
import { targetElements, defaultProps } from "./data/scrollRevealConfig";

// Initialize ScrollReveal and Tilt
try {
  initScrollReveal(targetElements, defaultProps);
} catch (e) {
  console.warn("ScrollReveal initialization failed (probably CDN offline):", e);
}

try {
  initTiltEffect();
} catch (e) {
  console.warn("Tilt animation initialization failed:", e);
}

// ============================================
// NAVBAR — Scroll effect & mobile menu
// ============================================
const navbar = document.getElementById("navbar");
const hamburger = document.getElementById("navbar-hamburger");
const navLinks = document.getElementById("navbar-links");

// Shrink navbar on scroll
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("navbar--scrolled");
  } else {
    navbar.classList.remove("navbar--scrolled");
  }
});

// Mobile hamburger toggle
if (hamburger) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    navLinks.classList.toggle("active");
  });
}

// Close mobile menu on link click
document.querySelectorAll(".navbar__link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// ============================================
// TYPING ANIMATION
// ============================================
const subtitleEl = document.getElementById("hero-subtitle");
const phrases = [
  "I'm an AI/ML Engineer.",
  "I build Deep Learning systems.",
  "I craft MLOps pipelines.",
  "I explore LLMs & RAG.",
];

let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingSpeed = 80;

function typeEffect() {
  if (!subtitleEl) return;

  const currentPhrase = phrases[phraseIndex];

  if (isDeleting) {
    subtitleEl.textContent = currentPhrase.substring(0, charIndex - 1);
    charIndex--;
    typingSpeed = 40;
  } else {
    subtitleEl.textContent = currentPhrase.substring(0, charIndex + 1);
    charIndex++;
    typingSpeed = 80;
  }

  if (!isDeleting && charIndex === currentPhrase.length) {
    typingSpeed = 2000;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    typingSpeed = 500;
  }

  setTimeout(typeEffect, typingSpeed);
}

setTimeout(typeEffect, 1500);

// ============================================
// FLOATING PARTICLES (Global Background)
// ============================================
const particlesContainer = document.getElementById("global-particles");

function createParticle() {
  if (!particlesContainer) return;

  const particle = document.createElement("div");
  const size = Math.random() * 4 + 2;
  const x = Math.random() * 100;
  const duration = Math.random() * 18 + 12;
  const delay = Math.random() * 8;

  particle.style.cssText = `
    position: absolute;
    width: ${size}px;
    height: ${size}px;
    background: ${
      Math.random() > 0.5
        ? "rgba(14, 165, 233, 0.25)"
        : "rgba(139, 92, 246, 0.18)"
    };
    border-radius: 50%;
    left: ${x}%;
    bottom: -10px;
    animation: float-up ${duration}s linear ${delay}s infinite;
    pointer-events: none;
  `;

  particlesContainer.appendChild(particle);
}

for (let i = 0; i < 45; i++) {
  createParticle();
}

// Add float-up keyframe
const style = document.createElement("style");
style.textContent = `
  @keyframes float-up {
    0% {
      transform: translateY(0) translateX(0);
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      transform: translateY(-100vh) translateX(${Math.random() * 120 - 60}px);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ============================================
// SMOOTH SCROLL for anchor links
// ============================================
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const navbarHeight = navbar ? navbar.offsetHeight : 0;
      const targetPosition =
        target.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({ top: targetPosition, behavior: "smooth" });
    }
  });
});

// ============================================
// MAILTO FALLBACK & TOAST NOTIFICATION
// ============================================
document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const email = this.getAttribute("href").replace("mailto:", "").split("?")[0];
    
    // Copy to clipboard
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        showToast("Email copied to clipboard!");
      }).catch((err) => {
        console.warn("Clipboard API failed, trying fallback: ", err);
        fallbackCopy(email);
      });
    } else {
      fallbackCopy(email);
    }
  });
});

function fallbackCopy(email) {
  const textArea = document.createElement("textarea");
  textArea.value = email;
  textArea.style.position = "fixed";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand("copy");
    showToast("Email copied to clipboard!");
  } catch (err) {
    console.error("Fallback clipboard failed: ", err);
    // Show toast anyway with a friendly email prompt if copy is blocked by browser security
    showToast(`Email: ${email}`);
  }
  document.body.removeChild(textArea);
}

function showToast(message) {
  let toast = document.getElementById("mailto-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "mailto-toast";
    document.body.appendChild(toast);
  }
  
  toast.innerHTML = `<i class="fa fa-check-circle" style="color: #10b981; font-size: 1.6rem;"></i> <span>${message}</span>`;
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: rgba(15, 23, 42, 0.95);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(14, 165, 233, 0.3);
    color: #f1f5f9;
    padding: 1.2rem 2rem;
    border-radius: 12px;
    display: flex;
    align-items: center;
    gap: 1.1rem;
    font-size: 1.4rem;
    font-family: 'Inter', sans-serif;
    font-weight: 500;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5), 0 0 15px rgba(14, 165, 233, 0.15);
    z-index: 9999;
    transform: translateY(150px);
    opacity: 0;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
  `;
  
  setTimeout(() => {
    toast.style.transform = "translateY(0)";
    toast.style.opacity = "1";
  }, 10);
  
  // Clear any existing timeout
  if (toast.timeoutId) {
    clearTimeout(toast.timeoutId);
  }
  
  toast.timeoutId = setTimeout(() => {
    toast.style.transform = "translateY(150px)";
    toast.style.opacity = "0";
  }, 3500);
}




