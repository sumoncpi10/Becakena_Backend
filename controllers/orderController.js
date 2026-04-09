const Order = require("../models/orderModel");

// ------------------ CREATE ORDER ------------------
exports.createOrder = async (req, res) => {
  try {
    const { products } = req.body;

    if (!products || !products.length) {
      return res.status(400).json({ success: false, error: "Products are required" });
    }

    // Vendor এবং quantity validation
    for (let p of products) {
      if (!p.vendor) {
        return res.status(400).json({ success: false, error: "Vendor is required for each product" });
      }
      if (!p.quantity) p.quantity = 1;
      if (!p.status) p.status = "Pending";
    }

    // totalPrice auto-calculate করা হচ্ছে যদি user না দেয়
    const totalPrice = products.reduce((sum, p) => sum + (p.price || 0) * p.quantity, 0);

    const order = await Order.create({
      user: req.user.id,
      products,
      totalPrice,
    });

    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ USER ORDERS ------------------
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate("products.product");
    res.json({ success: true, orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ VENDOR ORDERS ------------------
exports.getVendorOrders = async (req, res) => {
  try {
    const vendorId = req.user.id;
    const orders = await Order.find({ "products.vendor": vendorId }).populate("products.product");
    res.json({ success: true, orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ VENDOR UPDATE PRODUCT STATUS ------------------
exports.updateVendorOrderStatus = async (req, res) => {
  try {
    const { orderId, productId } = req.params;
    const { status } = req.body;
    const vendorId = req.user.id;

    const order = await Order.findById(orderId);
    if (!order) return res.status(404).json({ success: false, error: "Order not found" });

    const productItem = order.products.find(
      (p) => p._id.toString() === productId && p.vendor.toString() === vendorId
    );

    if (!productItem)
      return res.status(403).json({ success: false, error: "Not authorized to update this product" });

    productItem.status = status || "Pending";
    await order.save();

    res.json({ success: true, message: "Order status updated ✅", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ ADMIN ORDERS ------------------
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find().populate("products.product");
    res.json({ success: true, orders });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// ------------------ ADMIN UPDATE ORDER STATUS ------------------
exports.updateOrderStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const order = await Order.findById(id);
    if (!order) return res.status(404).json({ success: false, error: "Order not found" });

    order.status = status || "Pending";
    await order.save();

    res.json({ success: true, message: "Order status updated ✅", order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};