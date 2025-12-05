const Product = require("../models/product.model");

exports.crear = async (req, res) => {
    const product = new Product(req.body);
    await product.save();
    res.json({ msg: "Producto creado" });
};

exports.listar = async (req, res) => {
    const productos = await Product.find();
    res.json(productos);
};

exports.actualizar = async (req, res) => {
    await Product.findByIdAndUpdate(req.params.id, req.body);
    res.json({ msg: "Producto actualizado" });
};

exports.eliminar = async (req, res) => {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ msg: "Producto eliminado" });
};
