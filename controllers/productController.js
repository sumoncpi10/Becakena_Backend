const Product = require("../models/productModel");

// CREATE Product (Vendor/Admin)
exports.createProduct = async (req, res) => {
  try {
    const { name, price, image } = req.body;
    const product = await Product.create({
      name,
      price,
      image: image || "",
      vendor: req.user.id, // attach vendor
    });
    res.status(201).json({ success: true, product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET ALL products
exports.getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("vendor", "name email");
    res.json({ success: true, products });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET single product
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "vendor",
      "name email"
    );
    if (!product)
      return res.status(404).json({ success: false, error: "Product not found" });
    res.json({ success: true, product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// UPDATE product (Vendor/Admin)
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, error: "Product not found" });

    // Only admin or product owner can update
    if (req.user.role !== "admin" && product.vendor.toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: "Not authorized" });
    }

    const { name, price, image } = req.body;
    product.name = name || product.name;
    product.price = price || product.price;
    product.image = image || product.image;

    await product.save();
    res.json({ success: true, product });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// DELETE product (Vendor/Admin)
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product)
      return res.status(404).json({ success: false, error: "Product not found" });

    // Only admin or product owner can delete
    if (req.user.role !== "admin" && product.vendor.toString() !== req.user.id) {
      return res.status(403).json({ success: false, error: "Not authorized" });
    }

    await product.remove();
    res.json({ success: true, message: "Product deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};