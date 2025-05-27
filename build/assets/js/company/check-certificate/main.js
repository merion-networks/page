sub = function () {
    event.preventDefault();

    const form = document.querySelector('.verificationCertificate-form');
    const content = document.querySelector('.verificationCertificate-content');
    const input = form.querySelector('.verificationCertificate-form-input');
    const capchaToken = document.querySelector('#g-recaptcha-response');


    let formData = new FormData();

    formData.append("code", input.value);
    formData.append("capchaToken", capchaToken.value);

    let xmlHttp = new XMLHttpRequest();
    xmlHttp.onreadystatechange = function () {
        if (xmlHttp.readyState === 4 && xmlHttp.status === 200) {

            if (xmlHttp.responseText === "404") {
                content.classList.add('nullInfo');
                content.classList.remove('hasInfo');
            } else if (xmlHttp.responseText === "You are Robot") {
                document.querySelector('.captcha-warning').style.display = 'block';
            } else {
                let res = JSON.parse(xmlHttp.responseText);

                document.querySelector('#cert-id').innerHTML = res['cert_number'];
                document.querySelector('#cert-name').innerHTML = res['name'];
                document.querySelector('#cert-course').innerHTML = res['course'];
                document.querySelector('#cert-date').innerHTML = res['date'];


                content.classList.remove('nullInfo');
                content.classList.add('hasInfo');
            }
        }
    };

    xmlHttp.open("post", "/api/v1/company/check-certificate");
    xmlHttp.send(formData);

}
