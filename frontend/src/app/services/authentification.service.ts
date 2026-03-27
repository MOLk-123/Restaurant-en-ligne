import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class AuthentificationService {
  private apiUrl = 'http://localhost:3003/api/users';

  constructor(
    private http: HttpClient,
    private cookieService: CookieService
  ) { }

  // Inscription de l'utilisateur
  registerUser(userData: any, file: File): Observable<any> {
    const formData: FormData = new FormData();
  
    // Ajouter les données utilisateur
    formData.append('username', userData.username);
    formData.append('email', userData.email);
    formData.append('password', userData.password);
    formData.append('role', userData.role);
    formData.append('phone', userData.phone);
    formData.append('address', userData.address);
  
    // Ajouter le fichier (image)
    if (file) {
      formData.append('photo', file, file.name);
    }
  
    // Envoyer la requête POST
    return this.http.post(`${this.apiUrl}/register`, formData).pipe(
      catchError(this.handleError) // Gestion des erreurs
    );
  }
  

  // Connexion de l'utilisateur
  loginUser(email: string, password: string): Observable<any> {
    const url = `${this.apiUrl}/login-user`;
    const body = { email, password };

    return this.http.post<any>(url, body).pipe(
      catchError((error) => {
        console.error('Error during login:', error);
        return throwError('Login failed. Please try again.');
      }),
      tap(response => {
        console.log('API Response:', response); // Log pour vérifier la réponse ici
      })
    );
  }

  // Récupérer tous les utilisateurs
  getUsers(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/all`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // Récupérer les données d'un utilisateur par son ID
  getUserById(id: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // Récupérer les informations de l'utiliyyyYYyyysateur connecté
  getUserProfile(): Observable<any> {
    const userId = this.cookieService.get('userId'); // Supposons que l'ID de l'utilisateur soit dans un cookie
    return this.getUserById(userId); // Récupère les données via l'ID
  }

  // Mettre à jour les données de l'utilisateur
  updateUserProfile(userData: any): Observable<any> {
    const userId = this.cookieService.get('userId'); // Récupérer l'ID de l'utilisateur
    return this.updateUser(userId, userData); // Envoie la mise à jour via l'API
  }

  // Mettre à jour les informations de l'utilisateur (par son ID)
  updateUser(id: string, userData: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, userData, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // Mettre à jour le statut de l'utilisateur
  updateUserStatus(userId: string, status: string): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update-status/${userId}`, { status }, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // Supprimer un utilisateur
  deleteUser(id: string): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`, { headers: this.getAuthHeaders() })
      .pipe(catchError(this.handleError));
  }

  // Récupérer les headers avec le token pour les requêtes sécurisées
  private getAuthHeaders(): HttpHeaders {
    const token = this.cookieService.get('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  // Vérifier si le token est valide
  isTokenValid(token: string): boolean {
    if (!token) {
      return false;
    }

    const payload = JSON.parse(atob(token.split('.')[1])); // Décodage du JWT
    const expiration = payload.exp * 1000; // Date d'expiration du token (en millisecondes)
    return Date.now() < expiration;
  }

  // Gestion centralisée des erreurs
  private handleError(error: any): Observable<never> {
    console.error('API error occurred:', error);
    return throwError('An error occurred; please try again.');
  }

  // Récupérer le rôle de l'utilisateur
  getUserRole(): string {
    return this.cookieService.get('role'); // Lire le rôle depuis un cookie
  }

  // Vérifier si l'utilisateur est un administrateur
  isAdmin(): boolean {
    return this.getUserRole() === 'admin';
  }
  isClient(): boolean {
    return this.getUserRole() === 'client';
  }
  isLivreur(): boolean {
    return this.getUserRole() === 'livreur';
  }
}
