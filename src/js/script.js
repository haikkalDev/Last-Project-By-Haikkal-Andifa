// Chatgpt Ai : untuk membuat saat memasuki halaman akan memperlihatkan progress berjalan
const whoSection = document.querySelector(".background-who-container");
const progressBars = document.querySelectorAll(".progress");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {

            progressBars.forEach(bar => {
                const percent = bar.querySelector(".percent").dataset.progress;
                const fill = bar.querySelector(".proline-fill");

                fill.style.width = percent + "%";
            });

            observer.unobserve(whoSection);
        }
    });
}, {
    threshold: 0.4
});

observer.observe(whoSection)
// Ai membuat carousel
const track = document.querySelector('.carousel-track');
const slides = document.querySelectorAll('.slide');
const nextBtn = document.querySelector('.right');
const prevBtn = document.querySelector('.left');

let currentIndex = 0;

function updateCarousel() {
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

nextBtn.addEventListener('click', () => {
    if (currentIndex < slides.length - 1) {
        currentIndex++;
        updateCarousel();
    }
});

prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
        currentIndex--;
        updateCarousel();
    }
});

const counters = document.querySelectorAll(".counter");
const awardSection = document.querySelector(".award-background");
let started = false;

function animateCounter(counter) {
    const target = +counter.getAttribute("data-target");
    let current = 0;

    const interval = setInterval(() => {
        current++;
        counter.innerText = current;

        if (current >= target) {
            clearInterval(interval);
        }
    }, 70); 
}

function runCounter() {
    counters.forEach(counter => {
        animateCounter(counter);
    });
}

window.addEventListener("scroll", () => {
    const sectionTop = awardSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight && !started) {
        started = true;
        runCounter();
    }
});