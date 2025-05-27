function send() {
    event.preventDefault();
    const sendBtn = document.querySelector("#send-btn")
    const form = document.querySelector('.webinar-form');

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
                document.querySelector('.webinar-form__error').innerHTML = "";
            } else {
                document.querySelector('.webinar-form__error').innerHTML = xmlHttp.responseText;
                sendBtn.classList.remove("button--loading");
            }
        }
    };

    xmlHttp.open("post", "/api/v1/company/webinar");
    xmlHttp.send(formData);
}


function eventStart() {
    const timerOutput = document.querySelector('.webinar-form__timer-output');
    if (!timerOutput) return
    const startDate = timerOutput.getAttribute('data-start');
    const eventDate = new Date(startDate.split('.').reverse().join('-')); // Конвертируем дату в формат YYYY-MM-DD
    const now = new Date();
    let timeDifference = eventDate - now;

    // Добавляем 18 часов к timeDifference
    const hoursToAdd = 17;
    const millisecondsInAnHour = 1000 * 60 * 60;
    timeDifference += hoursToAdd * millisecondsInAnHour;

    if (timeDifference <= 0) {
        timerOutput.textContent = 'Событие уже началось';
        return;
    }

    const days = Math.floor(timeDifference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((timeDifference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((timeDifference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((timeDifference % (1000 * 60)) / 1000);

    function declension(num, words) {
        num = Math.abs(num) % 100;
        const n1 = num % 10;
        if (num > 10 && num < 20) return words[2];
        if (n1 > 1 && n1 < 5) return words[1];
        if (n1 === 1) return words[0];
        return words[2];
    }

    const daysText = `${days} ${declension(days, ['день', 'дня', 'дней'])}`;
    const timeText = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    timerOutput.textContent = `${daysText} ${timeText}`;
}

setInterval(eventStart, 1000);
eventStart();
