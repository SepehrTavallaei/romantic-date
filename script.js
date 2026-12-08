"use strict";

const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const responseMessage = document.getElementById("responseMessage");

// IMPORTANT:
// This is your current localhost.run address.
// If the tunnel changes, update this URL and push script.js to GitHub.
const API_URL =
    "https://2128990e9ebb8c.app.lhr.life/api/accept";

// Your Google Meet invitation
const MEET_URL =
    "https://meet.google.com/pkr-wbgf-vee";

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

// Yes button
yesButton.addEventListener("click", async () => {

    yesButton.disabled = true;
    noButton.disabled = true;

    yesButton.textContent = "Sending your invitation... ❤️";
    responseMessage.textContent = "Just a little moment...";

    try {

        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({})
        });

        const responseText = await response.text();

        let result;

        try {
            result = JSON.parse(responseText);
        } catch {
            throw new Error(
                `The server returned an unexpected response (HTTP ${response.status}).`
            );
        }

        if (!response.ok || !result.success) {
            throw new Error(
                result.message ||
                `The server returned HTTP ${response.status}.`
            );
        }

        responseMessage.textContent =
            "Your invitation is on its way! ❤️ See you there!";

        yesButton.textContent = "See you soon! ❤️";

        // Redirect only after the backend confirms success.
        window.setTimeout(() => {
            window.location.href = MEET_URL;
        }, 2000);

    } catch (error) {

        console.error("Invitation error:", error);

        if (error instanceof TypeError) {
            responseMessage.textContent =
                "We couldn't connect to the invitation server. Please try again in a little while. ❤️";
        } else {
            responseMessage.textContent =
                error.message || "Something went wrong. Please try again.";
        }

        yesButton.disabled = false;
        noButton.disabled = false;
        yesButton.textContent = "Yes! ❤️";
    }
});