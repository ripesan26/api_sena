const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");

router.post("/", productController.crear);
router.get("/", productController.listar);
router.put("/:id", productController.actualizar);
router.delete("/:id", productController.eliminar);

module.exports = router;
