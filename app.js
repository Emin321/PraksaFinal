const Database = require("better-sqlite3");
const db = new Database("database.db");

//db.prepare("DROP TABLE IF EXISTS users").run(); U KOLIKO ZELIMO ODRADITI RESET BAZE
db.prepare(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT
)
`).run();
const express = require('express');

const app = express();
app.use(express.json()); 
const PORT = 3000;
//let users = []; niz zamjenjen bazom 

// pokretanje servera
app.listen(PORT, () => {
    console.log(`Port servera  ${PORT}`);
});
// ruta
app.get('/', (req, res) => {
    res.send('Test Test Test');
});

app.get('/about', (req, res) => {
    res.send('about about about');
});

app.get('/kontakt', (req, res) => {
    res.send('kontakt kontakt kontakt');
});
app.get('/users', (req , res)=> {
  const users = db.prepare("SELECT * FROM users").all();
    res.json(users);
});

app.post('/users', (req, res) => {

 const { name } = req.body;

 const result = db
 .prepare("INSERT INTO users (name) VALUES (?)")
 .run(name);

 res.json({
  id: result.lastInsertRowid,
  name
 });

});
app.put('/users/:id', (req, res) => {

 const id = req.params.id;
 const { name } = req.body;

 const result = db
 .prepare("UPDATE users SET name=? WHERE id=?")
 .run(name, id);

 if(result.changes === 0){
  return res.status(404).send("User not found");
 }

 res.send("User updated");

});
app.delete('/users/:id', (req, res) => {

 const id = req.params.id;

 const result = db
 .prepare("DELETE FROM users WHERE id=?")
 .run(id);

 if(result.changes === 0){
  return res.status(404).send("User not found");
 }

 res.send("User deleted");

});