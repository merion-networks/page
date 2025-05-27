"use strict";

AOS.init();
window.addEventListener("scroll", function (event) {
  var top = this.pageYOffset;
  var layers = this.document.querySelectorAll('.mainIntro-doodles__item');
  var speed, yPos;
  layers.forEach(item => {
    speed = item.dataset.speed;
    var yPos = -(top * speed / 100);
    item.style.transform = `translate3d(0px, ${yPos}px, 0px)`;
  });
});
function animateArrows() {
  const items = document.querySelectorAll('.decor-arrow');
  if (!items.length) return;
  items.forEach(item => {
    const start = +item.dataset.start;
    setTimeout(() => {
      item.classList.add('animate');
    }, start);
  });
}
animateArrows();
function animateStars() {
  const items = document.querySelectorAll('.decor-star');
  if (!items.length) return;
  items.forEach(item => {
    const start = +item.dataset.start;
    setTimeout(() => {
      item.classList.add('animate');
    }, start);
  });
}
animateStars();
function animateLinks() {
  const items = document.querySelectorAll('.mainIntro-categories__link');
  if (!items.length) return;
  items.forEach(item => {
    const start = +item.dataset.start;
    setTimeout(() => {
      item.classList.add('visible');
    }, start);
  });
}
animateLinks();
function animateTitle() {
  const items = document.querySelectorAll('.title-animate');
  if (!items.length) return;
  items.forEach(item => {
    item.classList.add('hide');
  });
}
animateTitle();