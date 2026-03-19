const express = require("express");
const router = express.Router();

const db = require("../database/config");
const userSchema = require("../validation/userSchema");

// GET
router.get("/", (req, res) => {
  const users = db.prepare("SELECT * FROM users").all();
  res.json(users);
});

// POST
router.post("/", (req, res) => {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      errors: result.error.issues.map(e => e.message)
    });
  }

  const { name } = result.data;

  const dbResult = db
    .prepare("INSERT INTO users (name) VALUES (?)")
    .run(name);

  res.json({
    id: dbResult.lastInsertRowid,
    name
  });
});

// PUT
router.put("/:id", (req, res) => {
  const result = userSchema.safeParse(req.body);

  if (!result.success) {
    return res.status(400).json({
      errors: result.error.issues.map(e => e.message)
    });
  }

  const { name } = result.data;
  const id = req.params.id;

  const dbResult = db
    .prepare("UPDATE users SET name=? WHERE id=?")
    .run(name, id);

  if (dbResult.changes === 0) {
    return res.status(404).send("User not found");
  }

  res.send("User updated");
});

// DELETE
router.delete("/:id", (req, res) => {
  const id = req.params.id;

  const dbResult = db
    .prepare("DELETE FROM users WHERE id=?")
    .run(id);

  if (dbResult.changes === 0) {
    return res.status(404).send("User not found");
  }

  res.send("User deleted");
});

module.exports = router;