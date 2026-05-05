const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  isbn: { type: String, required: true, unique: true },
  author: String,
  genre: String,
  price: { type: Number, min: 0, max: 9999 },
  stock: { type: Number, default: 0 },
  publishedYear: Number,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Book", BookSchema);