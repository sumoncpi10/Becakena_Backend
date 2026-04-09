const express = require("express");
const router = express.Router();

const {
  createOrder,
  getUserOrders,
  getVendorOrders,
  getAllOrders,
  updateOrderStatus,
  updateVendorOrderStatus, 
} = require("../controllers/orderController");

const auth = require("../middlewares/authMiddleware");

// -------------------
// User routes
// -------------------
router.post("/", auth(), createOrder); // Create order
router.get("/my-orders", auth(), getUserOrders); // User's own orders

// -------------------
// Vendor routes
// -------------------
router.get("/vendor-orders", auth(["vendor"]), getVendorOrders); // Vendor's product orders
router.put("/:orderId/product/:productId", auth(["vendor"]), updateVendorOrderStatus); // Update own product order status

// -------------------
// Admin routes
// -------------------
router.get("/", auth(["admin"]), getAllOrders); // All orders
router.put("/:id", auth(["admin"]), updateOrderStatus); // Update any order status

module.exports = router;