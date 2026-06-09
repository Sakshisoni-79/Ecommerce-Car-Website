// Initialize GSAP Animations
document.addEventListener('DOMContentLoaded', () => {
  gsap.registerPlugin(ScrollTrigger);

  // Hero Section Reveal
  gsap.from(".hero-content", {
    y: 50,
    opacity: 0,
    duration: 1.5,
    ease: "power3.out",
    delay: 0.5
  });

  // Fade Up Elements
  gsap.utils.toArray('.fade-up').forEach(elem => {
    gsap.from(elem, {
      scrollTrigger: {
        trigger: elem,
        start: "top 85%",
        toggleActions: "play none none reverse"
      },
      y: 40,
      opacity: 0,
      duration: 1,
      ease: "power2.out"
    });
  });

  // Stagger Text/List Items
  gsap.utils.toArray('.stagger-container').forEach(container => {
    const items = container.querySelectorAll('.stagger-item');
    gsap.from(items, {
      scrollTrigger: {
        trigger: container,
        start: "top 80%"
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out"
    });
  });

  // Parallax Backgrounds
  gsap.utils.toArray('.parallax-bg').forEach(bg => {
    gsap.to(bg, {
      scrollTrigger: {
        trigger: bg.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      },
      y: () => bg.parentElement.offsetHeight * 0.2,
      ease: "none"
    });
  });
});
