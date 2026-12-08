"use strict";

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const responseMessage = document.getElementById("responseMessage");

const MEET_URL = "https://meet.google.com/pkr-wbgf-vee";

const laterMessages = [
    "Are you sure? 🥺",
    "Please give me a chance? ❤️",
    "What if I promise to make it special?",
    "One little date? Pretty please? 🌹",
    "I was really looking forward to this...",
    "No pressure, my love. You can take your time. ❤️"
];

let laterIndex = 0;

// Maybe later button
noButton.addEventListener("click", () => {
    responseMessage.textContent =
        laterMessages[laterIndex % laterMessages.length];

    laterIndex++;

    if (laterIndex === 1) {
        noButton.textContent = "Let me think...";
    } else if (laterIndex === 2) {
        noButton.textContent = "Are you really sure?";
    } else if (laterIndex === 3) {
        noButton.textContent = "One more chance?";
    } else {
        noButton.textContent = "Maybe later ❤️";
    }
});

// Yes button: redirect directly to Google Meet
yesButton.addEventListener("click", () => {
    responseMessage.textContent = "See you there! ❤️";
    window.location.href = MEET_URL;
});