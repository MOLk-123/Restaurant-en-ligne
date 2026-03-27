import { Component, OnInit } from '@angular/core';
import { DishService } from '../services/dish.service';
import { Dish } from '../models/dish.model';

@Component({
  selector: 'app-boisson',
  templateUrl: './boisson.component.html',
  styleUrls: ['./boisson.component.css']
})
export class BoissonComponent implements OnInit {
  boisson: Dish[] = [];
  isLoading: boolean = true;
  errorMessage: string | null = null;
  cart: Dish[] = [];  // Panier

  constructor(private dishService: DishService) {}

  ngOnInit(): void {
    this.loadDishes();
  }

  loadDishes(): void {
    this.dishService.getDishesByCategory('Boisson').subscribe({
      next: (data) => {
        this.boisson = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la récupération des boissons.';
        console.error(error);
        this.isLoading = false;
      }
    });
  }

  // Ajouter un plat au panier
  addToCart(boisson: Dish): void {
    this.cart.push(boisson);
    console.log('Panier:', this.cart);
  }
}
