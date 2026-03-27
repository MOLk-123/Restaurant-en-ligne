const express = require('express');
const router = express.Router();
const Order = require('../../models/order.model');  // Importer le modèle de commande

// Créer une nouvelle commande
router.post('/', async (req, res) => {
    const { items, totalPrice, customer } = req.body;

    try {
        // Créer un nouvel objet de commande
        const newOrder = new Order({
            items,
            totalPrice,
            customer,
        });

        // Sauvegarder la commande dans la base de données
        await newOrder.save();
        res.status(201).json(newOrder);  // Retourner la commande créée
    } catch (error) {
        console.error('Erreur lors de la création de la commande:', error);
        res.status(500).json({ message: 'Erreur lors de la création de la commande.' });
    }
});

// Obtenir toutes les commandes
router.get('/', async (req, res) => {
    try {
        const orders = await Order.find();
        res.status(200).json(orders);  // Retourner la liste des commandes
    } catch (error) {
        console.error('Erreur lors de la récupération des commandes:', error);
        res.status(500).json({ message: 'Erreur lors de la récupération des commandes.' });
    }
});

// Exporter le routeur pour l'utiliser dans le serveur principal
module.exports = router;
