// "use strict";
//
// function showSearch() {
//   const main = document.querySelector('.searchForm');
//   if (!main) return;
//   const btn = main.querySelector('.searchForm__open');
//   const wrapper = document.querySelector('.header__search');
//   btn.addEventListener('click', function (e) {
//     main.classList.toggle('open');
//     btn.classList.toggle('active');
//     wrapper.classList.toggle('fw');
//   });
// }
// showSearch();
// function mobileMenu() {
//   const btn = document.querySelector('.open-menu');
//   const content = document.querySelector('.header__menu');
//   const body = document.documentElement;
//   if (!btn) return;
//   btn.addEventListener('click', function (e) {
//     e.preventDefault();
//     btn.classList.toggle('active');
//     content.classList.toggle('open');
//     body.classList.toggle('o-hidden');
//   });
// }
// mobileMenu();
// function tabs() {
//   const main = document.querySelectorAll('.tabs');
//   if (!main.length) return;
//   main.forEach(item => {
//     const buttons = item.querySelectorAll('.tabs-link');
//     const content = item.querySelectorAll('.tabs-content');
//     buttons.forEach(btn => {
//       btn.addEventListener('click', function (e) {
//         e.preventDefault();
//         buttons.forEach(i => i.classList.remove('selected'));
//         content.forEach(i => i.classList.remove('active'));
//         btn.classList.add('selected');
//         const tabs = btn.dataset.tabs;
//         item.querySelector(`.tabs-content[data-tabs="${tabs}"]`).classList.add('active');
//       });
//     });
//   });
// }
// tabs();
// const newsSlider = new Swiper(".news-slider", {
//   spaceBetween: 10,
//   slidesPerView: 'auto',
//   breakpoints: {
//     768: {
//       spaceBetween: 20
//     }
//   }
// });
// const moreArticlesSlider = new Swiper(".article-more__slider", {
//   spaceBetween: 10,
//   slidesPerView: 'auto',
//   breakpoints: {
//     768: {
//       spaceBetween: 20
//     }
//   }
// });
// var swiper = new Swiper(".categorySlider-controls", {
//   spaceBetween: 14,
//   slidesPerView: 'auto',
//   speed: 600,
//   watchSlidesProgress: true,
//   allowTouchMove: false,
//   slidesOffsetStart: 0,
//   slidesOffsetBefore: 50,
//   breakpoints: {
//     768: {
//       spaceBetween: 20,
//       slidesOffsetStart: 0,
//       slidesOffsetBefore: 68
//     },
//     1025: {
//       spaceBetween: 28
//     }
//   }
// });
// var categorySlider = new Swiper(".categorySlider-slider", {
//   spaceBetween: 10,
//   speed: 600,
//   slidesPerView: 1,
//   thumbs: {
//     swiper: swiper
//   },
//   navigation: {
//     prevEl: '.categorySlider-prev',
//     nextEl: '.categorySlider-next'
//   }
// });
// categorySlider.thumbs.swiper = swiper;
// categorySlider.params.control = swiper;
// swiper.params.control = categorySlider;
// const onStop = () => {
//   cancelAnimationFrame(myReq);
// };
// var myReq;
// function update(el) {
//   var pos = 0;
//   const btn = document.querySelector('.categorySlider-btn.active');
//   pos = btn.getBoundingClientRect();
//   const btnPrev = document.querySelector('.categorySlider-prev');
//   const btnNext = document.querySelector('.categorySlider-next');
//   myReq = requestAnimationFrame(update);
//   btnPrev.style.left = pos.x + 'px';
//   btnNext.style.left = pos.x + pos.width + 'px';
// }
// categorySlider.on('slideChange', function (e) {
//   const btns = document.querySelectorAll('.categorySlider-btn');
//   const btnPrev = document.querySelector('.categorySlider-prev');
//   const btnNext = document.querySelector('.categorySlider-next');
//   const thumbsSlider = document.querySelector('.categorySlider-controls');
//   categorySlider.activeIndex > 0 ? thumbsSlider.classList.remove('offset') : thumbsSlider.classList.add('offset');
//   swiper.slideTo(categorySlider.activeIndex);
//   btns.forEach((item, index) => {
//     btns.forEach(i => i.classList.remove('active'));
//     btns[categorySlider.activeIndex].classList.add('active');
//   });
//   const btnActive = document.querySelector('.categorySlider-btn.active');
//   update(btnActive);
// });
// var cancelAnimationFrame = window.cancelAnimationFrame || window.mozCancelAnimationFrame;
// categorySlider.on('slideChangeTransitionEnd', function () {
//   onStop();
// });
// categorySlider.on('slideChangeTransitionStart', function () {
//   var previousIndex = this.previousIndex;
//   var currentIndex = this.activeIndex;
//   if (previousIndex > currentIndex) {
//     this.$el.removeClass('swiper-right');
//     setTimeout(() => {
//       this.$el.addClass('swiper-right');
//       this.$el.removeClass('swiper-left');
//     }, 500);
//   } else if (previousIndex < currentIndex) {
//     this.$el.removeClass('swiper-left');
//     setTimeout(() => {
//       this.$el.addClass('swiper-left');
//       this.$el.removeClass('swiper-right');
//     }, 500);
//   }
// });
// function checkBtnPosition() {
//   const btn = document.querySelector('.categorySlider-btn.active');
//   const btnPrev = document.querySelector('.categorySlider-prev');
//   const btnNext = document.querySelector('.categorySlider-next');
//   if (!btn) return;
//   const pos = btn.getBoundingClientRect();
//   btnPrev.style.left = pos.x + 'px';
//   btnNext.style.left = pos.x + pos.width + 'px';
// }
//
// // checkBtnPosition()
//
// window.onload = function () {
//   checkBtnPosition();
// };
// window.onresize = function () {
//   checkBtnPosition();
// };
// function btnClass() {
//   const btns = document.querySelectorAll('.categorySlider-btn');
//   const btnPrev = document.querySelector('.categorySlider-prev');
//   const btnNext = document.querySelector('.categorySlider-next');
//   btns.forEach(item => {
//     item.addEventListener('click', function () {
//       btns.forEach(i => i.classList.remove('active'));
//       item.classList.add('active');
//       setTimeout(() => {
//         const pos = item.getBoundingClientRect();
//         btnPrev.style.left = pos.x + 'px';
//         btnNext.style.left = pos.x + pos.width + 'px';
//       }, 1000);
//     });
//   });
// }
//
// // btnClass()
//
// function slideToggle() {
//   var linkToggle = document.querySelectorAll('.footer-item__head');
//   linkToggle.forEach(item => {
//     item.addEventListener('click', function (event) {
//       event.preventDefault();
//       var container = document.getElementById(this.dataset.container);
//       item.classList.toggle('active');
//       if (!container.classList.contains('active')) {
//         container.classList.add('active');
//         container.style.height = 'auto';
//         var height = container.clientHeight + 'px';
//         container.style.height = '0px';
//         setTimeout(function () {
//           container.style.height = height;
//         }, 0);
//       } else {
//         container.style.height = '0px';
//         container.addEventListener('transitionend', function () {
//           container.classList.remove('active');
//         }, {
//           once: true
//         });
//       }
//     });
//   });
// }
// slideToggle();
// function positionHeader() {
//   const header = document.querySelector('.header');
//   const container = document.querySelector('.header__menu-item:last-child');
//   if (!header) return;
//   function getHeight(el) {
//     var elClone = el.cloneNode(true);
//     elClone.style.display = 'block';
//     elClone.style.position = 'absolute';
//     elClone.style.top = '-9999px';
//     document.body.appendChild(elClone);
//     var height = elClone.offsetHeight;
//     document.body.removeChild(elClone);
//     return height;
//   }
//   const height = header.offsetHeight;
//   const heightElem = getHeight(container);
//   console.log(heightElem);
//   function activate() {
//     if (window.pageYOffset > 150) {
//       header.classList.add('fixed');
//       $('.header__menu-item:last-child').slideUp('fast');
//     } else {
//       header.classList.remove('fixed');
//       $('.header__menu-item:last-child').slideDown('fast');
//     }
//   }
//   window.addEventListener('scroll', activate);
//   activate();
// }
// positionHeader();
//
//
// let stepSwp = document.querySelector('.step-swp');
//
// const swp = new Swiper(stepSwp, {
//   slidesPerView: 1,
//   spaceBetween: 0,
//   // initialSlide: 3,
//   effect: 'fade',
//   allowTouchMove: false,
// });
//
// // Next buttons for validation
// let stepSwpNext = document.querySelectorAll('.step-swp__next');
// if (stepSwpNext.length) {
//   stepSwpNext.forEach((btn, btnID) => {
//     btn.onclick = e => {
//       e.preventDefault();
//
//       let validation = true;
//
//

//
//       // Step 3 validation
//       if (btnID == 2) {
//         let inputs = document.querySelectorAll('.step-3 .step_one_in_top_block .input');
//         let reasonField = document.querySelector('.step-3 textarea'); // Textarea for return reason
//         let radioButtons = document.querySelectorAll('.step-3 input[type="radio"]'); // Radio buttons for percentages
//         let checkboxes = document.querySelectorAll('.step_three_checkbox input[type="checkbox"]'); // Checkboxes
//         let checkboxesLabel = document.querySelectorAll('.step_three_checkbox .checkbox-label'); // Labels for checkboxes
//         let checkboxContent = document.querySelector('.step_one_in.step_three_in.checkbox-content'); // Checkbox content
//         let errorIn = document.querySelector('.step_three_checkbox .error_in'); // Error section
//
//         // Validate checkboxes: ensure that both are checked
//         let checkboxValid = true; // Assume both checkboxes are valid
//         checkboxes.forEach((checkbox, index) => {
//           if (!checkbox.checked) {
//             checkbox.classList.add('error');
//             checkboxesLabel[index].classList.add('error'); // Add error class to the corresponding label
//             checkboxValid = false; // If any checkbox is unchecked, mark as invalid
//           } else {
//             checkbox.classList.remove('error');
//             checkboxesLabel[index].classList.remove('error'); // Remove error class from the corresponding label if checked
//           }
//         });
//
//         // If both checkboxes are not checked, show error and prevent moving to the next step
//         if (!checkboxValid || checkboxes.length < 2 || checkboxes[0].checked === false || checkboxes[1].checked === false) {
//           validation = false; // Mark form as invalid
//           checkboxContent.classList.add('error'); // Add error class to checkbox-content
//           errorIn.classList.add('show'); // Add show class to error_in
//         } else {
//           checkboxContent.classList.remove('error'); // Remove error class from checkbox-content
//           errorIn.classList.remove('show'); // Remove show class from error_in
//         }
//
//         // Input fields validation
//         if (inputs.length) {
//           inputs.forEach(inp => {
//             if (!inp.value) {
//               validation = false;
//               inp.classList.add('error');
//             } else {
//               inp.classList.remove('error');
//             }
//           });
//         }
//
//         // Textarea validation
//         if (!reasonField.value) {
//           validation = false;
//           reasonField.classList.add('error');
//         } else {
//           reasonField.classList.remove('error');
//         }
//
//         // Radio button validation
//         let radioChecked = false;
//         radioButtons.forEach(radio => {
//           if (radio.checked) {
//             radioChecked = true;
//           }
//         });
//         if (!radioChecked) {
//           validation = false;
//           radioButtons.forEach(radio => radio.classList.add('error')); // Add error if none is selected
//         } else {
//           radioButtons.forEach(radio => radio.classList.remove('error'));
//         }
//
//         // If validation is successful, slide to the next section
//         if (validation) {
//           swp.slideNext();
//           window.scrollTo(0, 0);
//         }
//       }
//
//       // Step 4 validation
//       if (btnID == 3 || btnID == 4) {
//         let formBlock = document.querySelector('.step_four_in');
//         let inputs = document.querySelectorAll('.step-4 .step_one_in_top_block input[type="text"]');
//         let bankRadio = document.querySelectorAll('.bank_btn-1 input[type="radio"]');
//
//         // Check if bank radio is selected
//         if (!bankRadio[0].checked && !bankRadio[1].checked && !bankRadio[2].checked) {
//           validation = false;
//         }
//
//         // Validate input fields if formBlock is active
//         if (formBlock.classList.contains('active')) {
//           if (inputs.length) {
//             inputs.forEach(inp => {
//               if (!inp.value) {
//                 validation = false;
//                 inp.classList.add('error');
//               } else {
//                 inp.classList.remove('error');
//               }
//             });
//           }
//         }
//
//         if (validation) {
//           swp.slideNext();
//           window.scrollTo(0, 0);
//         }
//       }
//     };
//   });
// }
// // Steppni saqlab qolish uchun resize hodisasi
//
// // Previous buttons for navigating back
// let stepSwpPrev = document.querySelectorAll('.step-swp__prev');
// if (stepSwpPrev.length) {
//   stepSwpPrev.forEach((btn) => {
//     btn.onclick = e => {
//       e.preventDefault();
//       swp.slidePrev();
//       window.scrollTo(0, 0);
//     };
//   });
// }
// // Swiper initialization
//
// // try {
// function adjustTextareaHeight() {
//   const textarea = document.querySelector('.adress-input');
//
//   textarea.addEventListener('input', function () {
//     this.style.height = 'auto'; // Yana hisoblash uchun oldingi heightni tozalash
//     if (this.scrollHeight > this.offsetHeight) {
//       this.style.height = this.scrollHeight + 'px'; // Faqat agar text ko'p bo'lsa, heightni oshiradi
//     }
//   });
// }
//
// // Ekran kengligini tekshirish
// if (window.innerWidth < 768) {
//   adjustTextareaHeight();
// }
//
// // Ekran o'lchami o'zgarganda ham tekshirish
// window.addEventListener('resize', function () {
//   if (window.innerWidth < 768) {
//     adjustTextareaHeight();
//   }
// });
// // } catch (error) {
//
// // }

let breakingTransition = false;
let validated = true;
const swiper = new Swiper(".swiper", {
  slidesPerView: 1,
  centeredSlides: true,
  pagination: {
    el: ".swiper-pagination",
    type: "fraction",
  },
  navigation: {
    nextEl: ".next_btn",
    prevEl: ".prev_btn",
  },
  allowTouchMove: false,

  effect: "fade",
  fadeEffect: {
    crossFade: true,
  },
});
updateStepCounter();
updateStepButtons();

function updateStepButtons() {
  const stepBtns = document.querySelector(".step_btns");

  const isPenultimateSlide = swiper.activeIndex === swiper.slides.length - 2;
  const isLastSlide = swiper.activeIndex === swiper.slides.length - 3;
  if (isPenultimateSlide) {
    console.log("isPenultimateSlide")
    stepBtns.style.display = "none";
    sendFormData(collectFormData());
  } else {
    stepBtns.style.display = "flex";
  }

  const prevBtn = stepBtns.querySelector(".prev_btn");

  if (swiper.isBeginning) {
    prevBtn.style.visibility = "hidden";
  } else {
    prevBtn.style.visibility = "visible";
  }

  if (swiper.isEnd) {
    stepBtns.style.display = "none";
  }

  const nextButton = document.querySelector(".next_btn .desktop");
  const nextButtonMedia = document.querySelector(".next_btn .media");

  if (isLastSlide) {
    nextButton.textContent = "Отправить";
    nextButtonMedia.textContent = "Отправить";
  } else {
    nextButton.textContent = "Следующий шаг";
    nextButtonMedia.textContent = "Следующий шаг";
  }
}


function sendFormData(data)
{
  fetch('/api/v1/company/refund', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  })
      .then(response => {
        if (!response.ok) {
          throw new Error(`Ошибка HTTP: ${response.status}`);
        }
        return response.json();
      })
      .then(result => {
        console.log('Успех:', result);
      })
      .catch(error => {
        console.log("Неуспех:", error);
        swiper.slideTo(swiper.slides.length)
      });
}

function updateStepCounter(){
  const stepCount = document.querySelector(".step_count span");
  const currentStep = swiper.activeIndex + 1;
  const totalSteps = swiper.slides.length - 2;
  stepCount.innerHTML = `Шаг <b>${currentStep}</b> из <b>${totalSteps}</b>`;
}

swiper.on('slideChange', updateStepCounter);
swiper.on('slideChange', updateStepButtons);

swiper.on('slideChangeTransitionStart', () => {
  const {validated} = validateCurrentSlide();
  if (!validated) {
    console.log("Not validated, Transition breaked")
    breakingTransition = true;
    swiper.slideTo(swiper.previousIndex, 0, false);
  } else {
    console.log("Transition")
    window.scrollTo(0, 0);
    breakingTransition = false;

  }
});


function commonInputs(currentSlide)
{
  const allInputs = currentSlide.querySelectorAll("input, textarea, select");
  return Array.from(allInputs).filter(input => {

    const isInCheckboxContent = input.closest(".checkbox-content");
    const isInActiveSubValidation = input.closest(".sub-validation.active");
    const isInSubValidationOnly = input.closest(".sub-validation") && !isInActiveSubValidation;
    return !isInCheckboxContent && (!isInSubValidationOnly || isInActiveSubValidation);
  });
}

function checkBoxAreaInputs(currentSlide)
{
  let checkBoxAreaContent = currentSlide.querySelector(".checkbox-content");
  if(checkBoxAreaContent) {
    return checkBoxAreaContent.querySelectorAll("input, textarea, select");
  }
  return false;
}

function collectFormData() {

  let allFormData = {};
  let allValidated = true;

  swiper.slides.forEach(slide => {
    const { validated, combinedFormData } = validateSlide(slide);
    allFormData = { ...allFormData, ...combinedFormData };
  });
  return allFormData;

}

function validateSlide(slide) {
  const inputs = commonInputs(slide)
  let {validated, formData} = validateInputs(inputs);
  /**
   * Валидация группы селектов в блоке соглашения
   */
  let checkBoxAreaContent = slide.querySelector(".checkbox-content");
  let areaInputs = checkBoxAreaInputs(slide);
  let areaFormData = {}
  if(areaInputs) {
    let areaValidated = true;
    ({ validated: areaValidated, formData: areaFormData } = validateInputs(areaInputs));
    let errorMessage = checkBoxAreaContent.querySelector(".error_in");
    if(!areaValidated) {
      checkBoxAreaContent.classList.add('error');
      errorMessage.classList.add("show")
    } else {
      checkBoxAreaContent.classList.remove('error');
      errorMessage.classList.remove("show")
    }

    if(validated) {
      validated = areaValidated;
    }
  }

  const combinedFormData = { ...formData, ...areaFormData };

  return {validated, combinedFormData};
}

function validateCurrentSlide() {
  const currentSlide = swiper.slides[swiper.activeIndex - 1];
  return validateSlide(currentSlide);
}


function validateInputs(inputs) {
  const formData = {};
  const radioGroups = {};
  let validated = true;
  for (const input of inputs) {
    if (input.type === "radio") {
      if (!radioGroups[input.name]) {
        radioGroups[input.name] = [];
      }
      radioGroups[input.name].push(input);
    } else if (input.type === "checkbox") {
      if (!input.checked) {
        input.classList.add('error');
        validated = false;
      } else {
        formData[input.name] = input.checked;
        input.classList.remove('error');
      }
    } else {
      if (!input.value) {
        input.classList.add('error');
        validated = false;
      } else {
        formData[input.name] = input.value;
        input.classList.remove('error');
      }
    }
  }

  /**
   * Проверка групп радио
   */
  for (const groupName in radioGroups) {
    const group = radioGroups[groupName];
    const isChecked = group.some(input => input.checked);
    if (!isChecked) {
      group.forEach(input => input.classList.add('error'));
      validated = false;
    } else {
      group.forEach(input => input.classList.remove('error'));
      const selectedRadio = group.find(input => input.checked);
      formData[groupName] = selectedRadio ? selectedRadio.value : null;
    }
  }
  return {validated, formData};
}
