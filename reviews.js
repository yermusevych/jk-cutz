const track = document.querySelector('.review-slides');
const cards = [...track.querySelectorAll('figure')];
const controls = document.querySelector('.review-controls');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const speed = 52;
let visible = false;
let previousTime = 0;
let position = track.scrollLeft;

const copies = cards.map((card) => {
  const copy = card.cloneNode(true);
  copy.setAttribute('aria-hidden', 'true');
  return copy;
});
track.append(...copies);
track.classList.add('review-slides-loop');

function loopWidth() {
  return copies[0].offsetLeft - cards[0].offsetLeft;
}

function setPosition(value) {
  const width = loopWidth();
  if (!width) return;
  position = ((value % width) + width) % width;
  track.scrollLeft = position;
}

function move(direction) {
  const step = cards[1].offsetLeft - cards[0].offsetLeft;
  setPosition(track.scrollLeft + direction * step);
}

function roll(time) {
  if (visible && !document.hidden) {
    const elapsed = Math.min(time - previousTime, 40);
    if (Math.abs(track.scrollLeft - position) > 1) position = track.scrollLeft;
    if (previousTime) setPosition(position + elapsed * speed / 1000);
  }
  previousTime = time;
  window.requestAnimationFrame(roll);
}

controls.querySelector('[data-previous]').addEventListener('click', () => move(-1));
controls.querySelector('[data-next]').addEventListener('click', () => move(1));
const observer = new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
});
observer.observe(track);
controls.hidden = false;
window.requestAnimationFrame(roll);
