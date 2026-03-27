import { Component, OnInit } from '@angular/core';
import { DishService } from '../services/dish.service';
import { Dish } from '../models/dish.model';

@Component({
  selector: 'app-entree',
  templateUrl: './entree.component.html',
  styleUrls: ['./entree.component.css']
})
export class EntreeComponent implements OnInit {
  entrees: Dish[] = [];
  isLoading: boolean = true;
  errorMessage: string | null = null;
  cart: Dish[] = [];  // Panier

  constructor(private dishService: DishService) {}

  ngOnInit(): void {
    this.loadDishes();
  }

  loadDishes(): void {
    this.dishService.getDishesByCategory('Entree').subscribe({
      next: (data) => {
        this.entrees = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la récupération des entrées.';
        console.error(error);
        this.isLoading = false;
      }
    });
  }

  // Ajouter un plat au panier
  addToCart(entree: Dish): void {
    this.cart.push(entree);
    console.log('Panier:', this.cart);
  }
}
