const mongoose = require('mongoose');

const dishSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  category: { type: String, enum: ['Entree', 'Plat', 'Dessert',  'Boisson'], required: true },
  imageUrl: { type: String }
});

module.exports = mongoose.model('Dish', dishSchema);
