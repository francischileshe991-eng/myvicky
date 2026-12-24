'use strict';
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!prefersReducedMotion) {
  const flowers = ['✿', '❀', '🌸'];
  const addFlower = () => {
    if (document.querySelectorAll('.falling-flower').length >= 9) return;
    const flower = document.createElement('span');
    flower.className = 'falling-flower';
    flower.setAttribute('aria-hidden', 'true');
    flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
    flower.style.left = `${Math.random() * 100}%`;
    flower.style.fontSize = `${14 + Math.random() * 12}px`;
    flower.style.setProperty('--fall-duration', `${12 + Math.random() * 8}s`);
    flower.style.setProperty('--fall-drift', `${(Math.random() - 0.5) * 140}px`);
    document.body.appendChild(flower);
    flower.addEventListener('animationend', () => flower.remove(), { once: true });
  };
  addFlower();
  window.setInterval(addFlower, 2200);
}
if ('IntersectionObserver' in window && !prefersReducedMotion) {
  document.documentElement.classList.add('js-motion');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
}
document.querySelectorAll('.note').forEach(note => note.addEventListener('click', () => {
  const expanded = note.getAttribute('aria-expanded') === 'true';
  note.setAttribute('aria-expanded', String(!expanded));
  note.querySelector('.note-hint').textContent = expanded ? 'tap for a little more love +' : 'a little love, just for you −';
}));
const gardenNote = document.querySelector('#garden-note');
const flowerBouquet = document.querySelector('#flower-bouquet');
const bouquetHeads = document.querySelector('#bouquet-heads');
const collectFlowerButton = document.querySelector('#collect-flower');
let selectedFlower = null;
document.querySelectorAll('.garden-flower').forEach(flower => flower.addEventListener('click', () => {
  if (flower.classList.contains('picked')) return;
  selectedFlower = flower;
  gardenNote.textContent = flower.dataset.note;
  document.querySelectorAll('.garden-flower').forEach(item => item.classList.toggle('selected', item === flower));
  collectFlowerButton.hidden = false;
  collectFlowerButton.innerHTML = `Collect ${flower.querySelector('.flower-name').textContent} <span aria-hidden="true">✿</span>`;
}));
collectFlowerButton.addEventListener('click', () => {
  if (!selectedFlower) return;
  const flower = selectedFlower;
  flower.classList.add('picked');
  flower.classList.remove('selected');
  flower.setAttribute('aria-pressed', 'true');
  flower.setAttribute('aria-label', `Picked ${flower.querySelector('.flower-name').textContent}`);
  flowerBouquet.querySelector('.bouquet-empty')?.remove();
  const flowerType = [...flower.classList].find(name => name.startsWith('flower-'));
  const blossom = document.createElement('span');
  blossom.className = `bouquet-flower ${flowerType}`;
  blossom.textContent = '✿';
  blossom.setAttribute('aria-hidden', 'true');
  bouquetHeads.appendChild(blossom);
  const source = flower.querySelector('.bloom').getBoundingClientRect();
  const target = flowerBouquet.querySelector('.bouquet-paper').getBoundingClientRect();
  const flight = document.createElement('span');
  flight.className = `flower-flight ${flowerType}`;
  flight.textContent = '✿';
  flight.setAttribute('aria-hidden', 'true');
  flight.style.left = `${source.left + source.width / 2}px`;
  flight.style.top = `${source.top + source.height / 2}px`;
  document.body.appendChild(flight);
  const endX = target.left + target.width / 2 - source.left - source.width / 2;
  const endY = target.top + target.height / 2 - source.top - source.height / 2;
  if (prefersReducedMotion) {
    flight.remove();
  } else {
    const animation = flight.animate([
      { transform: 'translate(-50%, -50%) scale(1.15) rotate(-15deg)', opacity: 1 },
      { transform: `translate(calc(-50% + ${endX}px), calc(-50% + ${endY}px)) scale(.5) rotate(25deg)`, opacity: .2 }
    ], { duration: 700, easing: 'cubic-bezier(.2,.75,.25,1)' });
    animation.finished.finally(() => flight.remove());
  }
  flowerBouquet.setAttribute('aria-label', `Bouquet with ${flowerBouquet.querySelectorAll('.bouquet-flower').length} flowers`);
  gardenNote.textContent = `${flower.querySelector('.flower-name').textContent} added to your bouquet ♡`;
  selectedFlower = null;
  collectFlowerButton.hidden = true;
});
const letterDialog = document.querySelector('#letter-dialog');
document.querySelector('#open-letter').addEventListener('click', () => letterDialog.showModal());
document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
});
const photos = [...document.querySelectorAll('[data-photo]')];
const photoDialog = document.querySelector('#photo-dialog');
let photoIndex = 0;
function displayPhoto(index) {
  photoIndex = (index + photos.length) % photos.length;
  const photo = photos[photoIndex];
  document.querySelector('#expanded-photo').src = photo.dataset.photo;
  document.querySelector('#expanded-photo').alt = photo.querySelector('img').alt;
  document.querySelector('#photo-caption').textContent = photo.dataset.caption;
  document.querySelector('#photo-position').textContent = `${photoIndex + 1} / ${photos.length}`;
}
photos.forEach((photo, index) => photo.addEventListener('click', () => { displayPhoto(index); photoDialog.showModal(); }));
document.querySelector('#previous-photo').addEventListener('click', () => displayPhoto(photoIndex - 1));
document.querySelector('#next-photo').addEventListener('click', () => displayPhoto(photoIndex + 1));
photoDialog.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') { event.preventDefault(); displayPhoto(photoIndex - 1); }
  if (event.key === 'ArrowRight') { event.preventDefault(); displayPhoto(photoIndex + 1); }
});
let kisses = 0;
const kissMessages = ['One for your forehead. One for each cheek. And a few extra, just because. ♡', 'A few more? For you, always. ♡', 'Okay, now I’m definitely smiling at my own screen. ♡', 'There’s no running out of love for you, Vicky. ♡'];
document.querySelector('#kiss-button').addEventListener('click', () => {
  document.querySelector('#kiss-message').textContent = kissMessages[kisses++ % kissMessages.length];
  if (prefersReducedMotion || document.querySelectorAll('.love-particle').length > 40) return;
  for (let i = 0; i < 22; i++) {
    const heart = document.createElement('span');
    heart.className = 'love-particle';
    heart.setAttribute('aria-hidden', 'true');
    heart.textContent = ['♡', '♥', '💋', '❤'][i % 4];
    heart.style.left = `${Math.random() * 95}%`;
    heart.style.color = ['#902e46', '#c46a86', '#df93a8'][i % 3];
    heart.style.fontSize = `${20 + Math.random() * 25}px`;
    heart.style.animationDelay = `${Math.random() * 0.55}s`;
    heart.style.setProperty('--drift', `${(Math.random() - .5) * 180}px`);
    heart.style.setProperty('--turn', `${(Math.random() - .5) * 120}deg`);
    heart.addEventListener('animationend', () => heart.remove(), { once: true });
    document.body.appendChild(heart);
  }
});
let ticking = false;
function updateProgress() {
  const height = document.documentElement.scrollHeight - window.innerHeight;
  document.querySelector('.reading-progress').style.width = `${height > 0 ? window.scrollY / height * 100 : 0}%`;
  ticking = false;
}
window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(updateProgress); ticking = true; } }, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();
