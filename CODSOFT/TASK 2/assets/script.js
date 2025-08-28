const showMenu = (toggleId, navId) =>{
    const toggle = document.getElementById(toggleId),
    nav = document.getElementById(navId)

    if(toggle && nav){
        toggle.addEventListener('click', ()=>{
            nav.classList.toggle('show')
        })
    }
}
// Highlight title and description when "Description" nav item is clicked
document.addEventListener('DOMContentLoaded', () => {
    const descBtn = document.querySelector('.nav__item a.nav__link');
    const title = document.querySelector('.home__title');
    const description = document.querySelector('.home__description');

    if (descBtn && title && description) {
        descBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent # jump since href="#"
            
            // Smooth scroll to top section
            title.scrollIntoView({ behavior: 'smooth', block: 'center' });

            // Add highlight class
            title.classList.add('highlight');
            description.classList.add('highlight');

            // Remove after animation
            setTimeout(() => {
                title.classList.remove('highlight');
                description.classList.remove('highlight');
            }, 1500);
        });
    }
});

// Scroll to Buy section on "Buy" button click
document.addEventListener('DOMContentLoaded', () => {
    const buyBtn = document.querySelector('.nav__btn');
    const buySection = document.getElementById('buy-section');

    if (buyBtn && buySection) {
        buyBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent default anchor behavior
            buySection.scrollIntoView({ behavior: 'smooth' });
        });
    }
});

showMenu('nav-toggle','nav-menu')

// Scroll effect on navbar
window.addEventListener('scroll', () => {
    const header = document.querySelector('.l-header');
    if (window.scrollY > 10) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

/*-- ANIMATE GSAP --*/

/*TEXT*/ 
gsap.from('.home__title', {opacity: 0, duration: 1.5, delay: .5, y: 50})
gsap.from('.home__description', {opacity: 0, duration: 1.5, delay: .8, y: 50})

/*IMG AIRPOD*/
gsap.from('.airpod1', {opacity: 0, duration: 2, delay: 1.2, y: -40})
gsap.from('.airpod2', {opacity: 0, duration: 2, delay: 1.4, y: 40})

/*NAV*/
gsap.from('.nav__logo', {opacity:0, duration: 2.5, delay: 1.5, y: 25});
gsap.from('.nav__toggle', {opacity:0, duration: 2.5, delay: 1.7, y: 25});
gsap.from('.nav__item', {opacity: 0, duration: 2.5, delay: 1.9, y: 25, ease:'expo.out', stagger: .3})
gsap.from('.nav__btn', {opacity:0, duration: 2.5, delay: 2, y: 25});


/*SCROLL*/
gsap.from('.home__scroll', {opacity: 0, duration: 1.5, delay: 2.3, y: 30})



/*-- ANIMATE SCROLLMAGIC --*/
var animate = new TimelineMax({onUpdate:updatePercentage})
var  controller = new ScrollMagic.Controller()

/*DETAILS*/
animate
.from('.airpods', {opacity: 0, y: 25, duration: 1})
.from('.details__video', {opacity: 0, y: 25, duration: 1}, "-=0.8")  // overlaps slightly
.from('.details__box', {opacity: 0, y: 25, duration: 1, ease: 'expo.out', stagger: 0.4});


var scene = new ScrollMagic.Scene({
    triggerElement: ".details__box",
})

.setTween(animate)
.addTo(controller)

function updatePercentage(){
    animate.progress()
}
