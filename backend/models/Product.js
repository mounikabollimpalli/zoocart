const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: String,
    brand: String,
    price: Number,
    oldPrice: Number,
    category: String,
    emoji: String,
    rating: Number,
    stock: Number
});

module.exports = mongoose.model('Product', ProductSchema);