
require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();

const PORT = process.env.PORT || 3000;
const publicFolder = path.join(__dirname, "public");

// Serve the website
app.use(express.static(publicFolder));

// Google Meet redirect
app.get("/go-to-meet", (req, res) => {

    try {

        const meetUrl = new URL(process.env.MEET_URL);

        // Only allow Google Meet HTTPS links
        if (
            meetUrl.protocol !== "https:" ||
            meetUrl.hostname !== "meet.google.com"
        ) {
            return res.status(400).send("Invalid Google Meet URL.");
        }

        console.log("Redirecting visitor to Google Meet.");

        res.redirect(302, meetUrl.href);

    } catch (error) {

        console.error("Redirect error:", error.message);

        res.status(500).send("Unable to open the meeting.");

    }

});

// Start server
app.listen(PORT, "0.0.0.0", () => {

    console.log(`Website running at http://localhost:${PORT}`);

    console.log(`Serving files from: ${publicFolder}`);

});
