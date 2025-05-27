function fullCorporateCategory() {
    const btn = document.querySelector('.corporateCategory-more__btn')
    const btnWrapper = document.querySelector('.corporateCategory-more')
    const list = document.querySelector('.corporateCategory-list')
    if (!btn) return

    btn.addEventListener('click', (e) => {
        e.preventDefault()
        btnWrapper.style.display = 'none'
        list.classList.add('full')
    })
}

fullCorporateCategory()

function send() {
    event.preventDefault();
    const sendBtn = document.querySelector("#send-btn")
    const form = document.querySelector('.contacts-form');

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
                form.classList.add('send')
                form.reset();
                document.querySelector('.contacts-form__error').innerHTML = "";
            } else {
                document.querySelector('.contacts-form__error').innerHTML = xmlHttp.responseText;
                sendBtn.classList.remove("button--loading");
            }
        }
    };

    xmlHttp.open("post", "/api/v1/company/corporate-training/contact");
    xmlHttp.send(formData);
}
