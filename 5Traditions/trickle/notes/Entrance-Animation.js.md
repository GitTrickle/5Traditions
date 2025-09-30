console.clear();
gsap.registerPlugin(ScrollTrigger);

// fade & continue logic
window.addEventListener("load", () => {
  const video = document.getElementById("heroVideo");
  const overlay = document.querySelector(".fade-overlay");
  const continueBtn = document.getElementById("continueBtn");

  // trigger after 53 seconds
  setTimeout(() => {
    overlay.style.opacity = 1;
    setTimeout(() => {
      continueBtn.style.display = "block";
    }, 1000);
  }, 53000); // 53 seconds in ms

  // GSAP scroll animation
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".wrapper",
      start: "top top",
      end: "+=50%",
      pin: true,
      scrub: true
    }
  });

  tl.to("img", {
    scale: 1,
    z: 1000,
    transformOrigin: "center center",
    ease: "power2.inOut"
  })
    .to(
      ".section.hero",
      {
        scale: 2,
        transformOrigin: "center center",
        ease: "power2.inOut"
      },
      "<"
    )
    .to(
      ".overlay",
      {
        opacity: 1,
        ease: "power2.inOut"
      },
      ">-1.0"
    );
});