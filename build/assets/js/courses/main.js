"use strict";

// РџРѕР»СѓС‡Р°РµРј РІСЃРµ РЅРµРѕР±С…РѕРґРёРјС‹Рµ СЌР»РµРјРµРЅС‚С‹ СЃРѕ СЃС‚СЂР°РЅРёС†С‹
const cards = document.querySelectorAll('.gCourses-list__item');
const categoryLinks = document.querySelectorAll('.gCourses-category__link');
const durationFilters = document.querySelectorAll('.gCourses-filter__label input[name="duration"]');
const costFilters = document.querySelectorAll('.gCourses-filter__label input[name="cost"]');
const difficultyFilters = document.querySelectorAll('.gCourses-filter__label input[name="difficulty"]');
const resetFilters = document.querySelectorAll('.reset-filter');
const searchInput = document.querySelector('#search');
const openFilter = document.querySelector('.gCourses-btn');
const closeFilter = document.querySelectorAll('.close-filter');
const filterWrapper = document.querySelector('.gCourses-filter-wrapper');

// РЎРѕР·РґР°РµРј С„СѓРЅРєС†РёСЋ РґР»СЏ С„РёР»СЊС‚СЂР°С†РёРё РєР°СЂС‚РѕС‡РµРє
function filterCards() {
    // РџРѕР»СѓС‡Р°РµРј РІС‹Р±СЂР°РЅРЅС‹Рµ Р·РЅР°С‡РµРЅРёСЏ С„РёР»СЊС‚СЂРѕРІ Рё СЃС‚СЂРѕРєРё РїРѕРёСЃРєР°
    const selectedCategory = document.querySelector('.gCourses-category__link.active').dataset.category;
    const selectedDuration = Array.from(document.querySelectorAll('.gCourses-filter__label input[name="duration"]:checked')).map(checkbox => checkbox.value);
    const selectedCost = Array.from(document.querySelectorAll('.gCourses-filter__label input[name="cost"]:checked')).map(checkbox => checkbox.value);
    const selectedDifficulty = Array.from(document.querySelectorAll('.gCourses-filter__label input[name="difficulty"]:checked')).map(checkbox => checkbox.value);
    const searchText = searchInput.value.toLowerCase();

    // РџСЂРѕС…РѕРґРёРјСЃСЏ РїРѕ РІСЃРµРј РєР°СЂС‚РѕС‡РєР°Рј Рё СЃРєСЂС‹РІР°РµРј С‚Рµ, РєРѕС‚РѕСЂС‹Рµ РЅРµ СЃРѕРѕС‚РІРµС‚СЃС‚РІСѓСЋС‚ РІС‹Р±СЂР°РЅРЅС‹Рј Р·РЅР°С‡РµРЅРёСЏРј С„РёР»СЊС‚СЂРѕРІ Рё СЃС‚СЂРѕРєРё РїРѕРёСЃРєР°
    let visibleCardsCount = 0;
    cards.forEach(card => {
        //const category = card.dataset.category;
        const duration = card.dataset.duration;
        const cost = card.dataset.cost;
        const difficulty = card.dataset.difficulty;
        const title = card.querySelector('.gCoursesCard-title a').textContent.toLowerCase();
       // const categoryMatch = selectedCategory === 'all' || category === selectedCategory;
        const durationMatch = selectedDuration.length === 0 || selectedDuration.includes(duration);
        const costMatch = selectedCost.length === 0 || selectedCost.includes(cost);
        const difficultyMatch = selectedDifficulty.length === 0 || selectedDifficulty.includes(difficulty);
        const searchMatch = searchText === '' || title.includes(searchText);
        if (durationMatch && costMatch && difficultyMatch && searchMatch) {
            card.style.display = 'block';
            visibleCardsCount++;
        } else {
            card.style.display = 'none';
        }
    });

    // РџСЂРѕРІРµСЂСЏРµРј РєРѕР»РёС‡РµСЃС‚РІРѕ РІРёРґРёРјС‹С… РєР°СЂС‚РѕС‡РµРє Рё РґРѕР±Р°РІР»СЏРµРј/СѓРґР°Р»СЏРµРј РєР»Р°СЃСЃ 'active' Сѓ Р±Р»РѕРєР° 'gCourses-notFound'
    const notFoundBlock = document.querySelector('.gCourses-notFound');
    if (visibleCardsCount === 0) {
        notFoundBlock.classList.add('active');
    } else {
        notFoundBlock.classList.remove('active');
    }
}

filterCards();

// РЎР»СѓС€Р°РµРј РёР·РјРµРЅРµРЅРёСЏ РІ С„РёР»СЊС‚СЂР°С… Рё СЃС‚СЂРѕРєРµ РїРѕРёСЃРєР° Рё РІС‹Р·С‹РІР°РµРј С„СѓРЅРєС†РёСЋ С„РёР»СЊС‚СЂР°С†РёРё
// categoryLinks.forEach(link => {
//     link.addEventListener('click', event => {
//         event.preventDefault();
//         categoryLinks.forEach(link => link.classList.remove('active'));
//         event.target.classList.add('active');
//         filterCards();
//     });
// });

durationFilters.forEach(filter => {
    filter.addEventListener('change', filterCards);
});

costFilters.forEach(filter => {
    filter.addEventListener('change', filterCards);
});

difficultyFilters.forEach(filter => {
    filter.addEventListener('change', filterCards);
});

searchInput.addEventListener('input', filterCards);

// РЎР±СЂР°СЃС‹РІР°РµРј РІСЃРµ С„РёР»СЊС‚СЂС‹ РїСЂРё РЅР°Р¶Р°С‚РёРё РЅР° СЃСЃС‹Р»РєСѓ gCourses-filter__reset
resetFilters.forEach(btn => {
    btn.addEventListener('click', event => {
        event.preventDefault();
        // categoryLinks.forEach(link => link.classList.remove('active'));
        // categoryLinks[0].classList.add('active');
        durationFilters.forEach(filter => filter.checked = false);
        costFilters.forEach(filter => filter.checked = false);
        difficultyFilters.forEach(filter => filter.checked = false);
        searchInput.value = '';
        filterCards();
        countCheckedCheckboxes();
    });
});
const checkboxes = document.querySelectorAll('.gCourses-filter__label input');
const qtyBtn = document.querySelector('.gCourses-btn__qty');

function countCheckedCheckboxes() {
    const checkedCheckboxes = Array.from(checkboxes).filter(checkbox => checkbox.checked);
    if (checkedCheckboxes.length) {
        qtyBtn.textContent = `(${checkedCheckboxes.length.toString()})`;
    } else {
        qtyBtn.textContent = '';
    }
}

Array.from(checkboxes).forEach(checkbox => {
    checkbox.addEventListener('change', countCheckedCheckboxes);
});
openFilter.addEventListener('click', function (e) {
    e.preventDefault();
    filterWrapper.classList.add('visible');
});
closeFilter.forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();
        filterWrapper.classList.remove('visible');
    });
});