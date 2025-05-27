"use strict";

function orderForm() {
  const snapSlider = document.getElementById('giftOrder-form-slider');
  noUiSlider.create(snapSlider, {
    start: 10000,
    step: 1000,
    connect: 'lower',
    format: wNumb({
      decimals: 0
    }),
    tooltips: [wNumb({
      decimals: 0,
      thousand: ' ',
      postfix: ' &#8381;'
    })],
    range: {
      'min': [2000],
      'max': [50000]
    }
  });
  const btnPlus = document.querySelector('.giftOrder-form-counter__plus');
  const btnMinus = document.querySelector('.giftOrder-form-counter__minus');
  const inputCounter = document.querySelector('.giftOrder-form-counter__input');
  const output = document.querySelector('.giftOrder-form__total span');
  const priceInput = document.getElementById("price-input");
  function calc() {
    const sliderValue = snapSlider.noUiSlider.get();
    const count = inputCounter.value;
    output.textContent = (sliderValue * count).toLocaleString();
    priceInput.value = sliderValue;
  }
  snapSlider.noUiSlider.on('slide', function (v, handle) {
    calc();
  });
  btnPlus.addEventListener('click', function () {
    inputCounter.stepUp();
    calc();
  });
  btnMinus.addEventListener('click', function () {
    inputCounter.stepDown();
    calc();
  });
  calc();
}
orderForm();
function addClassOnScroll(elemId, blockId, classToAdd) {
  document.addEventListener('scroll', function () {
    const elem = document.getElementById(elemId);
    let rect = elem.getBoundingClientRect();
    const elem2 = document.getElementById(blockId);
    if (rect.top <= window.innerHeight) {
      elem2.classList.add(classToAdd);
    } else {
      elem2.classList.remove(classToAdd);
    }
  });
}
addClassOnScroll('jsElem', 'blockGift', 'active');


function subscribeGiftCard() {
    event.preventDefault();
    let result = document.getElementById("result");
    let resultError = document.getElementById("result-error");

    let elements = document.getElementsByClassName("giftOrder-form")[0];
    let formData = new FormData();

    for (let i = 0; i < elements.length; i++) {
        formData.append(elements[i].name, elements[i].value);
    }

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            console.log(xmlHttp.responseText);
            if (xmlHttp.responseText === "OK") {
                elements.style.display = "none";
                result.style.display = "block";
            } else {
                resultError.innerHTML = JSON.parse(xmlHttp.responseText)
            }
        }
    };

    xmlHttp.open("post", "/api/v1/company/gift-course/contact");
    xmlHttp.send(formData);

}
