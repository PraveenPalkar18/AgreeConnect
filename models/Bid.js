// models/Bid.js
const mongoose = require("mongoose");

const bidSchema = new mongoose.Schema({
  productId: mongoose.Schema.Types.ObjectId,
  buyerId: mongoose.Schema.Types.ObjectId,
  amount: Number
});

module.exports = mongoose.model("Bid", bidSchema);
    