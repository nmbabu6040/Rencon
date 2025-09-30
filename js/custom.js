$(document).ready(function () {
  $(".owl-carousel").owlCarousel({
    loop: true,
    margin: 20,
    nav: true,
    navText: [
      '<i class="fa-solid fa-arrow-left leftArrow"></i>',
      '<i class="fa-solid fa-arrow-right rightArrow"></i>',
    ],
    autoplay: true,
    responsiveClass: true,
    responsive: {
      0: {
        items: 1,
      },
      320: {
        items: 1,
      },
      576: {
        items: 2,
      },
      768: {
        items: 3,
      },
      992: {
        items: 3,
      },
      1200: {
        items: 3,
      },
    },
  });
});

// venobox js start
new VenoBox({
  selector: ".my-video-links",
});

// AOS animation start
AOS.init();

// Fixed socail icon scroll color variention
const fb = document.getElementById("fbicon");
const link = document.getElementById("linkicon");
const yt = document.getElementById("youtubeicon");

window.addEventListener("scroll", () => {
  let scrollY = window.scrollY;

  if (scrollY < 600) {
    fb.style.color = "#0d6efd"; // Blue
    link.style.color = "#0d6efd"; // Blue
    yt.style.color = "#0d6efd"; // Blue
  } else if (scrollY < 1000) {
    fb.style.color = "#ffc107"; // Yellow
    link.style.color = "#ffc107"; // Yellow
    yt.style.color = "#ffc107"; // Yellow
  } else if (scrollY < 1500) {
    fb.style.color = "#a0ff07ff"; // lemon
    link.style.color = "#a0ff07ff"; // lemon
    yt.style.color = "#a0ff07ff"; // lemon
  } else if (scrollY < 2000) {
    fb.style.color = "#ff2c07ff"; // red
    link.style.color = "#ff2c07ff"; // red
    yt.style.color = "#ff2c07ff"; //red
  } else if (scrollY < 2500) {
    fb.style.color = "#000"; // Black
    link.style.color = "#000"; // Black
    yt.style.color = "#000"; //Black
  } else if (scrollY < 3000) {
    fb.style.color = "#ff07eaff"; // Pink
    link.style.color = "#ff07eaff"; // Pink
    yt.style.color = "#ff07eaff"; // Pink
  } else if (scrollY < 3500) {
    fb.style.color = "green"; // Green
    link.style.color = "green"; // Green
    yt.style.color = "green"; // Green
  } else if (scrollY < 4000) {
    fb.style.color = "#eed33aff"; // White yellow
    link.style.color = "#eed33aff"; // White yellow
    yt.style.color = "#eed33aff"; // White yellow
  } else {
    fb.style.color = "#3aeed6ff"; // ocean
    link.style.color = "#3aeed6ff"; // ocean
    yt.style.color = "#3aeed6ff"; // ocean
  }
});
