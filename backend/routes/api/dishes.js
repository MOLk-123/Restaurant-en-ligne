const express = require('express');
const router = express.Router();
const Dish = require('../../models/dish.model');

// Récupérer tous les plats
router.get('/', async (req, res) => {
  try {
    const dishes = await Dish.find();
    res.status(200).json(dishes);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ajouter un plat
router.post('/', async (req, res) => {
  try {
    const { name, description, price, imageUrl, category } = req.body; // Ajout de 'category'
    const newDish = new Dish({ name, description, price, imageUrl, category });
    await newDish.save();
    res.status(201).json(newDish);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Modifier un plat
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updatedDish = await Dish.findByIdAndUpdate(id, req.body, { new: true });
    res.status(200).json(updatedDish);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Supprimer un plat
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await Dish.findByIdAndDelete(id);
    res.status(200).json({ message: 'Plat supprimé avec succès' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;

    // Vérifiez que la catégorie est valide
    const validCategories = ['Entree', 'Plat', 'Dessert',  'Boisson'];
    if (!validCategories.includes(category)) {
      return res.status(400).json({ error: 'Catégorie invalide. Les catégories valides sont : ' + validCategories.join(', ') });
    }

    // Rechercher les plats correspondant à la catégorie
    const dishes = await Dish.find({ category });

    // Vérifiez si des plats ont été trouvés
    if (dishes.length === 0) {
      return res.status(404).json({ message: `Aucun plat trouvé pour la catégorie "${category}".` });
    }

    // Retourner les plats
    res.status(200).json(dishes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Une erreur serveur s\'est produite.' });
  }
});



module.exports = router;
