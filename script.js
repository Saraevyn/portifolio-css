document.querySelectorAll('.carousel').forEach(carousel => {
  const images = carousel.querySelectorAll('img');
  let index = 0;

  setInterval(() => {
    images[index].classList.remove('active');
    index = (index + 1) % images.length;
    images[index].classList.add('active');
  }, 4000);
});

document.querySelectorAll('.card-content').forEach(cardContent => { 
  cardContent.addEventListener('click', () => { 
    cardContent.parentElement.classList.toggle('expanded'); 
  }); 
});

document.querySelectorAll('.carousel').forEach(carousel => {
  const images = carousel.querySelectorAll('img');
  let currentIndex = 0;

  function showImage(index) {
    images.forEach(img => img.classList.remove('active'));
    images[index].classList.add('active');
  }

  carousel.querySelector('.prev').addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    showImage(currentIndex);
  });

  carousel.querySelector('.next').addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    showImage(currentIndex);
  });
});

const carouselImages = document.querySelectorAll('.carousel img');
const modal = document.getElementById('image-modal');
const modalImg = document.getElementById('modal-img');
const closeBtn = document.querySelector('.close');
const prevBtn = modal.querySelector('.prev');
const nextBtn = modal.querySelector('.next');

let currentIndex = 0;
let imagesList = []; 

function openModal(images, index) {
  imagesList = Array.from(images); 
  currentIndex = index;
  modal.style.display = 'flex';
  modalImg.src = imagesList[currentIndex].src;
}

carouselImages.forEach((img, index) => {
  img.addEventListener('click', () => {
    const parentCarousel = img.closest('.carousel'); 
    const imgs = parentCarousel.querySelectorAll('img'); 
    openModal(imgs, index);
  });
});

prevBtn.addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + imagesList.length) % imagesList.length;
  modalImg.src = imagesList[currentIndex].src;
});

nextBtn.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % imagesList.length;
  modalImg.src = imagesList[currentIndex].src;
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

modal.addEventListener('click', (e) => {

});
