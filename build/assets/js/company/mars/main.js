document.addEventListener("DOMContentLoaded", () => {
    let lastScrollTop = 0;

    window.addEventListener("scroll", () => {
        const top = window.scrollY || window.pageYOffset;

        // Р”РѕР±Р°РІРёРј СѓСЃР»РѕРІРёРµ РїСЂРѕРІРµСЂРєРё РёР·РјРµРЅРµРЅРёСЏ РїРѕР·РёС†РёРё РїСЂРѕРєСЂСѓС‚РєРё
        if (top !== lastScrollTop) {
            const layers = document.querySelectorAll(".parallax__layer");
            layers.forEach(layer => {
                const speed = layer.getAttribute('data-speed');
                const yPos = -(top * speed / 200);
                layer.style.transform = `translate3d(0px, ${yPos}px, 0px)`;
            });

            lastScrollTop = top;
        }
    });
});

const marsLandingAbout = document.querySelector('.marsLandingCondition');
const hiddenBtn = document.querySelector('.marsLanding__hidden-btn');
let lastKnownScrollPosition = 0;
let ticking = false;

function toggleHiddenBtnVisibility(scrollPos) {
  if (scrollPos >= marsLandingAbout.offsetTop) {
    hiddenBtn.classList.add('visible');
  } else {
    hiddenBtn.classList.remove('visible');
  }
}

function handleScroll() {
  lastKnownScrollPosition = window.scrollY;

  if (!ticking) {
    window.requestAnimationFrame(function () {
      toggleHiddenBtnVisibility(lastKnownScrollPosition);
      ticking = false;
    });

    ticking = true;
  }
}

window.addEventListener('scroll', handleScroll);



const item4 = document.querySelector('.marsLandingIntro__images-item-6');
window.addEventListener('mousemove', e => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    setTimeout(() => {
        item4.style.transform = `translate(-${x * 20}px, -${y * 20}px)`;
    }, 300);
});
