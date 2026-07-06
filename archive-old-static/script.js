document.addEventListener("DOMContentLoaded", () => {
  console.log("JS chargé OK");

  // =========================
  // LOAD SHARED HEADER & FOOTER
  // =========================
  const loadTemplate = async (url, selector) => {
    try {
      const response = await fetch(url);
      if (!response.ok) return;
      const html = await response.text();
      document.querySelector(selector).innerHTML = html;
    } catch (error) {
      console.error(`Impossible de charger ${url}:`, error);
    }
  };

  loadTemplate("header.html", "#header-placeholder");
  loadTemplate("footer.html", "#footer-placeholder");

  // =========================
  // THEME TOGGLE
  // =========================
  const themeToggle = document.querySelector(".theme-toggle");
  const body = document.body;

  // Charger la préférence de thème sauvegardée
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark") {
    body.classList.add("dark");
  }

  themeToggle.addEventListener("click", () => {
    body.classList.toggle("dark");
    const isDark = body.classList.contains("dark");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  });

});

// Initialize GSAP animations after the full page (including images) has loaded.
window.addEventListener('load', () => {
  gsap.registerPlugin(ScrollTrigger);

  // =========================
  // HERO INTRO (LOAD)
  // =========================
  const heroIntro = gsap.timeline();

  heroIntro
    .from(".subtitle", { y: 20, opacity: 0, duration: 0.8 })
    .from(".title", { y: 40, opacity: 0, duration: 0.9 }, "-=0.4")
    .from(".description", { y: 20, opacity: 0, duration: 0.8 }, "-=0.5")
    .from(".btn", { y: 20, opacity: 0, stagger: 0.15, duration: 0.6 }, "-=0.4")
    .from(".hero-image", { scale: 1.1, opacity: 0, duration: 1 }, "-=0.6");


  // =========================
  // HERO → SCROLL TRANSITION
  // =========================
  gsap.to(".hero-content", {
    y: -120,
    opacity: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "bottom 85%",
      end: "bottom top",
      scrub: 1
    }
  });

  gsap.to(".hero-image", {
    scaleY: 1,
    scaleX: 1,
    y: 0,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "center center",
      end: "bottom top",
      scrub: 1
    }
  });

  // État initial du hero-image
  gsap.set(".hero-image", { scaleY: 0.95, scaleX: 0.98 });


  // =========================
  // MANIFESTO
  // =========================
  gsap.from(".manifesto-text h2", {
    scrollTrigger: {
      trigger: ".manifesto",
      start: "top 85%"
    },
    y: 40,
    opacity: 0,
    duration: 1
  });

  gsap.from(".manifesto-text p", {
    scrollTrigger: {
      trigger: ".manifesto",
      start: "top 85%",
      end: "bottom top",
      scrub: 1
    },
    y: 60,
    opacity: 0,
    stagger: 0.2
  });

  gsap.to(".manifesto-image img", {
    y: -120,
    scale: 1.1,
    scrollTrigger: {
      trigger: ".manifesto",
      start: "top 80%",
      end: "bottom top",
      scrub: 1
    }
  });


  // =========================
  // COLLECTION
  // =========================
  gsap.from(".collection-title", {
    scrollTrigger: {
      trigger: ".collection",
      start: "top 85%"
    },
    y: 60,
    opacity: 0,
    duration: 1.2
  });

  gsap.from(".card", {
    scrollTrigger: {
      trigger: ".collection",
      start: "top 80%",
      end: "top 30%",
      scrub: 1
    },
    y: 100,
    opacity: 1,
    stagger: 0.2,
    immediateRender: false
  });

  // État initial des card images (visible dès le départ)
  gsap.set(".card img", { scaleY: 0.88, scaleX: 0.92, opacity: 1 });

  // Inchworm effect sur les images des cartes
  gsap.to(".card img", {
    scaleY: 1,
    scaleX: 1,
    scrollTrigger: {
      trigger: ".collection",
      start: "top 85%",
      end: "bottom top",
      scrub: 1
    }
  });

  // Force ScrollTrigger to recalculate sizes now that images are loaded
  ScrollTrigger.refresh();

});