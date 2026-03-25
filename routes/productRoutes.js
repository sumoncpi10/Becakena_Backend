const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const auth = require("../middlewares/authMiddleware");

router.get("/", productController.getProducts);
router.get("/:id", productController.getProduct);
router.post("/", auth(["vendor","admin"]), productController.createProduct);
router.put("/:id", auth(["vendor","admin"]), productController.updateProduct);
router.delete("/:id", auth(["vendor","admin"]), productController.deleteProduct);

module.exports = router;