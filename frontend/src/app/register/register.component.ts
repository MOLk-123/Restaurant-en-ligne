import { Component } from '@angular/core';
import { AuthentificationService } from '../services/authentification.service';
import { Router } from '@angular/router';
import { User } from '../models/user.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  user: any = {
    username: '',
    email: '',
    password: '',
    phone: '',
    address: '',
    role: 'client'
  };
  selectedFile: File | null = null;
  constructor(private userService: AuthentificationService, private router: Router) {}

  // Handle form submission
  register() {
    if (!this.selectedFile) {
      alert('Veuillez sélectionner une photo.');
      return;
    }

    const userData = { ...this.user };

    this.userService.registerUser(userData, this.selectedFile).subscribe(
      (response) => {
        console.log('Réponse de l\'API :', response);
        alert('Inscription réussie!');
        this.router.navigate(['/']); // Redirection après inscription réussie
      },
      (error) => {
        console.error('Erreur lors de l\'inscription:', error);
        alert('Une erreur est survenue. Veuillez réessayer.');
      }
    );
  }

  // Handle photo file change
  onFileChange(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }
}
