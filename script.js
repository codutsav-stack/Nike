var tl = gsap.timeline();

tl.from(".navbar",{
    x:-200,
    opacity:0,
})
tl.from(".home",{
    x:400,
    opacity:0
})


gsap.registerPlugin(ScrollTrigger);

let tl1 = gsap.timeline({
    scrollTrigger:{
        trigger: ".home",
        start: "top top",
        end: "+=200",
        scrub: 1,
        pin:".home",
        markers: true
    },
});

tl1.to(".home-img",{
    y:700,
    rotate: 0,
    scale:0.95,
    duration:1
})

gsap.from(".second",{
    x:600,
    opacity:0,
    duration:0.5,
    delay:4
})



gsap.registerPlugin(ScrollTrigger);

// Footer animation
let footerTL = gsap.timeline({
    scrollTrigger: {
        trigger: ".footer",
        start: "top 85%",
        toggleActions: "play none none reverse",
        // markers: true
    }
});

// Brand
footerTL.from(".footer-brand h1", {
    y: 50,
    opacity: 0,
    duration: 0.7
})

// Description
.from(".footer-brand p", {
    y: 30,
    opacity: 0,
    duration: 0.5,
    stagger: 0.2
})

// Footer headings
.from(".footer-links h3, .footer-social h3", {
    y: 30,
    opacity: 0,
    duration: 0.5,
    stagger: 0.2
})

// Footer links
.from(".footer-links a, .footer-social a", {
    y: 30,
    opacity: 0,
    duration: 0.5,
    stagger: 0.15,
    clearProps: "all"
})

// Bottom
.from(".footer-bottom", {
    y: 30,
    opacity: 0,
    duration: 0.6
});
