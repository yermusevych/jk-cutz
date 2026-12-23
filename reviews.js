const carousel = document.querySelector('.review-carousel');
const slides = [...carousel.querySelectorAll('figure')];
const controls = carousel.querySelector('.review-controls');
const counter = controls.querySelector('.review-count');
const [previous, next] = controls.querySelectorAll('button');
let current = 0;

function showReview(index) {
  current = (index + slides.length) % slides.length;
  slides.forEach((slide, position) => {
    slide.hidden = position !== current;
  });
  counter.textContent = `${current + 1} / ${slides.length}`;
}

previous.addEventListener('click', () => showReview(current - 1));
next.addEventListener('click', () => showReview(current + 1));
showReview(0);
controls.hidden = false;
