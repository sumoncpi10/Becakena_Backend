const express = require("express");
const router = express.Router();

const {
  createOrder,
  getUserOrders,
  getVendorOrders,
  getAllOrders,
  updateOrderStatus
} = require("../controllers/orderController");

// ❗ FIXED PATH (আগে ভুল ছিল)
const auth = require("../middlewares/authMiddleware");

// User creates order
router.post("/", auth(), createOrder);

// User নিজের order দেখবে
router.get("/my-orders", auth(), getUserOrders);

// Vendor নিজের products এর order দেখবে
router.get("/vendor-orders", auth(["vendor"]), getVendorOrders);

// Admin সব order দেখবে
router.get("/", auth(["admin"]), getAllOrders);

// Admin order status update করবে
router.put("/:id", auth(["admin"]), updateOrderStatus);

module.exports = router;