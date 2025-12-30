const mysql = require("mysql2");

const conexion = mysql.createConnection({
  host: "127.0.0.1",
  user: "node_user",
  password: "node123",
  database: "login_db",
  port: 3306,
});

conexion.connect((err) => {
  if (err) {
    console.error("Error MySQL:", err.message);
    return;
  }
  console.log("Conectado a MySQL");
});

module.exports = conexion;
