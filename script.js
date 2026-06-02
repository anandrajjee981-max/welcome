gsap.to(".page2 h1", {
  xPercent: -150, // Shorthand for translateX(-100%)
  ease: "none",   // Crucial for scrub: the movement should feel linear with the scroll
  scrollTrigger: {
    trigger: ".page2",
    scroller: "body",
    start: "top 0%",    // Pinning usually looks best starting at the very top
    end: "top -100%",   // This determines how long the user has to scroll
    scrub: 2,           // Keeps the movement smooth
    pin: true,          // Holds .page2 in place while the H1 moves
         // Keep these on until you're happy with the timing
  }
});
 var path ="M 10 100 Q 250 100 490 100"
var finalpath = "M 10 100 Q 250 100 490 100";

let string = document.querySelector(".page1");

string.addEventListener("mousemove", function (val) {

  let rect = string.getBoundingClientRect();

  let x = val.clientX - rect.left;
  let y = val.clientY - rect.top;

  // optional control (smooth feel ke liye)
  y = Math.max(0, Math.min(400, y));

  let path = `M 10 100 Q ${x} ${y} 490 100`;

  gsap.to("svg path", {
    attr: { d: path },
    duration: 0.2,
    ease: "power3.out"
  });

});

string.addEventListener("mouseleave", function () {

  gsap.to("svg path", {
    attr: { d: finalpath },
    duration: 1,
    ease: "elastic.out(1, 0.3)"
  });

});
let page = document.querySelector(".page3")
let img = document.querySelector("#image ")
let circle = document.querySelector(".circle")

page.addEventListener("mousemove", function(elem) {
  gsap.to(circle, {
    x: elem.clientX,
    y: elem.clientY,
    duration: 1,
    ease: "power3.out",
    xPercent: -50, // Circle ko horizontally center karne ke liye
    yPercent: -50  // Circle ko vertically center karne ke liye
  })
})

img.addEventListener("mouseenter", function() {
  circle.innerHTML = "view more"
  gsap.to(circle, {
    scale: 4,
    backgroundColor: "#ffffffcc", // Thoda transparent white
    duration: 0.5,
    ease: "power2.out"
  })
})

img.addEventListener("mouseleave", function() {
  circle.innerHTML = ""
  gsap.to(circle, {
    scale: 1, // Wapas chhota ho jaye
    backgroundColor: "#fff",
    duration: 0.5,
    ease: "power2.out"
  })
})
