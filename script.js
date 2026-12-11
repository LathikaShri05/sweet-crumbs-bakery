
document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get customer details
        const name = document.getElementById("name").value.trim();

        const email = document.getElementById("email").value.trim();

        const mobile = document.getElementById("phone").value.trim();

        const address = document.getElementById("address").value.trim();

        const subject = document.getElementById("subject").value;

        const message = document.getElementById("message").value.trim();


        // Sweet Crumbs Bakery WhatsApp number
        const whatsappNumber = "918148649397";


        // Create WhatsApp message
        const whatsappMessage =
            "Hello Sweet Crumbs Bakery!\n\n" +
            "New Customer Enquiry\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Mobile: " + mobile + "\n" +
            "Address: " + address + "\n" +
            "Subject: " + subject + "\n" +
            "Message: " + message;


        // Create WhatsApp Web URL
        const whatsappURL =
            "https://web.whatsapp.com/send?phone=" +
            whatsappNumber +
            "&text=" +
            encodeURIComponent(whatsappMessage);


        // Show confirmation
        document.getElementById("formMessage").textContent =
            "Opening WhatsApp Web...";


        // Open WhatsApp
        window.location.href = whatsappURL;

    });

});
