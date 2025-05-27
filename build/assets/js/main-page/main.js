const authorsSliderAbout = new Swiper(".merionAuthors__slider", {
    slidesPerView: "auto",
    spaceBetween: 20,
    freeMode: true,
    mousewheel: {
        releaseOnEdges: true,
        sensitivity:    1,
    },
});




const modulesSlider = new Swiper('.merionModules-slider', {
    direction: "vertical",
    speed: 800,
    loop: true,
    allowTouchMove: false,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
    on: {
        slideChange: function () {
            let activeIndex = modulesSlider.realIndex + 1; 
            const parent = document.querySelector('.merionModules')
            parent.classList.add('anim')
            parent.dataset.bg = activeIndex;
            setTimeout(() => {
                parent.classList.remove('anim')
            }, 500)
        },
    },
})

const phoneSlider = new Swiper('.merionModules-phone', {
    speed: 800,
    loop: true,
    allowTouchMove: false,
    autoplay: {
        delay: 2500,
        disableOnInteraction: false,
    },
})


