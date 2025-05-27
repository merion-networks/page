emailSubscribe = function () {
    event.preventDefault();

    let elements = document.getElementById('email-form');
    let successBlock = document.getElementById('subscription-success');
    let formData = new FormData();

    elements.style.display = "none";

    for (let i = 0; i < elements.length; i++) {
        formData.append(elements[i].name, elements[i].value);
    }

    formData.append("type", "wiki-main");

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            console.log(xmlHttp.responseText);
            if (xmlHttp.responseText === "OK") {
                successBlock.style.display = "block";
            } else {
                elements.style.display = "block";
                // alert(xmlHttp.responseText);
            }
        }
    };

    const invId = makeId(10);
    formData.set("invoice_id", invId)
    const email = formData.get("email")
    window.advcake_data = window.advcake_data || [];
    window.advcake_data.push({
        pageType: 6,
        user: {
            email: email, // email в виде хеша или уникальный идентификатор, если не передается, данное поле можно оставить пустым
            type: '' // old, new - опционально, передавать пустое значение в кавычках (''), если тип пользователя неизвестен
        },
        leadInfo: {
            id: invId, // id заказа
            leadid: '1177', // статический id (курса, продукта и т.п.)
            name: 'Дайджест',
            totalPrice: 0,
            coupon: ''
        }
    });
    xmlHttp.open("post", "/api/v1/digest/subscribe");
    xmlHttp.send(formData);
};

function makeId(length) {
    const characters = "0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
}
