const Datebase = require("better-sqlite3");
const path = require("path");

const dbPath = path.join(__dirname, "database.db");
const db = new Datebase(dbPath);
db.exec(`CREATE TABLE IF NOT EXISTS services (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    price INTEGER NOT NULL
)`);

db.exec(`
    CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        full_name TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL,
        phone TEXT,
        role TEXT NOT NULL CHECK (
            role IN ('customer', 'provider', 'admin')
        ),
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
`);

db.pragma("foreign_keys = ON");
console.log("AppointMe database is connected successfully");

module.exports = db;