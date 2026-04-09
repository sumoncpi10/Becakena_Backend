const User = require("../models/userModel");
const Vendor = require("../models/vendorModel"); // 👈 added
const jwt = require("jsonwebtoken");

// REGISTER
exports.register = async (req, res) => {
  try {
    const { name, email, password, role, storeName } = req.body;

    // 1️⃣ Check existing user
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({
        success: false,
        error: "Email already registered"
      });
    }

    // 2️⃣ Create user
    const user = await User.create({
      name,
      email,
      password,
      role: role || "user"
    });

    // 3️⃣ If role = vendor → create vendor profile
    if (user.role === "vendor") {
      const vendor = new Vendor({
        storeName: storeName || "Default Store",
        owner: user._id,
        status: "pending" // ✅ default status
      });

      await vendor.save();
    }

    // 4️⃣ Response
    const userSafe = {
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role
    };

    res.status(201).json({
      success: true,
      user: userSafe
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1️⃣ Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({
        success: false,
        error: "User not found"
      });
    }

    // 2️⃣ Check password
    const match = await user.matchPassword(password);
    if (!match) {
      return res.status(401).json({
        success: false,
        error: "Wrong password"
      });
    }

    // 3️⃣ Vendor approval check
    if (user.role === "vendor") {
      const vendor = await Vendor.findOne({ owner: user._id });
      if (!vendor || vendor.status !== "approved") {
        return res.status(403).json({
          success: false,
          error: "Vendor not approved yet"
        });
      }
    }

    // 4️⃣ Generate token
    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 5️⃣ Response
    res.json({
      success: true,
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
};