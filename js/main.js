'use strict';
// Слайдер
const slides = document.querySelectorAll('.slider__item');
const nextBtn = document.querySelector('.slider__next');
const prevBtn = document.querySelector('.slider__prev');

let index = 0;

function showSlide(i) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[i].classList.add('active');
}

nextBtn.addEventListener('click', () => {
    index = (index + 1) % slides.length;
    showSlide(index);
});

prevBtn.addEventListener('click', () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
});

// автопрокрутка
setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
}, 5000);

