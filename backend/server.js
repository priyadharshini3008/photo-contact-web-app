
require("dotenv").config({ path: "../.env" });
const express = require("express");
const cors = require("cors");

const db = require("./config/database");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Test API
app.get("/", (req, res) => {
    res.send("Photo Contact Web App Backend is Running!");
});

// Start server
const authRoutes = require("./routes/authRoutes");

app.use("/api/auth", authRoutes);
const contactRoutes = require("./routes/contactRoutes");

app.use("/api/contacts", contactRoutes);
const profileRoutes = require("./routes/profileRoutes");

app.use("/api/profile", profileRoutes);
const path = require("path");

// Make uploaded photos accessible
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
const uploadRoutes = require("./routes/uploadRoutes");

app.use("/api/upload", uploadRoutes);
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});
