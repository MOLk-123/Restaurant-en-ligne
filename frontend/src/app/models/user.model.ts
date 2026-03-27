export interface User {
  id?: string;
  username: string;
  email: string;
  password: string;
  role: 'admin' | 'client' | 'livreur';
  phoneNumber?: string; // Numéro de téléphone
  address?: string;     // Adresse
  photoUrl?: string;    // URL de la photo
}
