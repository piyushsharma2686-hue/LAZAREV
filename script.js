function locomotiveAnimation() {
    gsap.registerPlugin(ScrollTrigger);

    const locoScroll = new LocomotiveScroll({
        el: document.querySelector("#main"),
        smooth: true,

        // for tablet smooth
        tablet: { smooth: true },

        // for mobile
        smartphone: { smooth: true }
    });
    locoScroll.on("scroll", ScrollTrigger.update);

    ScrollTrigger.scrollerProxy("#main", {
        scrollTop(value) {
            return arguments.length
                ? locoScroll.scrollTo(value, 0, 0)
                : locoScroll.scroll.instance.scroll.y;
        },
        getBoundingClientRect() {
            return {
                top: 0,
                left: 0,
                width: window.innerWidth,
                height: window.innerHeight
            };
        }
    });

    ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

    ScrollTrigger.refresh();
}

function navBarAnimation(){
    var nav = document.querySelector("nav");

nav.addEventListener("mouseenter", () => {
    let tl = gsap.timeline();

    tl.to("#nav-bottom", {
        height: "24vh",
        duration: 0.3
    });
    tl.to(".nav-elem h5",{
        display: "block",
        duration: 0.1 
        
    })
    tl.to(".nav-elem h5 span",{
        x: 0,
            opacity: 1,
            duration: 0.4,
            stagger: {
                each: 0.08,
                from: "start"   
            }
    })
});

nav.addEventListener("mouseleave",()=>{
    let t1 = gsap.timeline();

    
    t1.to(".nav-elem h5 span",{
        x: -20,
            opacity: 0,
            duration: 0.25,
            stagger: {
                each: 0.06,
                from: "end"    
            }
    })
    t1.to(".nav-elem h5",{
        display: "none",
         duration: 0.1
    })
    t1.to("#nav-bottom",{
        height: "2vh",
        duration:0.2
    })
})
}
function page2Animation(){
    var rightElems = document.querySelectorAll(".right-div")

    rightElems.forEach(function(elem){
        elem.addEventListener("mouseenter",function(){
            gsap.to(elem.childNodes[3],{
                opacity: 1,
                scale:1
            })
        })
        elem.addEventListener("mouseleave",function(){
            gsap.to(elem.childNodes[3],{
                opacity: 0,
                scale:0
            })
        })
        elem.addEventListener("mousemove",function(dets){
        
                gsap.to(elem.childNodes[3], {
                    x: dets.x - elem.getBoundingClientRect().x -20,
                    y: dets.y - elem.getBoundingClientRect().y -130
                })
        
        })
    })

}
function page3Animation(){
    var playbtn = document.querySelector('.playbtn');
    var video = document.querySelector('video');

    playbtn.addEventListener('click',()=>{
        video.play();
        gsap.to(video,{
            transform: "scaleX(1)  scaleY(1)",
            opacity: 1

        })
    })

    video.addEventListener('click',()=>{
        video.pause(),
        gsap.to(video,{
            transform: "scaleX(0.7)  scaleY(0)",
            opacity: 0

        })
    })
}



var sections = document.querySelectorAll(".sec-right");

sections.forEach(function(elem){
    elem.addEventListener('mouseenter',()=>{
        elem.childNodes[3].style.opacity = 1;
        elem.childNodes[3].play();
    })
    elem.addEventListener('mouseleave',()=>{
        
        elem.childNodes[3].currentTime = 0;
        elem.childNodes[3].pause();
        elem.childNodes[3].style.opacity = 0;
    })
})


// var slides = document.querySelectorAll('.slides')

// slides.forEach(function(elem){
//     var summary = elem.querySelector('.summary')
//     var pageContainer = elem.querySelector('.page-container');
//     let val = 0;
//     summary.addEventListener('click',()=>{
//         if(val===0){
//              pageContainer.style.opacity = 0
//             pageContainer.style.height = '0px'
//             val =1
//         }
//         else{
//            pageContainer.style.opacity = 1
//             pageContainer.style.height = 'auto'
//             val = 0
//         }
       
//     })
// })

var slides = document.querySelectorAll('.slides');

slides.forEach(function(elem){
    var summary = elem.querySelector('.summary');
    var pageContainer = elem.querySelector('.page-container');
   
    // all start open
    elem.classList.add('open');
    gsap.set(pageContainer, { height: "auto", opacity: 1, overflow: 'hidden' });
    
    summary.addEventListener('click', () => {
        var isOpen = elem.classList.contains('open');

        if (isOpen) {
            elem.classList.remove('open');
            gsap.to(pageContainer, {
                height: 0,
                opacity: 0,
                duration: 0.4,
                ease: "power2.inOut"
            });
           
        } else {
            elem.classList.add('open');
            gsap.to(pageContainer, {
                height: "auto",
                opacity: 1,
                duration: 0.5,
                ease: "power2.inOut"
            });
            
        }
    });
});
document.querySelectorAll('.slides').forEach((slide) => {
    const summary = slide.querySelector('.summary');
    const icon = slide.querySelector('.sh2 i');
    let isOpen = true; // matches your CSS default of rotate(180deg)

    summary.addEventListener('click', () => {
        isOpen = !isOpen;
        gsap.to(icon, {
            rotate: isOpen ? 180 : 0,
            duration: 0.4,
            ease: "power2.inOut"
        });
    });
});



gsap.from(".page6-btns h5",{
    x:0,
    duration:1,
    scrollTrigger:{
        trigger:".page6-btns",
        scroller: "body",
        start: "top 80%",
        end: "top 10%",
        scrub: true
    }
})



page2Animation()
navBarAnimation();
page3Animation();
// locomotiveAnimation()

function loadingAnimation() {

    // Always start from Page 1
    window.scrollTo(0, 0);

    // Lock scrolling
    document.body.style.overflow = "hidden";

    var tl = gsap.timeline({
        onComplete: () => {
            // Unlock scrolling after animation
            document.body.style.overflow = "auto";
        }
    });

    tl.from("#page1", {
        opacity: 0,
        duration: 0.2,
        delay: 0.2
    });

    tl.from("#page1", {
        transform: "scaleX(0.7) scaleY(0.2) translateY(80%)",
        borderRadius: "150px",
        duration: 2,
        ease: "expo.out"
    });

    tl.from("nav", {
        opacity: 0,
        delay: -0.2
    });

    tl.from("#page1 h1, #page1 p, #page1 div", {
        opacity: 0,
        duration: 0.5,
        stagger: 0.2
    });
}

// loadingAnimation();

 