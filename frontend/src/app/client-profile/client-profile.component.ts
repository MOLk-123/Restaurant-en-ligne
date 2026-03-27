import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-client-profile',
  templateUrl: './client-profile.component.html',
  styleUrls: ['./client-profile.component.css']
})
export class ClientProfileComponent {
  // Définir les données du client par défaut
  client = {
    firstName: '',
    lastName: '',
    email: '',
    phone: ''
  };

  // Injecter Router pour la navigation
  constructor(private router: Router) {}

  // Fonction pour gérer la soumission du formulaire
  onSubmit() {
    console.log('Profil modifié:', this.client);
    // Vous pouvez appeler un service pour enregistrer les modifications
    // Exemple: this.clientService.updateProfile(this.client).subscribe(response => {});

    // Afficher un message de succès
    alert('Profil mis à jour avec succès!');
  }

  // Fonction pour retourner à l'espace client
  goBack() {
    this.router.navigate(['/client']);
  }
}
