const sliderTrack = document.querySelector(".slider-track");
const slides = document.querySelectorAll(".testimonial-card");

const prevBtn = document.querySelector(".slider-btn--prev");
const nextBtn = document.querySelector(".slider-btn--next");

const dots = document.querySelectorAll(".slider-dot");

let currentSlide = 0;

function updateSlider(){

    sliderTrack.style.transform =
        `translateX(-${currentSlide * 100}%)`;

    dots.forEach(dot => dot.classList.remove("active"));

    dots[currentSlide].classList.add("active");

}

nextBtn.addEventListener("click",()=>{

    currentSlide++;

    if(currentSlide>=slides.length){

        currentSlide=0;

    }

    updateSlider();

});

prevBtn.addEventListener("click",()=>{

    currentSlide--;

    if(currentSlide<0){

        currentSlide=slides.length-1;

    }

    updateSlider();

});

dots.forEach((dot,index)=>{

    dot.addEventListener("click",()=>{

        currentSlide=index;

        updateSlider();

    });

});

setInterval(()=>{

    currentSlide++;

    if(currentSlide>=slides.length){

        currentSlide=0;

    }

    updateSlider();

},5000);