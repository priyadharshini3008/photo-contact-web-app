
const express = require("express");
const db = require("../config/database");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

// Verify JWT token for all profile routes
router.use(verifyToken);

// 1. View User Profile
router.get("/", (req, res) => {

    const sql = `
        SELECT id, name, email, profile_photo
        FROM users
        WHERE id = ?
    `;

    db.query(sql, [req.user.id], (err, results) => {

        if (err) {
            return res.status(500).json({
                message: "Database error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(results[0]);

    });
});

// 2. Update User Profile
router.put("/", (req, res) => {

    const { name, email, profile_photo } = req.body;

    // Validate input
    if (
        typeof name !== "string" ||
        !name.trim() ||
        typeof email !== "string" ||
        !email.trim()
    ) {
        return res.status(400).json({
            message: "Valid name and email are required"
        });
    }

    const sql = `
        UPDATE users
        SET name = ?,
            email = ?,
            profile_photo = COALESCE(?, profile_photo)
        WHERE id = ?
    `;

    db.query(
        sql,
        [
            name.trim(),
            email.trim(),
            profile_photo || null,
            req.user.id
        ],
        (err, result) => {

            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        message: "Email already exists"
                    });
                }

                return res.status(500).json({
                    message: "Could not update profile"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            res.status(200).json({
                message: "Profile updated successfully"
            });

        }
    );
});

module.exports = router;
