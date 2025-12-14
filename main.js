// Hamburger ==>
let hamburger = document.getElementById("hamburger");
let navMenu = document.getElementById("nav-menu");

let navLink = document.querySelectorAll(".nav-link");

let showMenu = () => {
    navMenu.classList.toggle("left-[-100%]");
    hamburger.classList.toggle("ri-close-large-line");
}

hamburger.addEventListener("click" , showMenu);

navLink.forEach((item) => {
    item.addEventListener("click" , showMenu);
})

// Swiper ===>
const swiper = new Swiper('.swiper', {
  // Optional parameters
  speed: 400,
  spaceBetween: 30,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false
  },

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },

  grabCursor: true,

  breakpoints: {
    640: {
        slidesPerView: 1
    },
    768: {
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    }
  }
});

// Scroll Up ==>
let scrollArrow = document.getElementById("scroll-up");

window.addEventListener("scroll", function () {
  let scrollTop = window.scrollY;

  if (scrollTop >= 400) {
    scrollArrow.classList.remove("hidden");
  } else {
      scrollArrow.classList.add("hidden");
  }
});

function scrollUp() {
  window.scroll({
    top: 0,
    behavior: "smooth"
  });
}

scrollArrow.addEventListener("click" , scrollUp);

// Scroll Header ==>
let scrollHeader = document.getElementById("navbar");

window.addEventListener("scroll", function () {
  let scrollTop = window.scrollY;

  if (scrollTop >= 600) {
    scrollHeader.classList.add("border-b-2" , "border-yellow-500");
  } else {
      scrollHeader.classList.remove("border-b-2" , "border-yellow-500");
  }
});

// Scroll Active Links ==>
let sectionsLinks = document.querySelectorAll("section");
let navLinks = document.querySelectorAll(".nav-link");

let activeLinks = () => {
  let current = "home";

  sectionsLinks.forEach((section) => {
    const sectionTop = section.offsetTop;

    if(window.scrollY >= sectionTop - 60) {
      current = section.getAttribute("id");
    }

    // Active Link
    navLinks.forEach((link) => {
      link.classList.remove("active");
      if(link.href.includes(current)) {
        link.classList.add("active");
      }
    })

  })
}

window.addEventListener("scroll" , activeLinks);

// ScrollReveal Animation =>
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 300,
  reset: true
});

// Titles
sr.reveal(".home__content , .about__top , .popular__top , .reveiw__top , .review__swiper , .footer__icon , .footer__content , .copy__right");

// Home Image
sr.reveal(".home__image" , {delay: 500 , scale: 0.5});

// Cards
sr.reveal(".service__card , .populer-cart" , {interval: 100});

// about
sr.reveal(".about__leaf" , {delay: 1000 , origin: "right"});
sr.reveal(".about__item__1__content , .about__item__2__img" , {origin: "right"});
sr.reveal(".about__item__1__img , .about__item__2__content" , {origin: "left"});

// review & footer leaf
sr.reveal(".review__leaf , .footer__floral" , {delay:1000 , origin: "left"});