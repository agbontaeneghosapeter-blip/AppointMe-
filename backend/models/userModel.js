const db = require("../../database/database");
const bcrypt = require("bcryptjs");

function createUser(full_name, email, password, phone, role) {
    const passwordHash = bcrypt.hashSync(password, 10);
    const result = db.prepare("INSERT INTO users (full_name, email, password_hash, phone, role) VALUES (?, ?, ?, ?, ?)").run(full_name, email, passwordHash, phone, role);
    return db.prepare("SELECT id, full_name, email, phone, role, created_at FROM users WHERE id = ?").get(result.lastInsertRowid);
}

function findUserByEmail(email) {
    return db.prepare("SELECT * FROM users WHERE email = ?").get(email);
}

function findUserById(id) {
    return db.prepare("SELECT id, full_name, email, phone, role, created_at FROM users WHERE id = ?").get(id);
}
module.exports = {
    createUser,
    findUserByEmail,
    findUserById
};