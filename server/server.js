require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();

const PORT = process.env.PORT || 3000;

const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN;

if (!FRONTEND_ORIGIN) {
    throw new Error("FRONTEND_ORIGIN is missing from environment variables.");
}

app.use(helmet());

app.use(cors({
    origin: FRONTEND_ORIGIN,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json({ limit: "10kb" }));

const invitationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: {
        message: "Too many requests. Please try again later."
    }
});

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
    }
});

// Check that the backend is running.
app.get("/", (req, res) => {
    res.send("Romantic invitation backend is running ❤️");
});

// Send the invitation when YES is clicked.
app.post("/api/accept", invitationLimiter, async (req, res) => {

    try {
        const emailOptions = {
            from: `"A Special Invitation" <${process.env.GMAIL_USER}>`,
            to: process.env.RECIPIENT_EMAIL,
            subject: "A little date invitation for you ❤️",

            text: `My love,

                YOUR PERSONAL INVITATION TEXT

                Here is our Google Meet link:
                https://meet.google.com/pkr-wbgf-vee

                I can't wait to spend some time with you.

                With love ❤️`,

            html: `
                <div style="
                    font-family: Georgia, serif;
                    max-width: 600px;
                    margin: auto;
                    padding: 25px;
                    color: #64243c;
                    background-color: #fff5f8;
                    border-radius: 12px;
                ">
                    <h2 style="text-align:center;">
                        A little invitation for you ❤️
                    </h2>

                    <p>My love,</p>

                    <p>
                        WRITE YOUR PERSONAL EMAIL INVITATION HERE.
                    </p>

                    <p>
                        I can't wait to spend some time with you.
                    </p>
                    <p>Here is our Google Meet link:</p>
                        <p>
                        <a href="https://meet.google.com/pkr-wbgf-vee">
                            Join our date ❤️
                        </a>
                        </p>

                    <p>With love ❤️</p>
                </div>
            `
        };

        await transporter.sendMail(emailOptions);

        console.log("Invitation email sent successfully.");

        res.status(200).json({
            success: true,
            message: "Your invitation has been sent!"
        });

    } catch (error) {
        console.error("Email sending failed:", error);

        res.status(500).json({
            success: false,
            message: "The invitation email could not be sent."
        });
    }
});

app.listen(PORT, () => {
    console.log(`Backend running on port ${PORT}`);
});