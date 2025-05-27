(function() {
    const popups = document.querySelectorAll('.popup');

    popups.forEach(popup => {
        const delay = parseInt(popup.getAttribute('data-popup-delay')) || 1;
        const cookieKey = popup.getAttribute('data-popup-cookie-key');
        const subscribeForm = popup.querySelector('.popup-form');
        const successHidden = popup.querySelector('.success-hidden');
        const closeButton = popup.querySelector('.popup-close');
        const actionHidden = popup.querySelectorAll('.action-hidden');
        const successBlock = popup.querySelector('.form_success');
        const errorElement = popup.querySelector('.input-error');
        const inputFields = popup.querySelectorAll('.popup-input');
        const submitButton = popup.querySelector('.popup-button');
        const yandexCaptcha = popup.querySelector('#captcha-container');
        if (!cookieKey || isPopupSuppressed(cookieKey)) {
            return;
        }

        let captchaPassed = false
        setTimeout(() => {
            popup.style.display = 'flex';
            setTimeout(() => {
                popup.classList.add('show');
            }, 50);

        }, delay * 1000);

        closeButton.addEventListener('click', () => {
            closePopup(popup, cookieKey);
        });

        subscribeForm.addEventListener('captcha-passed', (e) => {
            console.log("EVENT! captcha passed", e.detail)

            const formData = new FormData(subscribeForm);
            formData.forEach((value, key) => {
                //console.log(`${key}: ${value}`);
            });
            const formJSON = {};
            let isValid = true;

            //formData.append("smart-token", e.detail)
            formData.forEach((value, key) => {
                if (formJSON.hasOwnProperty(key)) {
                    if (!Array.isArray(formJSON[key])) {
                        formJSON[key] = [formJSON[key]];
                    }
                    formJSON[key].push(value);
                } else {
                    formJSON[key] = value;
                }

            });



            console.log(formJSON);

            if (isValid) {
                submitButton.textContent = 'Отправляю...';
                submitButton.disabled = true;
                sendForm(subscribeForm.action, formJSON)
                    .then(response => {
                        if (response.ok) {
                            console.log("Adv.cake");
                            response.json().then(data => {
                                window.advcake_data = window.advcake_data || [];
                                window.advcake_data.push({
                                    pageType: 6,
                                    user: {
                                        email: data.result.user.hash, // email в виде хеша или уникальный идентификатор, если не передается, данное поле можно оставить пустым
                                        type: data.result.user.type // old, new - опционально, передавать пустое значение в кавычках (''), если тип пользователя неизвестен
                                    },
                                    leadInfo: {
                                        id: data.result.order.id, // id заказа
                                        leadid: data.result.order.product_id, // статический id (курса, продукта и т.п.)
                                        name: data.result.order.product_name,
                                        totalPrice: data.result.order.total_price,
                                        coupon: data.result.order.coupon
                                    }
                                });

                                console.log(window.advcake_data)
                            })

                            console.log(window.advcake_data)
                            successBlock.classList.add('visible');
                            successHidden.classList.add('hidden');
                            setTimeout(function() {
                                closePopup(popup, cookieKey);
                            }, 3000);
                        } else {
                            response.json().then(data => {

                                const errors = data.errors;
                                const action = data.action_required;
                                if(errors) {
                                    let errorMessages = [];

                                    for (let field in errors) {
                                        if (errors.hasOwnProperty(field)) {
                                            for (let messageKey in errors[field]) {
                                                if (errors[field].hasOwnProperty(messageKey)) {
                                                    errorMessages.push(errors[field][messageKey]);
                                                }
                                            }
                                        }
                                    }
                                    const errorText = errorMessages.join('\n');
                                    showError(errorElement, errorText);
                                }

                                if(action) {
                                    if(action === "captcha") {
                                        window.smartCaptcha.execute();
                                    }
                                }

                                submitButton.textContent = 'Получить';
                                submitButton.disabled = false;
                            }).catch(() => {
                                submitButton.textContent = 'Получить';
                                submitButton.disabled = false;
                                showError(errorElement, 'Ошибка обработки данных от API.');
                            });
                        }
                    })
                    .catch(() => {
                        showError(errorElement, 'Ошибка сети. Попробуйте позже.');
                    });
            }
        });


        subscribeForm.addEventListener('submit', (e) => {

            e.preventDefault();

            // if (!window.smartCaptcha) {
            //     return;
            // }
            //
            // window.smartCaptcha.execute();

            subscribeForm.dispatchEvent(new Event("captcha-passed"))

        });
    });


    function showError(element, message) {
        element.textContent = message;
        element.classList.add('error');
    }

    function closePopup(popup, cookieKey) {
        popup.classList.remove('show');
        popup.style.display = 'none';
        suppressPopup(cookieKey);
    }

    function isPopupSuppressed(key) {
        const cookieValue = getCookie(key);
        return cookieValue && cookieValue === 'true';
    }

    function suppressPopup(key) {
        setCookie(key, 'true', 90);
    }

    function setCookie(name, value, days) {
        const date = new Date();
        date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
        document.cookie = `${name}=${value}; expires=${date.toUTCString()}; path=/`;
    }

    function getCookie(name) {
        const nameEQ = `${name}=`;
        const ca = document.cookie.split(';');
        for(let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    function sendForm(url, data) {
        return fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
    }
})();
