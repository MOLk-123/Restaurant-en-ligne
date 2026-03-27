import { Component, OnInit } from '@angular/core';
import { DishService } from '../services/dish.service';
import { Dish } from '../models/dish.model';

@Component({
  selector: 'app-desserts',
  templateUrl: './desserts.component.html',
  styleUrls: ['./desserts.component.css']
})
export class DessertComponent implements OnInit {
  desserts: Dish[] = [];
  isLoading: boolean = true;
  errorMessage: string | null = null;
  cart: Dish[] = [];  // Panier

  constructor(private dishService: DishService) {}

  ngOnInit(): void {
    this.loadDishes();
  }

  loadDishes(): void {
    this.dishService.getDishesByCategory('Dessert').subscribe({
      next: (data) => {
        this.desserts = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la récupération des desserts.';
        console.error(error);
        this.isLoading = false;
      }
    });
  }

  // Ajouter un plat au panier
  addToCart(desserts: Dish): void {
    this.cart.push(desserts);
    console.log('Panier:', this.cart);
  }
}
