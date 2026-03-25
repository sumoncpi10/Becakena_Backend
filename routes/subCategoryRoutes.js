// routes/subCategoryRoutes.js
const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/categoryController');

// POST /api/subcategories => add new subcategory
router.post('/', categoryController.addSubCategory);

// PUT /api/subcategories/:id => update subcategory
router.put('/:id', categoryController.updateSubCategory);

// DELETE /api/subcategories/:id => delete subcategory
router.delete('/:id', categoryController.deleteSubCategory);

module.exports = router;