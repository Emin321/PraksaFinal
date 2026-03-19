const db = require("./config");

// briše tabelu
db.prepare("DROP TABLE IF EXISTS users").run();

// pravi novu
db.prepare(`
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT
)
`).run();

console.log("Baza resetovana");