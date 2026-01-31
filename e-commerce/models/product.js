const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true, default: 0 }, // ✅ must be a number
  image: String
});

module.exports = mongoose.model("Product", productSchema);
