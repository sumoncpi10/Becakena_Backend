const Product = require("../models/productModel");


// ✅ CREATE Product (Vendor/Admin)
exports.createProduct = async (req, res) => {
  try {
    const { name, price, image, category, subCategory } = req.body;

    if (!name || !price || !category || !subCategory) {
      return res.status(400).json({
        success: false,
        error: "Name, Price, Category & SubCategory are required",
      });
    }

    const product = await Product.create({
      name,
      price,
      image: image || "",
      category,
      subCategory,
      vendor: req.user.id,
    });

    res.status(201).json({ success: true, product });
  } catch (err) {
    console.error("Create Product Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// ✅ GET ALL Products (with filters)
exports.getProducts = async (req, res) => {
  try {
    const { category, subCategory, search } = req.query;

    let filter = {};

    // filter by category
    if (category) {
      filter.category = category;
    }

    // filter by subCategory
    if (subCategory) {
      filter.subCategory = subCategory;
    }

    // search by name
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }

    const products = await Product.find(filter)
      .populate("vendor", "name email")
      .populate("category", "name")
      .populate("subCategory", "name")
      .sort({ createdAt: -1 });

    res.json({ success: true, products });
  } catch (err) {
    console.error("Get Products Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// ✅ GET Single Product
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("vendor", "name email")
      .populate("category", "name")
      .populate("subCategory", "name");

    if (!product) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    res.json({ success: true, product });
  } catch (err) {
    console.error("Get Product Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// ✅ UPDATE Product (Vendor/Admin)
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    // permission check
    if (
      req.user.role !== "admin" &&
      product.vendor.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        error: "Not authorized",
      });
    }

    const { name, price, image, category, subCategory } = req.body;

    product.name = name || product.name;
    product.price = price || product.price;
    product.image = image || product.image;
    product.category = category || product.category;
    product.subCategory = subCategory || product.subCategory;

    await product.save();

    res.json({ success: true, product });
  } catch (err) {
    console.error("Update Product Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};


// ✅ DELETE Product (Vendor/Admin)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: "Product not found",
      });
    }

    // permission check
    if (
      req.user.role !== "admin" &&
      product.vendor.toString() !== req.user.id
    ) {
      return res.status(403).json({
        success: false,
        error: "Not authorized",
      });
    }

    await product.deleteOne();

    res.json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (err) {
    console.error("Delete Product Error:", err);
    res.status(500).json({ success: false, error: err.message });
  }
};