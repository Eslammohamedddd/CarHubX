




    const slides = document.querySelector('#name .slides');
const slideCount = document.querySelectorAll('#name .slide').length;
let index = 0;

document.querySelector('#name .next').addEventListener('click', () => {
    index++;
    if(index >= slideCount) index = 0;
    updateSlider();
});

document.querySelector('#name .prev').addEventListener('click', () => {
    index--;
    if(index < 0) index = slideCount - 1;
    updateSlider();
});

function updateSlider() {
    slides.style.transform = `translateX(-${index * 100}%)`;
}

