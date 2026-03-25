// controllers/vendorController.js
const Vendor = require("../models/vendorModel");
const User = require("../models/userModel"); // assuming you have User model

// Get all vendors
exports.getVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find().populate("owner", "name email");
    res.json({ vendors });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Add vendor
exports.addVendor = async (req, res) => {
  try {
    const { storeName, owner } = req.body;
    const vendor = new Vendor({ storeName, owner });
    await vendor.save();
    res.status(201).json(vendor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Update vendor
exports.updateVendor = async (req, res) => {
  try {
    const { storeName, status } = req.body;
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      { storeName, status },
      { new: true }
    );
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });
    res.json(vendor);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

// Delete vendor
exports.deleteVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    if (!vendor) return res.status(404).json({ message: "Vendor not found" });
    res.json({ message: "Vendor deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};