const express = require("express");
const fs = require("fs");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const PORT = 3000;
const DB_FILE = "datos.txt";

app.use(cors());
app.use(bodyParser.json());
app.use(express.static("public")); // servir index.html

// Leer todos los datos (usuarios + números)
app.get("/datos", (req, res) => {
  if (!fs.existsSync(DB_FILE)) return res.json({});
  const data = JSON.parse(fs.readFileSync(DB_FILE, "utf8"));
  res.json(data);
});

// Guardar selección con nombre
app.post("/guardar", (req, res) => {
    console.log("BODY RECIBIDO:", req.body); // 👈 DEBUG
  const { nombre, seleccionados } = req.body;

  let db = {};

  // 1. Leer archivo si existe
  if (fs.existsSync(DB_FILE)) {
    try {
      const contenido = fs.readFileSync(DB_FILE, "utf8");
      db = JSON.parse(contenido);
    } catch (err) {
      console.error("Error leyendo JSON:", err);
      db = {};
    }
  }

  // 2. Guardar o actualizar usuario
  db[nombre] = seleccionados;

  // 3. Escribir JSON completo
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), "utf8");

  res.json({ mensaje: `Números guardados para ${nombre}`, db });
});

app.get("/debug", (req, res) => {
  if (!fs.existsSync(DB_FILE)) return res.send("Sin datos aún.");
  res.type("json").send(fs.readFileSync(DB_FILE, "utf8"));
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

