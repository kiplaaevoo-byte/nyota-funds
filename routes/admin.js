const express = require("express");
const db = require("../db");
const admin = require("../middleware/admin");

const router = express.Router();

/*
=========================
All Users
=========================
*/

router.get("/users", admin, (req, res) => {

    db.all(

        `SELECT
            id,
            fullname,
            email,
            phone,
            balance,
            role,
            status,
            created_at
         FROM users
         ORDER BY id DESC`,

        (err, users) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            res.json({
                success: true,
                users
            });

        }

    );

});

module.exports = router;