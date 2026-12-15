document.getElementById("contactForm")
.addEventListener("submit", function(e){

    e.preventDefault();

    alert(
        "Thank you for contacting Western Build Construction Ltd. We will get back to you soon."
    );

    this.reset();
});


const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {

    const question =
    item.querySelector('.faq-question');

    question.addEventListener('click', () => {

        item.classList.toggle('active');

    });

});

const galleryImages =
document.querySelectorAll('.gallery-item img');

const lightbox =
document.querySelector('.lightbox');

const lightboxImage =
document.getElementById('lightbox-image');

const closeLightbox =
document.querySelector('.close-lightbox');

galleryImages.forEach(image => {

    image.addEventListener('click', () => {

        lightbox.style.display = 'flex';

        lightboxImage.src = image.src;

    });

});

closeLightbox.addEventListener('click', () => {

    lightbox.style.display = 'none';

});

const counters = document.querySelectorAll('.counter');

const startCounters = () => {

    counters.forEach(counter => {

        const target = +counter.getAttribute('data-target');

        const updateCounter = () => {

            const current = +counter.innerText;

            const increment = target / 100;

            if(current < target){

                counter.innerText =
                Math.ceil(current + increment);

                setTimeout(updateCounter, 20);

            } else {

                counter.innerText = target;

            }

        };

        updateCounter();

    });

};


// Start when section appears
const statsSection =
document.querySelector('.stats');

const observer =
new IntersectionObserver(entries => {

    if(entries[0].isIntersecting){

        startCounters();

        observer.disconnect();

    }

});

observer.observe(statsSection);



const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){
        topBtn.style.display = "block";
    }else{
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});