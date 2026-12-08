document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contact-form");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const nameInput = document.getElementById("visitor-name");
            const name = nameInput.value.trim();

            alert(`Thank you, ${name}! Your message has been received.`);

            contactForm.reset();
        });
    }

});
