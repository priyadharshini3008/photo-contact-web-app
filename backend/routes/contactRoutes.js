
const express = require("express");
const db = require("../config/database");
const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

router.use(verifyToken);

// 1. View and search logged-in user's contacts
router.get("/", (req, res) => {

    const search = String(req.query.search || "").trim();

    let sql;
    let params;

    if (search) {
        sql = `
            SELECT * FROM contacts
            WHERE user_id = ?
            AND (
                name LIKE ?
                OR phone LIKE ?
                OR email LIKE ?
            )
        `;

        const keyword = `%${search}%`;

        params = [
            req.user.id,
            keyword,
            keyword,
            keyword
        ];

    } else {
        sql = "SELECT * FROM contacts WHERE user_id = ?";
        params = [req.user.id];
    }

    db.query(sql, params, (err, results) => {
        if (err) {
            console.error("Contacts search error:", err);
            return res.status(500).json({
                message: "Database error"
            });
        }

        res.json(results);
    });
});

// 2. Add contact
router.post("/", (req, res) => {
    const { name, phone, email, photo } = req.body;

    if (!name) {
        return res.status(400).json({
            message: "Contact name is required"
        });
    }

    const sql = `
        INSERT INTO contacts (user_id, name, phone, email, photo)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [req.user.id, name, phone || null, email || null, photo || null],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Could not add contact"
                });
            }

            res.status(201).json({
                message: "Contact added successfully",
                id: result.insertId
            });
        }
    );
});

// 3. Edit contact
router.put("/:id", (req, res) => {
    const { name, phone, email, photo } = req.body;

    const sql = `
        UPDATE contacts
        SET name = ?, phone = ?, email = ?, photo = ?
        WHERE id = ? AND user_id = ?
    `;

    db.query(
        sql,
        [
            name,
            phone || null,
            email || null,
            photo || null,
            req.params.id,
            req.user.id
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    message: "Could not update contact"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Contact not found"
                });
            }

            res.json({
                message: "Contact updated successfully"
            });
        }
    );
});

// 4. Delete contact
router.delete("/:id", (req, res) => {
    const sql = "DELETE FROM contacts WHERE id = ? AND user_id = ?";

    db.query(sql, [req.params.id, req.user.id], (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Could not delete contact"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Contact not found"
            });
        }

        res.json({
            message: "Contact deleted successfully"
        });
    });
});

module.exports = router;
