
console.log("Romantic invitation website loaded!");

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const responseMessage = document.getElementById("responseMessage");

// YES button: redirect to Google Meet

yesButton.addEventListener("click", function () {

    console.log("YES button clicked!");

    yesButton.disabled = true;
    yesButton.textContent = "Taking you to our date... ❤️";

    responseMessage.textContent = "See you there! ❤️";

    // Redirect through our Node.js server
    window.location.href = "https://meet.google.com/YOUR-MEETING-CODE";

});

// MAYBE LATER button

noButton.addEventListener("click", function () {

    responseMessage.textContent =
        "That's okay! I'll be waiting for you. ❤️";

});
