const Order = require("../models/orderModel");
const Product = require("../models/productModel");

// CREATE ORDER
exports.createOrder = async (req, res) => {
  try {
    const { products } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ success: false, error: "No products" });
    }

    let totalPrice = 0;
    const orderItems = [];

    for (let item of products) {
      const prod = await Product.findById(item.product);

      if (!prod) {
        return res.status(404).json({
          success: false,
          error: `Product not found: ${item.product}`
        });
      }

      orderItems.push({
        product: prod._id,
        vendor: prod.vendor,
        quantity: item.quantity
      });

      totalPrice += prod.price * item.quantity;
    }

    const order = await Order.create({
      user: req.user.id,
      products: orderItems,
      totalPrice,
      status: "Pending"
    });

    res.status(201).json({ success: true, order });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// USER ORDERS
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("products.product", "name price")
      .populate("products.vendor", "name");

    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// VENDOR ORDERS
exports.getVendorOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      "products.vendor": req.user.id
    }).populate("products.product", "name price");

    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ADMIN ALL ORDERS
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("products.product", "name price")
      .populate("products.vendor", "name");

    res.json({ success: true, orders });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// UPDATE STATUS
exports.updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, error: "Order not found" });
    }

    order.status = req.body.status || order.status;
    await order.save();

    res.json({ success: true, order });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};