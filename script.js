Shery.mouseFollower();
Shery.makeMagnet(".magnet");
Shery.hoverWithMediaCircle(".hover-link",{videos:["https://cuberto.com/assets/projects/kzero/cover.mp4","https://cuberto.com/assets/home/summary/2.mp4","https://cuberto.com/assets/projects/potion/cover.mp4"]});

// Shery.hoverWithMediaCircle(".video-form",{images:["https://cuberto.com/assets/projects/puntopago/cover@2x.jpg",	"https://cuberto.com/assets/projects/daoway/cover@2x.jpg"]});

//scrollTrigger code
gsap.to(".fleftelem", {
  scrollTrigger: {
    trigger: "#fimages",
    pin: true,
    start: "top top",
    end: "bottom bottom",
    endTrigger: ".last",
    scrub: 1,
  },
  y: "-300%",
  ease: Power1,
});

let sections = document.querySelectorAll(".fleftelem");
Shery.imageEffect(".images", {
  style: 2,
  // config: { onMouse: { value: 1 } },
  slideStyle: (setScroll) => {
    sections.forEach(function (section, index) {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        scrub: 1,
        onUpdate: function (prog) {
          setScroll(prog.progress + index);
        },
      });
    });
  },
});

Shery.makeMagnet(".magnet-button");
