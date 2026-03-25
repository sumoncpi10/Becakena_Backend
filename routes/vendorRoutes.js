// routes/vendorRoutes.js
const express = require("express");
const router = express.Router();
const vendorController = require("../controllers/vendorController");

// Get all vendors
router.get("/", vendorController.getVendors);

// Add vendor
router.post("/", vendorController.addVendor);

// Update vendor (storeName or status)
router.put("/:id", vendorController.updateVendor);

// Delete vendor
router.delete("/:id", vendorController.deleteVendor);

module.exports = router;