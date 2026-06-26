// =========================
// REGISTER PLUGIN
// =========================
gsap.registerPlugin(ScrollTrigger);


// =========================
// HERO INTRO (load)
// =========================
gsap.from(".subtitle", {
  y: 20,
  opacity: 0,
  duration: 1,
  delay: 0.2
});

gsap.from(".title", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.4
});

gsap.from(".description", {
  y: 20,
  opacity: 0,
  duration: 1,
  delay: 0.6
});

gsap.from(".btn", {
  y: 20,
  opacity: 0,
  duration: 1,
  stagger: 0.15,
  delay: 0.8
});

gsap.from(".hero-image", {
  scale: 1.1,
  opacity: 0,
  duration: 1.2,
  delay: 0.5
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
  opacity: 0
});

gsap.to(".manifesto-image img", {
  scrollTrigger: {
    trigger: ".manifesto",
    start: "top bottom",
    scrub: 1
  },
  y: -60,
  scale: 1.05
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
    start: "top 85%",
    end: "bottom top",
    scrub: 1
  },
  y: 80,
  opacity: 0,
  stagger: 0.15
});