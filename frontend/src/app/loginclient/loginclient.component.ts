import { Component } from '@angular/core';
import { Router } from '@angular/router'; // Ajout de Router
import { CookieService } from 'ngx-cookie-service'; // Ajout de CookieService
import { AuthentificationService } from '../services/authentification.service';

@Component({
  selector: 'app-loginclient',
  templateUrl: './loginclient.component.html',
  styleUrls: ['./loginclient.component.css']
})
export class LoginclientComponent {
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

          // Vérifie si le rôle est "client"
          if (role === 'client') {
            alert("Bienvenue Client!");

            // Vérifie le token avant de naviguer
            if (this.authService.isTokenValid(token)) {
              this.router.navigate(['/client']);
            } else {
              alert("Token invalide, veuillez réessayer.");
            }
          } else {
            // Si le rôle n'est pas "client"
            alert("Vous n'êtes pas autorisé à vous connecter en tant que client.");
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
