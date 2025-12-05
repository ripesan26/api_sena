const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    descripcion: String,
    precio: { type: Number, required: true }
});

module.exports = mongoose.model("Product", ProductSchema);
