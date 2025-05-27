function customSelect() {
    const items = document.querySelectorAll('.select')
    if (!items.length) return

    items.forEach(select => {
        const btn = select.querySelector('.select-btn')
        const btnTxt = btn.querySelector('.select-btn__txt')
        const inputs = document.querySelectorAll('.select-label input')

        btn.addEventListener('click', (e) => {
            e.preventDefault()
            btn.classList.toggle('active')
        })

        inputs.forEach(input => {
            input.addEventListener('change', (e) => {
                btn.classList.remove('active')
                btnTxt.textContent = input.dataset.value
            })
        })

        document.addEventListener('click', (e) => {
            if (!btn.contains(e.target) && !select.contains(e.target)) {
                btn.classList.remove('active')
            }
        })
    })
}

customSelect()


function reviewsList() {
    const reviewsItems = document.querySelectorAll('.reviewsContent-list__item');
    const moreBtn = document.querySelector('.reviewsContent-more__btn');
    const selectBtn = document.querySelector('.select-btn');
    const selectListItems = document.querySelectorAll('.select-list__item');
    let displayedItems = 5;
    let currentSort = 'default';
  
    function hideItems() {
      reviewsItems.forEach((item, index) => {
        if (index >= displayedItems) {
          item.style.display = 'none';
        } else {
          item.style.display = 'block';
        }
      });
    }
  
    function showMoreItems() {
      displayedItems += 5;
      hideItems();
      if (displayedItems >= reviewsItems.length) {
        moreBtn.style.display = 'none';
      }
    }
  
    function sortByDate() {
      const items = Array.from(reviewsItems);
      items.sort((a, b) => {
        const dateA = new Date(a.dataset.date.split('.').reverse().join('-'));
        const dateB = new Date(b.dataset.date.split('.').reverse().join('-'));
        return dateB - dateA;
      });
      const reviewsList = document.querySelector('.reviewsContent-list');
      items.forEach(item => reviewsList.appendChild(item));
    }
  
    function sortDefault() {
      const reviewsList = document.querySelector('.reviewsContent-list');
      reviewsItems.forEach(item => reviewsList.appendChild(item));
    }
  
    function handleSortChange(event) {
      if (event.target.type === 'radio') {
        currentSort = event.target.dataset.sort;
        if (currentSort === 'date') {
          sortByDate();
          hideItems();
        } else {
          sortDefault();
          hideItems();
        }
      }
    }
  
    moreBtn.addEventListener('click', showMoreItems);
    selectListItems.forEach(item => item.addEventListener('click', handleSortChange));
  
    hideItems();
}
  
reviewsList();
  