gsap.registerPlugin(SplitText);

window.addEventListener("load", () => {
  const split = SplitText.create(".headline ", {
      type: "lines",
      mask: "lines"
    });
    const splitPara = SplitText.create(".bottom p", { type: "lines", mask: "lines" });

   
  gsap.set(".headline, .bottom", { visibility: "visible" });


  const tl = gsap.timeline();
  tl.to(".photo", {
    clipPath: " inset(0% 0% 0% 0%)",
    stagger: { amount: 2.2, ease: "power1.out" },
  })
    .from(
      ".photo img",
      {
        scale: 1.5,
        duration: 1,
        ease: "power3.out",
        stagger: { amount: 2, ease: "power1.out" },
      },
      "<",
    )
    .to(
      ".hero",
      { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: "power4.out"},
    )
    .addLabel("reveal")
    .to(".hero", { width: "100vw", height: "100vh", duration: 1.5, ease: "power2.inOut" },"reveal" )
    .from(".hero img", { scale: 1.25, duration: 1.6, ease: "power2.out" }, "reveal")
    .to(".label", { opacity: 0, duration: 0.2 }, "<")
    .to(".shade", { opacity: 1, duration: 1 }, "reveal+=0.4")
   .from(split.lines, { xPercent: -100, duration: 1.5, ease:"back.out" , stagger: 0.15 }, "reveal+=0.8")
   .from(
      splitPara.lines,
      { yPercent: 100, duration: 0.5, ease: "power3.out", stagger:0.2 },
      "-=0.9",
    )
    .from(
      ".btn",
      { y: 50,opacity:0, duration: 0.6, ease: "power3.out", stagger: 0.2 },
      "-=0.4",
    )
    .addLabel("navshow")
    .to(".nav", {
      visibility: "visible"
    }, "navshow-=0.5")
    .from(".nav", {
      y:-50,
      duration:1,
      ease:"back.out"
    },"-=0.5")


});



