const authorsSlider = new Swiper(".ourAuthors-slider", {
    slidesPerView: "auto",
    spaceBetween: 20,
    freeMode: true,
    mousewheel: {
        releaseOnEdges: true,
        sensitivity:    1,
    },
});

function send() {
    event.preventDefault();
    const sendBtn = document.querySelector("#send-btn")
    const form = document.querySelector('.becomeAuthor-form');
    const actions = form.querySelector('.becomeAuthor-form__actions')
    const success = form.querySelector('.becomeAuthor-form__success')

    sendBtn.classList.add("button--loading");

    let elements = document.getElementsByClassName("form-input");
    let formData = new FormData();

    for (let i = 0; i < elements.length; i++) {
        formData.append(elements[i].name, elements[i].value);
    }

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            console.log(xmlHttp.responseText);

            if (xmlHttp.responseText == "OK") {
                actions.style.display = 'none'
                success.style.display = 'block'
                form.reset();
                document.querySelector('.contacts-form__error').innerHTML = "";
            } else {
                document.querySelector('.contacts-form__error').innerHTML = xmlHttp.responseText;
                sendBtn.classList.remove("button--loading");
            }
        }
    };

    xmlHttp.open("post", "/api/v1/company/become-author/contact");
    xmlHttp.send(formData);
}
