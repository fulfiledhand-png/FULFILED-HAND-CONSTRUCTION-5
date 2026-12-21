

// YOUR WHATSAPP BUSINESS NUMBER
// Replace this with your number.
// Include country code 234, without the + sign.

const whatsappNumber = "+234 9020788286";

// Function to open WhatsApp
function orderOnWhatsApp(productName = "") {

    let message;

    if (productName) {
        message = `Hello! I am interested in construction  services ${productName}. Please provide more information.`;
    } else {
        message = "Hello! I visited your website and I would like you to help me build something . Please tell me more.";
    }

    // Encode the message
    const encodedMessage = encodeURIComponent(message);

    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber= +234 9020788286}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappURL, "_blank");
}
