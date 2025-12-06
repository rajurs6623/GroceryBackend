

const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  seller: String,
  category: String,
  img: String
});


module.exports = productSchema;
