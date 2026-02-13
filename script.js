document.addEventListener("DOMContentLoaded", () => {

    /* ==========================
       Display Current Year
    =========================== */
    const yearEl = document.getElementById("year");
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* ==========================
       Premium Particle Background
    =========================== */
    createParticleBackground();

    /* ==========================
       Contact Form Reset Button
    =========================== */
    const contactForm = document.getElementById("contact-form");
    const resetBtn = document.getElementById("reset-btn");

    if (resetBtn && contactForm) {
        resetBtn.addEventListener("click", () => {
            contactForm.reset();
        });
    }

    /* ==========================
       Email Validation
    =========================== */
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            const email = contactForm.querySelector("input[type='email']").value;

            if (!email.includes("@") || !email.includes(".")) {
                e.preventDefault();
                alert("Please enter a valid email address.");
            }
        });
    }

    /* ==========================
       Smooth Scroll for Nav Links
    =========================== */
    document.querySelectorAll('.navlinks a[href^="#"]').forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();

            const target = document.querySelector(link.getAttribute("href"));
            if (target) {
                target.scrollIntoView({ behavior: "smooth", block: "start" });
            }

            // Hide navlinks on mobile after clicking
            const navLinks = document.querySelector(".navlinks");
            if (window.innerWidth <= 900 && navLinks) {
                navLinks.style.display = "none";
            }
        });
    });

    /* ==========================
       Scroll Reveal Animations
    =========================== */
    const revealElements = document.querySelectorAll(
        ".reveal-up, .reveal-left, .reveal-right, .reveal-zoom"
    );

    if ("IntersectionObserver" in window && revealElements.length > 0) {
        const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15 });

        revealElements.forEach(el => observer.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add("visible"));
    }

    /* ==========================
       Avatar Animation on Load
    =========================== */
    const avatar = document.querySelector(".avatar");
    if (avatar) {
        avatar.classList.add("animate");
        setTimeout(() => {
            avatar.classList.remove("animate");
        }, 8000);
    }

    /* ==========================
       Mobile Navigation Toggle
    =========================== */
    const mobileBtn = document.getElementById("mobileNavBtn");
    const navlinks = document.querySelector(".navlinks");

    if (mobileBtn && navlinks) {
        mobileBtn.addEventListener("click", () => {
            const isOpen = navlinks.style.display === "flex";

            if (isOpen) {
                navlinks.style.display = "none";
            } else {
                navlinks.style.display = "flex";
                navlinks.style.flexDirection = "column";
                navlinks.style.gap = "8px";
                navlinks.style.alignItems = "center";
            }
        });
    }
    /* ==========================
   Typing Animation
========================== */

const roles = [
  "Software Developer",
  "Open to Work",
  "IT Student",
];

let roleIndex = 0;
let charIndex = 0;
const typingText = document.getElementById("typing-text");

function typeEffect() {
  if (!typingText) return;

  typingText.textContent = roles[roleIndex].substring(0, charIndex);
  charIndex++;

  if (charIndex <= roles[roleIndex].length) {
    setTimeout(typeEffect, 100);
  } else {
    setTimeout(deleteEffect, 1200);
  }
}

function deleteEffect() {
  typingText.textContent = roles[roleIndex].substring(0, charIndex);
  charIndex--;

  if (charIndex >= 0) {
    setTimeout(deleteEffect, 60);
  } else {
    roleIndex = (roleIndex + 1) % roles.length;
    charIndex = 0;
    setTimeout(typeEffect, 200);
  }
}

typeEffect();
/* Scroll Progress Bar */
window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const pageHeight = document.body.scrollHeight - window.innerHeight;
  const scrollPercent = (scrollTop / pageHeight) * 100;
  const progressBar = document.getElementById("progress-bar");
  if (progressBar) {
    progressBar.style.width = scrollPercent + "%";
  }
});

/* Dark/Light Mode Toggle */
const themeBtn = document.getElementById("themeToggle");
if (themeBtn) {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "light") {
      document.body.classList.add("light-mode");
    }

    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("light-mode");

      if (document.body.classList.contains("light-mode")) {
        localStorage.setItem("theme", "light");
      } else {
        localStorage.setItem("theme", "dark");
      }
    });
}

/* ==========================
   Premium Particle Background Effect
========================== */
function createParticleBackground() {
    const canvas = document.createElement('canvas');
    canvas.id = 'particle-canvas';
    canvas.style.position = 'fixed';
    canvas.style.top = '0';
    canvas.style.left = '0';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    canvas.style.pointerEvents = 'none';
    canvas.style.zIndex = '0';
    canvas.style.opacity = '0.3';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        initParticles();
    }

    function initParticles() {
        particles = [];
        const particleCount = Math.floor((canvas.width * canvas.height) / 15000);
        
        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                radius: Math.random() * 2 + 1
            });
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const isLightMode = document.body.classList.contains('light-mode');
        const particleColor = isLightMode ? '100, 100, 120' : '0, 212, 255';
        
        particles.forEach((particle, i) => {
            particle.x += particle.vx;
            particle.y += particle.vy;

            if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
            if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${particleColor}, 0.5)`;
            ctx.fill();

            // Draw connections
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[j].x - particle.x;
                const dy = particles[j].y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(${particleColor}, ${0.2 * (1 - distance / 120)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        });

        animationId = requestAnimationFrame(animate);
    }

    resize();
    animate();

    window.addEventListener('resize', resize);

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        cancelAnimationFrame(animationId);
    });
}

});