const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    items: [{
        dishId: { type: mongoose.Schema.Types.ObjectId, ref: 'Dish' },
        quantity: Number
    }],
    totalPrice: Number,
    customer: {
        name: String,
        phone: String,
        address: String
    },
    status: {
        type: String,
        enum: ['En attente', 'Livrée', 'Retour'],
        default: 'En attente'
    }
});

const Order = mongoose.model('Order', orderSchema);

module.exports = Order;
