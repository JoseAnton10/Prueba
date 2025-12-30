const express = require("express");
const mysql = require("mysql2");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

db.connect((err) => {
  if (err) {
    console.error("Error MySQL:", err.message);
    return;
  }
  console.log("Conectado a MySQL");
});

app.get("/", (req, res) => {
  res.send("Servidor funcionando");
});

app.get("/usuarios", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, result) => {
    if (err) return res.send("Error");
    res.json(result);
  });
});

app.post("/login", (req, res) => {
  const { usuario, password } = req.body;

  const sql = "SELECT * FROM usuarios WHERE usuario = ? AND password = ?";
  db.query(sql, [usuario, password], (err, result) => {
    if (err) {
      return res.send("ERROR");
    }

    if (result.length > 0) {
      res.send("OK");
    } else {
      res.send("ERROR");
    }
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor activo");
});
