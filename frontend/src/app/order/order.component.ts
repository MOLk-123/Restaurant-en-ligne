import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; // Importation du Router
import { OrderService } from '../services/order.service';
import { DishService } from '../services/dish.service';
import { Dish } from '../models/dish.model';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css'],
})
export class OrderComponent implements OnInit {
  dishes: Dish[] = []; // Liste des plats à commander
  selectedDishes: { dishId: string; quantity: number }[] = []; // Plats sélectionnés et leur quantité
  customerName: string = ''; // Nom du client
  customerAddress: string = ''; // Adresse du client
  customerPhone: string = ''; // Numéro de téléphone du client
  totalPrice: number = 0; // Prix total de la commande
  dishQuantity: { [key: string]: number } = {}; // Quantités des plats
  dishesMap: { [key: string]: Dish } = {}; // Dictionnaire optimisé des plats
  paymentMethod: string = ''; // Méthode de paiement sélectionnée
  deliveryFee: number = 4; // Frais de livraison

  constructor(
    private dishService: DishService,
    private orderService: OrderService,
    private router: Router // Injection du Router
  ) {}

  ngOnInit(): void {
    this.loadDishes();
  }

  loadDishes(): void {
    this.dishService.getDishes().subscribe(
      (data) => {
        this.dishes = data;
        this.dishesMap = this.dishes.reduce((map, dish) => {
          map[dish._id] = dish;
          return map;
        }, {} as { [key: string]: Dish });
      },
      (error) => {
        console.error('Erreur lors du chargement des plats:', error);
      }
    );
  }

  addDishToOrder(dishId: string, quantity: number): void {
    if (quantity <= 0) {
      alert('La quantité doit être supérieure à zéro.');
      return;
    }

    const existingDish = this.selectedDishes.find((dish) => dish.dishId === dishId);
    if (existingDish) {
      existingDish.quantity += quantity;
    } else {
      this.selectedDishes.push({ dishId, quantity });
    }
    this.calculateTotal();
  }

  removeDishFromOrder(dishId: string): void {
    this.selectedDishes = this.selectedDishes.filter((item) => item.dishId !== dishId);
    this.calculateTotal();
  }

  calculateTotal(): void {
    this.totalPrice = this.selectedDishes.reduce((total, item) => {
      const dish = this.dishesMap[item.dishId];
      return total + (dish ? dish.price * item.quantity : 0);
    }, 0);
  }

  placeOrder(): void {
    if (!this.customerName || !this.customerAddress || !this.customerPhone || this.selectedDishes.length === 0) {
      alert('Veuillez saisir votre nom, adresse, téléphone et sélectionner des plats.');
      return;
    }

    const orderData = {
      customer: this.customerName,
      address: this.customerAddress,
      phone: this.customerPhone,
      items: this.selectedDishes,
      totalPrice: this.totalPrice + this.deliveryFee,
      paymentMethod: this.paymentMethod,
    };

    this.orderService.createOrder(orderData).subscribe(
      (response) => {
        console.log('Commande passée avec succès:', response);
        alert('Commande passée avec succès!');
        this.resetOrder();
      },
      (error) => {
        console.error('Erreur lors de la commande:', error);
        alert('Une erreur est survenue. Veuillez réessayer.');
      }
    );
  }

  resetOrder(): void {
    this.customerName = '';
    this.customerAddress = '';
    this.customerPhone = '';
    this.selectedDishes = [];
    this.totalPrice = 0;
    this.dishQuantity = {};
    this.paymentMethod = '';
  }

  getDishName(dishId: string): string {
    return this.dishesMap[dishId]?.name || 'Plat introuvable';
  }

  getDishPrice(dishId: string): number {
    return this.dishesMap[dishId]?.price || 0;
  }

  goToFeedback(): void {
    this.router.navigate(['/feedback']); // Navigation vers la page Feedback
  }
}
