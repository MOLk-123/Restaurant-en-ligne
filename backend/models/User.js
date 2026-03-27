const mongoose = require('mongoose');

// Définir le schéma utilisateur
const UserSchema = new mongoose.Schema({
  username: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true, // L'email doit être unique
  },
  password: {
    type: String,
    required: true, // Le mot de passe est requis
  },
  role: {
    type: String,
    enum: ['admin', 'client', 'livreur'], // Catégories possibles pour l'utilisateur
    default: 'client',
  },
  status: {
    type: String,
    enum: ['favoris', 'liste_rouge', 'normal'], // Catégories possibles pour l'utilisateur
    default: 'normal',
  },
  phoneNumber: {
    type: String, // Numéro de téléphone
  },
  address: {
    type: String, // Adresse de l'utilisateur
  },
  photo: {
    type: String, // URL de la photo de profil
  },
}, { timestamps: true }); // Ajoute createdAt et updatedAt automatiquement

// Créer un modèle basé sur ce schéma
const User = mongoose.model('User', UserSchema);
module.exports = User;
