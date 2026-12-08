"use strict";

require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
const helmet = require("helmet");
const rateLimit = require("express-rate-limit");

const app = express();

const PORT = process.env.PORT || 3000;

// ---------- Environment configuration ----------

const requiredVariables = [
    "GMAIL_USER",
    "GMAIL_APP_PASSWORD",
    "RECIPIENT_EMAIL",
    "FRONTEND_ORIGIN"
];

for (const variable of requiredVariables) {
    if (!process.env[variable]) {
        throw new Error(
            `Missing environment variable: ${variable}`
        );
    }
}

const FRONTEND_ORIGIN =
    process.env.FRONTEND_ORIGIN.replace(/\/$/, "");

const MEET_URL =
    "https://meet.google.com/pkr-wbgf-vee";

// ---------- Security middleware ----------

app.use(helmet());

app.use(cors({
    origin: FRONTEND_ORIGIN,
    methods: ["GET", "POST"],
    allowedHeaders: ["Content-Type"]
}));

app.use(express.json({
    limit: "10kb"
}));

// ---------- Rate limiting ----------

const invitationLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
        success: false,
        message: "Too many requests. Please try again later."
    }
});

// ---------- Email transporter ----------

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD
    }
});

// ---------- Health check ----------

app.get("/", (req, res) => {
    res.status(200).send(
        "Romantic invitation backend is running ❤️"
    );
});

// ---------- Send invitation ----------

app.post(
    "/api/accept",
    invitationLimiter,
    async (req, res) => {

        try {

            const emailOptions = {

                from: `"A Special Invitation" <${process.env.GMAIL_USER}>`,

                to: process.env.RECIPIENT_EMAIL,

                subject: "A little date invitation for you ❤️",

                text: [
                    "My love,",
                    "",
                    "YOUR PERSONAL INVITATION TEXT HERE.",
                    "",
                    "Here is our Google Meet link:",
                    MEET_URL,
                    "",
                    "I can't wait to spend some time with you.",
                    "",
                    "With love ❤️"
                ].join("\n"),

                html: `
                    <div style="
                        font-family: Georgia, serif;
                        max-width: 600px;
                        margin: auto;
                        padding: 25px;
                        color: #64243c;
                        background-color: #fff5f8;
                        border-radius: 12px;
                        line-height: 1.8;
                    ">

                        <h2 style="text-align:center;">
                            A little invitation for you ❤️
                        </h2>

                        <p>My love,</p>

                        <p>
                            YOUR PERSONAL INVITATION TEXT HERE.
                        </p>

                        <p>
                            I can't wait to spend some time with you.
                        </p>

                        <p>
                            Here is our Google Meet link:
                        </p>

                        <p style="text-align:center;">
                            <a
                                href="${MEET_URL}"
                                style="
                                    display: inline-block;
                                    padding: 12px 22px;
                                    background-color: #c72f65;
                                    color: white;
                                    text-decoration: none;
                                    border-radius: 25px;
                                "
                            >
                                Join our date ❤️
                            </a>
                        </p>

                        <p>With love ❤️</p>

                    </div>
                `
            };

            const info = await transporter.sendMail(emailOptions);

            console.log("Invitation email accepted by SMTP.");
            console.log("Message ID:", info.messageId);
            console.log("Accepted recipients:", info.accepted);

            res.status(200).json({
                success: true,
                message: "Your invitation has been sent!"
            });

        } catch (error) {

            console.error("Email sending failed:");
            console.error(error);

            res.status(500).json({
                success: false,
                message: "The invitation email could not be sent. Please try again."
            });
        }
    }
);

// ---------- Start server ----------

app.listen(PORT, () => {
    console.log(
        `Backend running on port ${PORT}`
    );

    console.log(
        `Allowed website origin: ${FRONTEND_ORIGIN}`
    );
});