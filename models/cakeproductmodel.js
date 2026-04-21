const mongoose = require('mongoose');
//const Mixed = mongoose.Schema.Types.Mixed;
const productSchema = new mongoose.Schema({
    name: { type: String, required: true },
    price: { type: Number, required: true },
    kcal: { type: Number, required: true }
}, { timestamps: true });

const Product = mongoose.model('CakeProduct', productSchema);


// ✅ export it
module.exports = Product;