"use strict";

function dataTabs() {
  const links = document.querySelectorAll('._data-list__item');
  const contents = document.querySelectorAll('._data-info__item');
  const target = document.querySelector('._data-info');
  if (!links.length) return;
  links.forEach(link => {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      links.forEach(i => i.classList.remove('selected'));
      link.classList.add('selected');
      contents.forEach(i => i.classList.remove('active'));
      const tabs = link.dataset.tabs;
      document.querySelector(`._data-info__item[data-tabs="${tabs}"]`).classList.add('active');
      target.scrollIntoView({
        behavior: 'smooth'
      });
    });
  });
}
dataTabs();