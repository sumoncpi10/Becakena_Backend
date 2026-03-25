

// models/SubCategory.js
const mongoose = require('mongoose');

const subCategorySchema = mongoose.Schema({
  name: { type: String, required: true },
  categoryId: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true }
}, { timestamps: true });

module.exports = mongoose.model('SubCategory', subCategorySchema);