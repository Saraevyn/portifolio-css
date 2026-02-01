document.querySelectorAll('.carousel').forEach(carousel => {
  const images = carousel.querySelectorAll('img');
  let index = 0;

  setInterval(() => {
    images[index].classList.remove('active');
    index = (index + 1) % images.length;
    images[index].classList.add('active');
  }, 4000);
});

document.querySelectorAll('.card').forEach(card => { card.addEventListener('click', () => { card.classList.toggle('expanded'); }); });