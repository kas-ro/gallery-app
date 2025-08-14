const images = window.__IMAGES__ || [];
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const btnClose = document.querySelector('.close');
const btnPrev = document.querySelector('.nav.prev');
const btnNext = document.querySelector('.nav.next');
let current = 0;

document.querySelectorAll('.item img').forEach(img => {
  img.addEventListener('click', () => open(+img.dataset.index));
});

function open(idx){
  current = idx;
  lbImg.src = images[current];
  lightbox.classList.remove('hidden');
}

function close(){
  lightbox.classList.add('hidden');
  lbImg.src = '';
}

function prev(){ current = (current - 1 + images.length) % images.length; lbImg.src = images[current]; }
function next(){ current = (current + 1) % images.length; lbImg.src = images[current]; }

btnClose.addEventListener('click', close);
btnPrev.addEventListener('click', prev);
btnNext.addEventListener('click', next);

document.addEventListener('keydown', (e)=>{
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Escape') close();
  if (e.key === 'ArrowLeft') prev();
  if (e.key === 'ArrowRight') next();
});

lightbox.addEventListener('click', (e)=>{
  if (e.target === lightbox) close();
});
