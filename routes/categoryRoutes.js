const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");

// Categories
router.get("/", categoryController.getCategories);
router.post("/", categoryController.addCategory);
router.put("/:id", categoryController.updateCategory);
router.delete("/:id", categoryController.deleteCategory);

// Subcategories
router.post("/subcategories", categoryController.addSubCategory);
router.put("/subcategories/:id", categoryController.updateSubCategory);
router.delete("/subcategories/:id", categoryController.deleteSubCategory);

module.exports = router;