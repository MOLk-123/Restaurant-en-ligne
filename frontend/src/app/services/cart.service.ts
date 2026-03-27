import { Injectable } from '@angular/core';
import { Dish } from '../models/dish.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private cart: Dish[] = [];

  constructor() {}

  // Ajouter un plat au panier
  addToCart(dish: Dish): void {
    this.cart.push(dish);
  }

  // Retirer un plat du panier
  removeFromCart(dish: Dish): void {
    const index = this.cart.indexOf(dish);
    if (index > -1) {
      this.cart.splice(index, 1);
    }
  }

  // Obtenir les plats dans le panier
  getCart(): Dish[] {
    return this.cart;
  }

  // Vider le panier
  clearCart(): void {
    this.cart = [];
  }
}
