const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const db = new sqlite3.Database(
    path.join(__dirname, "database", "nyota.db"),
    (err) => {

        if (err) {

            console.error("Database Error:", err.message);

        } else {

            console.log("✅ SQLite Connected");

        }

    }
);

db.serialize(() => {

    db.run(`
        CREATE TABLE IF NOT EXISTS users (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            fullname TEXT NOT NULL,

            email TEXT UNIQUE NOT NULL,

            phone TEXT,

            password TEXT NOT NULL,

            balance REAL DEFAULT 0,

            created_at DATETIME DEFAULT CURRENT_TIMESTAMP

        )
    `);

    db.run(`
        CREATE TABLE IF NOT EXISTS transactions (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            user_id INTEGER,

            type TEXT,

            amount REAL,

            method TEXT,

            status TEXT DEFAULT 'Completed',

            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,

            FOREIGN KEY(user_id) REFERENCES users(id)

        )
    `);

});

module.exports = db;