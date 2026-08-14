// setTimeout, setInterval
// console.log('start')

function clock() {
    let date = new Date();

    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    let ampm = hours >= 12 ? "PM" : "AM";

    hours = hours % 12;
    hours = hours === 0 ? 12 : hours;

    hours = String(hours).padStart(2, "0");
    minutes = String(minutes).padStart(2, "0");
    seconds = String(seconds).padStart(2, "0");

    document.getElementById("clock").textContent =
        `${hours}:${minutes}:${seconds} ${ampm}`;
}

clock();

setInterval(clock, 1000);

function countdown() {
    let now = new Date();

    let target = new Date();
    target.setHours(20, 0, 0, 0);

    let difference = target - now;

    if (difference < 0) {
        document.getElementById("countdown").textContent =
            "ლექცია";
        return;
    }

    let days = Math.floor(difference / (1000 * 60 * 60 * 24));
    let hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );
    let minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    document.getElementById("countdown").textContent =
        `${days} დღე ${hours} საათი ${minutes} წუთი`;
}

countdown();

setInterval(countdown, 1000);

function sliderFn() {
    const slides = document.querySelectorAll('.slide');
    const paginationBtns = document.querySelectorAll('.pagination-btns button');
    const paginationBtnsWrapper = document.querySelector('.pagination-btns');
    const slidesWrapper = document.querySelector('.slides');

    let activeIndex = 0;

    function renderSlides() {
        slides.forEach((slide, index) => {
            if (activeIndex === index) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        paginationBtns.forEach((btn, index) => {
            if (activeIndex === index) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }

    function goToNextSlide() {
        if (activeIndex === slides.length - 1) {
            activeIndex = 0;
        } else {
            activeIndex++;
        }

        renderSlides();
    }


    renderSlides();


    let intervalId = setInterval(goToNextSlide, 5000);

    slidesWrapper.addEventListener('mouseenter', function () {
        clearInterval(intervalId);
    });

    slidesWrapper.addEventListener('mouseleave', function () {
        intervalId = setInterval(goToNextSlide, 5000);
    });


    paginationBtnsWrapper.addEventListener('click', function (event) {
        if (event.target.tagName === 'BUTTON') {
            activeIndex = Number(event.target.dataset.slideNumber) - 1;
            renderSlides();
        }
    });
}

sliderFn();