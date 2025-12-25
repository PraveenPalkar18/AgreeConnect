// models/Order.js
const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  productId: mongoose.Schema.Types.ObjectId,
  buyerId: mongoose.Schema.Types.ObjectId,
  farmerId: mongoose.Schema.Types.ObjectId,
  finalPrice: Number,
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", orderSchema);
