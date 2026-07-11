const express = require("express");
const db = require("../db");

const router = express.Router();

/*
=========================
GET Wallet Summary
=========================
*/

router.get("/", (req, res) => {

    if (!req.session.user) {
        return res.status(401).json({
            success: false,
            message: "Please login first."
        });
    }

    const userId = req.session.user.id;

    db.get(
        "SELECT balance FROM users WHERE id=?",
        [userId],
        (err, user) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            db.all(
                `SELECT *
                 FROM transactions
                 WHERE user_id=?
                 ORDER BY created_at DESC`,
                [userId],
                (err, transactions) => {

                    if (err) {
                        return res.status(500).json({
                            success: false,
                            message: err.message
                        });
                    }

                    res.json({
                        success: true,
                        balance: user.balance,
                        transactions
                    });

                }
            );

        }
    );

});

/*
=========================
Deposit
=========================
*/

router.post("/deposit", (req, res) => {

    if (!req.session.user) {
        return res.status(401).json({
            success: false
        });
    }

    const userId = req.session.user.id;
    const amount = Number(req.body.amount);

    if (isNaN(amount) || amount <= 0) {
        return res.status(400).json({
            success: false,
            message: "Invalid amount."
        });
    }

    db.run(
        `UPDATE users
         SET balance = balance + ?
         WHERE id=?`,
        [amount, userId],
        function(err){

            if(err){

                return res.status(500).json({
                    success:false,
                    message:err.message
                });

            }

            db.run(
                `INSERT INTO transactions
                (user_id,type,amount,method,status)
                VALUES(?,?,?,?,?)`,
                [
                    userId,
                    "Deposit",
                    amount,
                    "Manual",
                    "Completed"
                ]
            );

            res.json({
                success:true,
                message:"Deposit successful."
            });

        }
    );

});

/*
=========================
Withdraw
=========================
*/

router.post("/withdraw",(req,res)=>{

    if(!req.session.user){

        return res.status(401).json({
            success:false
        });

    }

    const userId=req.session.user.id;

    const amount=Number(req.body.amount);

    db.get(
        "SELECT balance FROM users WHERE id=?",
        [userId],

        (err,user)=>{

            if(err){

                return res.status(500).json({
                    success:false,
                    message:err.message
                });

            }

            if(amount>user.balance){

                return res.status(400).json({

                    success:false,

                    message:"Insufficient balance."

                });

            }

            db.run(

                `UPDATE users
                 SET balance=balance-?
                 WHERE id=?`,

                [amount,userId],

                function(err){

                    if(err){

                        return res.status(500).json({

                            success:false,

                            message:err.message

                        });

                    }

                    db.run(

                        `INSERT INTO transactions
                        (user_id,type,amount,method,status)
                        VALUES(?,?,?,?,?)`,

                        [
                            userId,
                            "Withdrawal",
                            amount,
                            "Manual",
                            "Completed"
                        ]

                    );

                    res.json({

                        success:true,

                        message:"Withdrawal successful."

                    });

                }

            );

        }

    );

});

module.exports = router;