Installment = function (price, invoiceID, desc, courseCode, installmentOrder6, installmentOrder12, utmData) {
    event.preventDefault();

    let installment_6 = document.querySelector('#installment-6');
    let installment_12 = document.querySelector('#installment-12');

    let code = 'installment_0_0_12_15,59';
    let order = installmentOrder12;

    if (installment_6.checked) {
        code = 'installment_0_0_6_7';
        order = installmentOrder6;
    }

    tinkoff.create(
        {
            sum: price,
            items: [{name: desc, price: price, quantity: 1}],
            demoFlow: 'sms',
            promoCode: code,
            shopId: 'dd4edd78-1bf9-495a-99f7-f0c17817477f',
            showcaseId: '16f9d442-04fa-40b2-86c3-7c165bc83135',
            orderNumber: order,
        },
        {view: 'newTab'}
    );

    subInstallment(order, desc, courseCode, utmData, invoiceID);
    makeInstallmentPostback(order);

    payButton.classList.remove("button--loading");
};

defaultPay = function (invoiceID, price, desc, email, name, phone) {
    let widget = new cp.CloudPayments();
    payButton.classList.remove("button--loading");

    widget.pay('charge',
        {
            publicId: 'pk_4a0cb6e4f1c329538c203373383bf',
            description: desc,
            amount: price,
            invoiceId: invoiceID,
            currency: 'RUB',
            skin: "classic",
            email: email,
            accountId: email,
            requireEmail: true,
            data: {
                name: name,
                phone: phone
            },
            configuration: {
                common: {
                    successRedirectUrl: "https://wiki.merionet.ru/merion-academy/company/payment/success/",
                    failRedirectUrl:"https://wiki.merionet.ru/merion-academy/company/payment/failure/"
                }
            },
        },
        {
            onSuccess: function (options) { // success
                paymentSuccessBlock.style.display = "block";
            },
            onFail: function (reason, options) { // fail
                if (reason != "User has cancelled") {
                    paymentFailedBlock.style.display = "block";
                }

            },
            onComplete: function (paymentResult, options) {
                if (paymentResult.success === true) {
                    makePostback();
                    if (IsSafari()) {
                        window.location.href = link;
                    } else {
                        window.open('https://wiki.merionet.ru/merion-academy/company/payment/success/', '_blank').focus();
                    }
                }
            }
        }
    )
};

partnerPay = function (invoiceID, price, desc, email, name, phone) {
    let orderDescription = encodeURIComponent(desc);
    let xmlHttp = new XMLHttpRequest();

    xmlHttp.open("GET",
        "https://api.paytoday.pro/v1/create_payment?api_key=de55ceae13b43042a473213041874fd9&order_id=" +
        invoiceID + "&order_sum_rub=" +
        price + "&client[name]=" +
        name + "&client[phone]=" +
        phone + "&client[email]=" +
        email + "&order_description=" +
        orderDescription + "&language=ru" +
        "&success_url=https://wiki.merionet.ru/merion-academy/company/payment/success" +
        "&fail_url=https://wiki.merionet.ru/merion-academy/company/payment/failure");
    xmlHttp.send();

    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            let res = JSON.parse(xmlHttp.responseText);
            let link = res["payment_link"];

            if (link == "") {
                payButton.classList.remove("button--loading");
                paymentFailedBlock.style.display = "block";
            }

            let linkText = 'Если ссылка не открылась автоматически, <a href="' + link + '">нажмите сюда</a>.';

            payButton.classList.remove("button--loading");

            if (IsSafari()) {
                window.location.href = link;
            } else {
                window.open(link, '_blank').focus();
            }

            paymentInfoBlock.style.display = "block";
            paymentInfoBlock.innerHTML = linkText;


            subPartner(res["invoice_id"], invoiceID, price, desc, email, name, link);
        } else {
            payButton.classList.remove("button--loading");
            // paymentFailedBlock.style.display = "block";
        }
    };
};

dolyamePay = function (invoiceID, price, name, userEmail, userName, userPhone) {
    let formData = new FormData();

    formData.append("invoice_id", invoiceID);
    formData.append("price", parseFloat(price).toFixed(2));
    formData.append("name", name);
    formData.append("user_email", userEmail);
    formData.append("user_name", userName);
    formData.append("user_phone", userPhone);
    formData.append("course_id", courseID);
    formData.append("course_code", courseCode);

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            if (xmlHttp.responseText === "error") {
                paymentFailedBlock.style.display = "block";
                return
            }

            if (xmlHttp.responseText === "bad_request") {
                paymentFailedBlock.style.display = "block";
                paymentErrorInfoBlock.style.display = "block";
                paymentErrorInfoBlock.innerHTML = "Сервис «Долями» принимает только телефонные номера из РФ. " +
                    "Укажите российский номер или выберите другой способ оплаты."
                return
            }

            let res = JSON.parse(xmlHttp.responseText);
            let link = res["link"];

            if (IsSafari()) {
                window.location.href = link;
            } else {
                window.open(link, '_blank').focus();
            }
        }

        payButton.classList.remove("button--loading");
    };


    xmlHttp.open("post", "../../vendor/php/dolyame.php");
    xmlHttp.send(formData);
};

Sub = function (invoiceID, courseCode, discountCode) {
    let elements = document.getElementsByClassName("_payment-form__input");
    let formData = new FormData();

    for (let i = 0; i < elements.length; i++) {
        formData.append(elements[i].name, elements[i].value);
    }

    formData.append("invoice_id", invoiceID);
    formData.append("course_code", courseCode);
    formData.append("discount_code", discountCode);

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            console.log(xmlHttp.responseText);
        }
    };

    formData.append("type", "payment");

    xmlHttp.open("post", "../../vendor/php/sub.php");
    xmlHttp.send(formData);
};

subPartner = function (partnerInvoiceID, invoiceID, price, desc, email, name, paymentLink) {
    let data = new FormData();
    data.append('invoice_id', partnerInvoiceID);
    data.append('amount', price);
    data.append('payment_link', paymentLink);
    data.append('title', desc);
    data.append('email', email);
    data.append('invoice_number', invoiceID);
    data.append('fio', name);

    let xmlHttp2 = new XMLHttpRequest();

    data.append("type", "payment-partner");

    xmlHttp2.open("post", "../../vendor/php/sub.php");
    xmlHttp2.send(data);
    xmlHttp2.onreadystatechange = function () {
        if (xmlHttp2.readyState === 4 && xmlHttp2.status === 200) {
            console.log(xmlHttp2.responseText);
        }
    };
};

subInstallment = function (order, name, courseCode, utmData, invoiceID) {
    let formData = new FormData();

    formData.append("order_id", order);
    formData.append("name", name);
    formData.append("course_code", courseCode);
    formData.append("invoice_id", invoiceID.toString());
    formData.append("discount_code", utmData.discount_code);
    formData.append("utm_source", utmData.utm_source);
    formData.append("utm_content", utmData.utm_content);
    formData.append("utm_medium", utmData.utm_medium);
    formData.append("utm_term", utmData.utm_term);
    formData.append("utm_campaign", utmData.utm_campaign);

    formData.append("type", "installment");

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            console.log(xmlHttp.responseText);
        }
    };

    xmlHttp.open("post", "../../vendor/php/sub.php");
    xmlHttp.send(formData);
};

Postback = function (invoiceID, price, courseID, courseName, category) {
    event.preventDefault();
    const url = new URLSearchParams(window.location.search);

    let utmSource = url.get("utm_source");
    let utmMedium = url.get("utm_medium");
    let utmCampaign = url.get("utm_campaign");

    let clickID = url.get("click_id");

    if (utmSource !== "cityads" || utmMedium !== "cpa" || clickID === null) {
        return
    }

    let formData = new FormData();

    formData.append("invoice_id", invoiceID);
    formData.append("price", parseFloat(price).toFixed(2));
    formData.append("course_id", courseID);
    formData.append("course_name", courseName);
    formData.append("click_id", clickID);
    formData.append("category", category);

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            console.log(xmlHttp.responseText);
            console.log("1");
        }

        console.log(xmlHttp.responseText);
        console.log("0");
    };


    xmlHttp.open("post", "../../vendor/php/postback.php");
    xmlHttp.send(formData);
};

subInstallmentPostback = function (orderID, invoiceID, price, courseID, courseName, category) {
    event.preventDefault();
    const url = new URLSearchParams(window.location.search);

    let utmSource = url.get("utm_source");
    let utmMedium = url.get("utm_medium");
    let utmCampaign = url.get("utm_campaign");

    let clickID = url.get("click_id");

    if (utmSource !== "cityads" || utmMedium !== "cpa" || clickID === null) {
        return
    }

    let formData = new FormData();
    formData.append("order_id", orderID);
    formData.append("invoice_id", invoiceID);
    formData.append("price", parseFloat(price).toFixed(2));
    formData.append("course_id", courseID);
    formData.append("course_name", courseName);
    formData.append("click_id", clickID);
    formData.append("category", category);

    formData.append("type", "installment_postback");

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            console.log(xmlHttp.responseText);
        }
    };

    xmlHttp.open("post", "../../vendor/php/sub.php");
    xmlHttp.send(formData);
};

SubGACookie = function (invoiceID) {
    const [clientID, sessionID] = extractCookieValues();

    let formData = new FormData();

    formData.append("invoice_id", invoiceID);
    formData.append("session_id", sessionID);
    formData.append("client_id", clientID);

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            console.log(xmlHttp.responseText);
        }
    };

    formData.append("type", "ga");

    xmlHttp.open("post", "../../vendor/php/sub.php");
    xmlHttp.send(formData);
};

function extractCookieValues() {
    const cookies = document.cookie.split('; ');
    let value1 = '';
    let value2 = '';

    for (const cookie of cookies) {
        if (cookie.startsWith('_ga=')) {
            const parts = cookie.split('.');
            if (parts.length >= 4) {
                value1 = parts.slice(2).join('.');
            }
        } else if (cookie.startsWith('_ga_8P870BX33C=')) {
            const parts = cookie.split('.');
            if (parts.length >= 4) {
                value2 = parts.slice(2, 3).join('.');
            }
        }
    }

    return [value1, value2];
}

SubFree = function (invoiceID, courseID) {
    let elements = document.getElementsByClassName("_payment-form__input");
    let formData = new FormData();

    for (let i = 0; i < elements.length; i++) {
        formData.append(elements[i].name, elements[i].value);
    }

    formData.append("invoice_id", invoiceID);
    formData.append("course_id", courseID);

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {
            payButton.classList.remove("button--loading");
            if (xmlHttp.responseText === "error") {
                paymentFailedBlock.style.display = "block";
                return
            } else {
                paymentSuccessBlock.style.display = "block";
            }
        }
    };

    formData.append("type", "free-course");

    xmlHttp.open("post", "../../vendor/php/sub.php");
    xmlHttp.send(formData);
};

function IsSafari() {
    const userAgent = navigator.userAgent.toLowerCase();
    return userAgent.includes('safari') && !userAgent.includes('chrome');
}

function AdvCakePush(email, invoiceID, courseID, courseTitle, price, discountCode){
    window.advcake_data = window.advcake_data || [];
    window.advcake_data.push({
        pageType: 6,
        user: {
            email: email, // email в виде хеша или уникальный идентификатор, если не передается, данное поле можно оставить пустым
            type: 'old' // old, new - опционально, передавать пустое значение в кавычках (''), если тип пользователя неизвестен
        },
        leadInfo: {
            id: invoiceID, // id заказа
            leadid: courseID, // статический id (курса, продукта и т.п.)
            name: courseTitle,
            totalPrice: price,
            coupon: discountCode
        }
    });

    console.log('advcake pushed')
    console.log(email, invoiceID, courseID, courseTitle, price, discountCode)
}
