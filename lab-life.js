const viewer = document.querySelector('#viewer');
const photos = Array.from(document.querySelectorAll('.album a'));
const enlarged = viewer.querySelector('img');
let current = 0;

function showPhoto(index) {
  current = (index + photos.length) % photos.length;
  const link = photos[current];
  enlarged.src = link.href;
  enlarged.alt = link.querySelector('img').alt;
  viewer.querySelector('span').textContent = (current + 1) + ' / ' + photos.length;
}

photos.forEach((link, index) => {
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    link.focus({preventScroll: true});
    showPhoto(index);
    viewer.showModal();
  });
});

viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
  const step = event.target.dataset.step;
  if (step) showPhoto(current + Number(step));
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') showPhoto(current - 1);
  if (event.key === 'ArrowRight') showPhoto(current + 1);
});
