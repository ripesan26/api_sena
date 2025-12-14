const express = require("express");
const cors = require("cors");
const connectDB = require("./database");  // <-- IMPORTA FUNCIÓN

const app = express();

// Conectar BD
connectDB();  // <-- EJECUTA FUNCIÓN

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/usuarios", require("./routes/user.routes"));
app.use("/api/productos", require("./routes/product.routes"));

// Servidor
app.listen(3000, () => {
    console.log("Servidor backend corriendo en puerto 3000");
});

