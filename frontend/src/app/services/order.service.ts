import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'http://localhost:3003/api/orders'; // URL de l'API backend

  constructor(private http: HttpClient) {}

  // Créer une commande
  createOrder(order: any): Observable<any> {
    return this.http.post(this.apiUrl, order);
  }

  // Obtenir toutes les commandes
  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  // Mettre à jour le statut d'une commande
  updateStatus(orderId: string, newStatus: string): Observable<any> {
    const url = `${this.apiUrl}/${orderId}`;  // URL de l'API avec l'ID de la commande
    return this.http.put(url, { status: newStatus });  // Envoi de la requête PUT
  }
}
