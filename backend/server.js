
require("dotenv").config({ path: "../.env" });

const express = require("express");
const cors = require("cors");
const path = require("path");

const db = require("./config/database");

const app = express();

// Middleware
app.use(cors({
    origin: "https://photo-contact-web-app.pages.dev",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Photo Contact Web App Backend is Running!");
});

// Authentication routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);

// Contact routes
const contactRoutes = require("./routes/contactRoutes");
app.use("/api/contacts", contactRoutes);

// Profile routes
const profileRoutes = require("./routes/profileRoutes");
app.use("/api/profile", profileRoutes);

// Upload routes
const uploadRoutes = require("./routes/uploadRoutes");
app.use("/api/upload", uploadRoutes);

// Make uploaded photos accessible
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Railway port configuration
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
