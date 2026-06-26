document.addEventListener("DOMContentLoaded", () => {

  gsap.registerPlugin(ScrollTrigger);

  console.log("JS chargé OK");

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
    y: -80,
    scale: 0.92,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "center center",
      end: "bottom top",
      scrub: 1
    }
  });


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
    y: -80,
    scale: 0.92,
    scrollTrigger: {
      trigger: ".manifesto",
      start: "center center",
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
    y: 40,
    opacity: 0,
    duration: 1
  });

  gsap.from(".card", {
    scrollTrigger: {
      trigger: ".collection",
      start: "top 80%",
      end: "top top",
      scrub: 1
    },
    y: 80,
    opacity: 0,
    stagger: 0.15
  });

});