
const express = require("express");
const multer = require("multer");
const path = require("path");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/profile-photos");
    },

    filename: (req, file, cb) => {
        const uniqueName = Date.now() + "-" +
            Math.round(Math.random() * 1E9);

        cb(null, uniqueName + path.extname(file.originalname));
    }
});

const upload = multer({
    storage: storage,
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: (req, file, cb) => {
        if (file.mimetype.startsWith("image/")) {
            cb(null, true);
        } else {
            cb(new Error("Only image files are allowed"));
        }
    }
});

router.post("/", verifyToken, upload.single("photo"), (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: "Select a photo" });
    }

    res.json({
        message: "Photo uploaded successfully",
        photo: "/uploads/profile-photos/" + req.file.filename
    });
});

module.exports = router;
