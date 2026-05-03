function timeLine(){
    var tl = gsap.timeline();

tl.from("nav .logo , nav .nav-links li",{
    duration:1,
    y:-40,
    opacity:0,
    stagger:0.15,
    delay:1,
})



tl.to("nav .nav-cta" ,{
   scale:1.2,  
//    duration:1,
//    delay:0.3,        
   backgroundColor: "#24a0ed",
   color:"red",
})  
tl.to("nav .nav-cta" ,{

backgroundColor: "black",
color:"white",  
}) 

tl.from(".container .hero-image ",{
    duration:1,
    opacity:0.5,
    stagger:1,   
    scale:0,
})  


tl.from(".container  h1  ",{
    duration:1,
    opacity:0.5,
    // delay:0.3,
    stagger:1,   
    scale:0,
}) 
tl.from(".container .p  ",{  
    x:-700, 
    opacity:0,    
    duration:1,
    opacity:1,
    stagger:1,   
    // scale:0,
}) 
tl.to(".container .btn-hero",{
    duration:1,
    color:"purple   ",  
})  
tl.from(".brand-logos span",{
     duration:0.8,
     y:-100,
     opacity:0,
     duration:1,
     delay:0.8,
     stagger:0.3,   
     scale:0,
})   
}
// timeLine()

gsap.registerPlugin(ScrollTrigger);

gsap.from("#services .services-desc", {
    x: -500, // Move along the x-axis
    opacity: 0,
    duration: 1,
    scrollTrigger: {
        trigger: "#services",
        start: "top 80%",
        end: "top 30%",
        scrub: 2,
        markers: true
    }
});