// models/Product.js
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  farmerId: mongoose.Schema.Types.ObjectId,
  name: String,
  quantity: Number,
  basePrice: Number,
  status: { type: String, default: "OPEN" }
});

module.exports = mongoose.model("Product", productSchema);
