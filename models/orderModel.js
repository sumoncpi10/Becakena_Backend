// backend/models/orderModel.js

const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    products: [
      {
        product: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true
        },
        vendor: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true
        },
        price: { 
          type: Number, 
          required: true 
        },
        status: {
          type: String,
          default: "Pending"
        },
        quantity: {
          type: Number,
          default: 1
        }
      }
    ],
    totalPrice: {
      type: Number,
      required: true
    }
    
  },
  { timestamps: true }
);

// 🔥 MUST BE THIS
module.exports = mongoose.model("Order", orderSchema);

