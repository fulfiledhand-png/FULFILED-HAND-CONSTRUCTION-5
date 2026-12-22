const image = document.querySelector(".popup-image");

function showImage() {
    image.classList.add("show");

    // Show image for 10 seconds
    setTimeout(() => {
        image.classList.remove("show");

        // Wait 3 seconds before showing again
        setTimeout(showImage, 3000);

    }, 10000);
}

const whatsappNumber = "+2349020788286";

// Open WhatsApp with a message
function orderOnWhatsApp(productName = "") {

    let message = productName
        ? `Hello Apex Structure Company, I want to know more about ${productName}.`
        : "Hello Apex Structure Company, I want to make an enquiry or place an order.";

    const whatsappLink =
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

    window.open(whatsappLink, "_blank");
}


// Start the animation
showImage();

// Make all WhatsApp buttons work
document.addEventListener("DOMContentLoaded", function () {

    document.querySelectorAll(".whatsapp-btn").forEach(button => {

        button.addEventListener("click", function () {

            const message = button.dataset.message ||
                "Hello Apex Structure Company, I want to make an enquiry.";

            window.open(
                `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`,
                "_blank"
            );

        });

    });

});
