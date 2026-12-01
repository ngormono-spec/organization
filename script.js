
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("formMessage").textContent =
            "Thank you! Your message has been received in this demo.";

        contactForm.reset();

    });

}
