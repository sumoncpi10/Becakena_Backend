const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

// REGISTER (তোমার আগের মতো ঠিক আছে)
exports.register = async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ success: false, error: "Email already registered" });

    const user = await User.create({ name, email, password, role: role || "user" });

    const userSafe = { _id: user._id, name: user.name, email: user.email, role: user.role };

    res.status(201).json({ success: true, user: userSafe });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ success: false, error: "User not found" });

    // Use matchPassword method from schema
    const match = await user.matchPassword(password);
    if (!match) return res.status(401).json({ success: false, error: "Wrong password" });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.json({ success: true, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
};