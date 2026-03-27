import { Component, OnInit } from '@angular/core';
import { DishService } from '../services/dish.service';
import { Dish } from '../models/dish.model';

@Component({
  selector: 'app-plats',
  templateUrl: './plats.component.html',
  styleUrls: ['./plats.component.css']
})
export class PlatsComponent implements OnInit {
  plats: Dish[] = [];
  isLoading: boolean = true;
  errorMessage: string | null = null;
  cart: Dish[] = [];  // Panier

  constructor(private dishService: DishService) {}

  ngOnInit(): void {
    this.loadDishes();
  }

  loadDishes(): void {
    this.dishService.getDishesByCategory('Plat').subscribe({
      next: (data) => {
        this.plats = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la récupération des plats.';
        console.error(error);
        this.isLoading = false;
      }
    });
  }

  // Ajouter un plat au panier
  addToCart(plats: Dish): void {
    this.cart.push(plats);
    console.log('Panier:', this.cart);
  }
}
