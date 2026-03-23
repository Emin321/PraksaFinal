const Database = require("better-sqlite3");
const db = new Database("database.db");

//db.prepare("DROP TABLE IF EXISTS users").run(); U KOLIKO ZELIMO ODRADITI RESET BAZE
db.prepare(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT
    password TEXT
)
`).run();
module.exports = db;