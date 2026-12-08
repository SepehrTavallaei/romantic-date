const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const responseMessage = document.getElementById("responseMessage");

// CHANGE THIS to your deployed backend URL.
const API_URL = "https://YOUR-BACKEND-URL.onrender.com/api/accept";

// CHANGE THIS to your actual Google Meet invitation.
const MEET_URL = "https://meet.google.com/utp-vfys-qdi";

const laterMessages = [
    "Are you sure? 🥺",
    "Please give me a chance? ❤️",
    "What if I promise to make it special?",
    "One little date? Pretty please? 🌹",
    "I was really looking forward to this...",
    "No pressure, my love. You can take your time. ❤️"
];

let laterIndex = 0;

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

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Email could not be sent.");
        }

        responseMessage.textContent =
            "Your invitation is on its way! ❤️ See you there!";

        yesButton.textContent = "See you soon! ❤️";

        setTimeout(() => {
            window.location.href = MEET_URL;
        }, 1800);

    } catch (error) {
        console.error("Invitation error:", error);

        responseMessage.textContent =
            "Something went wrong sending the invitation. Please try again.";

        yesButton.disabled = false;
        noButton.disabled = false;
        yesButton.textContent = "Yes! ❤️";
    }
});