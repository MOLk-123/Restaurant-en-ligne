import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Ajout de Router
import { CookieService } from 'ngx-cookie-service'; // Ajout de CookieService
import { AuthentificationService } from '../services/authentification.service'; // Assurez-vous que le service est correctement importé

@Component({
  selector: 'app-loginlivreur',
  templateUrl: './loginlivreur.component.html',
  styleUrls: ['./loginlivreur.component.css'] // Correction de styleUrl en styleUrls
})
export class LoginlivreurComponent {
  user: any = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthentificationService,
    private router: Router,
    private cookieService: CookieService
  ) {}

  login() {
    const { email, password } = this.user;

    this.authService.loginUser(email, password).subscribe(
      (response) => {
        console.log('API Response:', response); // Log la réponse pour inspection

        const token = response.token; // Extrait le jeton
        const role = response.role; // Extrait le rôle

        if (token) {
          // Stocke le token et le rôle en cookie
          const cookieExpirationDays = 7;
          this.cookieService.set('token', token, cookieExpirationDays, '/', '', true, 'Strict');
          this.cookieService.set('role', role, cookieExpirationDays, '/', '', true, 'Strict');

          alert("Bienvenue");

          // Vérifie le token avant de naviguer
          if (this.authService.isTokenValid(token)) {
            this.router.navigate(['/livreur']);
          } else {
            alert("Token invalide, veuillez réessayer.");
          }
        } else {
          alert("Token manquant dans la réponse.");
        }
      },
      (error) => {
        console.error('Erreur de connexion:', error);
        alert("Erreur lors de la connexion. Vérifiez vos informations et réessayez.");
      }
    );
  }
}
