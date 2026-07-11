const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");

const router = express.Router();

/*
==========================================
REGISTER
POST /api/auth/register
==========================================
*/

router.post("/register", async (req, res) => {

    const { fullname, email, phone, password } = req.body;

    if (!fullname || !email || !password) {
        return res.status(400).json({
            success: false,
            message: "Please fill all required fields."
        });
    }

    db.get(
        "SELECT id FROM users WHERE email = ?",
        [email],
        async (err, existingUser) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            if (existingUser) {
                return res.status(409).json({
                    success: false,
                    message: "Email already registered."
                });
            }

            try {

                const hashedPassword = await bcrypt.hash(password, 10);

                db.run(
                    `INSERT INTO users
                    (fullname,email,phone,password)
                    VALUES(?,?,?,?)`,
                    [fullname, email, phone, hashedPassword],

                    function (err) {

                        if (err) {
                            return res.status(500).json({
                                success: false,
                                message: err.message
                            });
                        }

                        res.status(201).json({
                            success: true,
                            message: "Registration successful.",
                            userId: this.lastID
                        });

                    }

                );

            } catch (error) {

                res.status(500).json({
                    success: false,
                    message: error.message
                });

            }

        }

    );

});
/*
==========================================
GET CURRENT USER
GET /api/auth/me
==========================================
*/

router.get("/me", (req, res) => {

    if (!req.session.user) {

        return res.status(401).json({
            success: false,
            message: "Not logged in."
        });

    }

    db.get(
        `SELECT id, fullname, email, phone, balance
         FROM users
         WHERE id = ?`,
        [req.session.user.id],
        (err, user) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            res.json({
                success: true,
                user
            });

        }
    );

});


/*
==========================================
LOGOUT
POST /api/auth/logout
==========================================
*/

router.post("/logout", (req, res) => {

    req.session.destroy(() => {

        res.json({
            success: true,
            message: "Logged out successfully."
        });

    });

});
module.exports = router;

/*
==========================================
LOGIN
POST /api/auth/login
==========================================
*/

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {

        return res.status(400).json({
            success: false,
            message: "Email and password are required."
        });

    }

    db.get(

        "SELECT * FROM users WHERE email = ?",

        [email],

        async (err, user) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            if (!user) {

                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password."
                });

            }

            const match = await bcrypt.compare(password, user.password);

            if (!match) {

                return res.status(401).json({
                    success: false,
                    message: "Invalid email or password."
                });

            }

            req.session.user = {
                id: user.id,
                fullname: user.fullname,
                email: user.email
            };

            res.json({
                success: true,
                message: "Login successful.",
                user: req.session.user
            });

        }

    );

});