const express = require("express");
const db = require("../db");

const router = express.Router();

router.get("/", (req, res) => {

    if (!req.session.user) {

        return res.status(401).json({
            success: false
        });

    }

    const userId = req.session.user.id;

    db.get(
        `
        SELECT
            balance,
            (SELECT COUNT(*) FROM transactions WHERE user_id=?) AS totalTransactions,
            (SELECT IFNULL(SUM(amount),0)
                FROM transactions
                WHERE user_id=? AND type='Deposit') AS totalDeposits,
            (SELECT IFNULL(SUM(amount),0)
                FROM transactions
                WHERE user_id=? AND type='Withdrawal') AS totalWithdrawals
        FROM users
        WHERE id=?
        `,
        [userId, userId, userId, userId],

        (err, data) => {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: err.message
                });

            }

            res.json({
                success: true,
                data
            });

        }

    );

});

module.exports = router;