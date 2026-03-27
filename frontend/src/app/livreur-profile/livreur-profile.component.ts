import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-livreur-profile',
  templateUrl: './livreur-profile.component.html',
  styleUrls: ['./livreur-profile.component.css']
})
export class LivreurProfileComponent {
  // Définir les données du livreur par défaut
  livreur = {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  };

  // Injecter Router pour la navigation
  constructor(private router: Router) {}

  // Fonction pour gérer la soumission du formulaire
  onSubmit() {
    console.log('Profil modifié:', this.livreur);
    // Vous pouvez appeler un service pour enregistrer les modifications
    // Exemple: this.clientService.updateProfile(this.client).subscribe(response => {});

    // Afficher un message de succès
    alert('Profil mis à jour avec succès!');
  }

  // Fonction pour retourner à l'espace livreur
  goBack() {
    this.router.navigate(['/livreur']);
  }
}
