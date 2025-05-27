let programCard = document.querySelector('.program_card'),
    showBtn = document.querySelector('.program .btn_wrap button');

if (programCard) {
    showBtn.onclick = () => {
        programCard.classList.toggle('active');
        showBtn.classList.toggle('active');
    }
}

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

    xmlHttp.open("post", "/api/v1/company/merion-pass/contact");
    xmlHttp.send(formData);
}
