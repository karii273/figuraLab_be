import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
app.use(cors());
app.use(express.json());

// Resolver rutas absolutas seguras
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const DATA_DIR = path.join(__dirname, "data");
const USERS_FILE = path.join(DATA_DIR, "users.json");
const PRODUCTS_FILE = path.join(DATA_DIR, "products.json");

// Helpers para leer/escribir JSON
function readJSON(file) {
  if (!fs.existsSync(file)) return [];
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

function writeJSON(file, data) {
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
}

// ------------------------------
// TEST
// ------------------------------
app.get("/", (req, res) => {
  res.send("API FiguraLab funcionando 🎉");
});

// ------------------------------
// PRODUCTOS
// ------------------------------

// Obtener todos los productos
app.get("/products", (req, res) => {
  res.json(readJSON(PRODUCTS_FILE));
});

// Crear un producto
app.post("/products", (req, res) => {
  const products = readJSON(PRODUCTS_FILE);
  const newProd = { id: Date.now(), ...req.body };

  products.push(newProd);
  writeJSON(PRODUCTS_FILE, products);

  res.json({ ok: true, product: newProd });
});

// Editar producto
app.put("/products/:id", (req, res) => {
  const products = readJSON(PRODUCTS_FILE);
  const id = Number(req.params.id);

  const index = products.findIndex(p => p.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Producto no encontrado" });
  }

  products[index] = { ...products[index], ...req.body };
  writeJSON(PRODUCTS_FILE, products);

  res.json({ ok: true, product: products[index] });
});

// Eliminar producto
app.delete("/products/:id", (req, res) => {
  const id = Number(req.params.id);
  const products = readJSON(PRODUCTS_FILE).filter(p => p.id !== id);

  writeJSON(PRODUCTS_FILE, products);
  res.json({ ok: true });
});

// ------------------------------
// USUARIOS
// ------------------------------
app.get("/users", (req, res) => {
  res.json(readJSON(USERS_FILE));
});

app.post("/users", (req, res) => {
  const users = readJSON(USERS_FILE);
  const { name, email, pass } = req.body;

  if (!name || !email || !pass) {
    return res.status(400).json({ error: "Faltan datos obligatorios" });
  }

  if (users.some(u => u.email === email)) {
    return res.status(400).json({ error: "El correo ya está registrado" });
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    pass,
    role: "user"
  };

  users.push(newUser);
  writeJSON(USERS_FILE, users);

  res.json({ ok: true });
});

// Login
app.post("/login", (req, res) => {
  const users = readJSON(USERS_FILE);
  const { email, pass } = req.body;

  const user = users.find(u => u.email === email && u.pass === pass);

  if (!user) {
    return res
      .status(401)
      .json({ ok: false, message: "Credenciales incorrectas" });
  }

  res.json({
    ok: true,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  });
});

// Eliminar usuario por email
app.delete("/users/:email", (req, res) => {
  const email = req.params.email;
  let users = readJSON(USERS_FILE);

  if (email === "admin@gmail.com") {
    return res.status(400).json({ error: "No se puede eliminar al admin principal" });
  }

  const newList = users.filter(u => u.email !== email);

  writeJSON(USERS_FILE, newList);
  res.json({ ok: true });
});

// ------------------------------
// INICIAR SERVIDOR
// ------------------------------
app.listen(3000, () => {
  console.log("Backend listo en http://localhost:3000");
});
