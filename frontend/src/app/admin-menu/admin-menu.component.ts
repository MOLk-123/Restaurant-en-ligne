import { Component, OnInit } from '@angular/core';
import { DishService } from '../services/dish.service';
import { Dish } from '../models/dish.model';

@Component({
  selector: 'app-admin-menu',
  templateUrl: './admin-menu.component.html',
  styleUrls: ['./admin-menu.component.css']
})
export class AdminMenuComponent implements OnInit {
  dishes: Dish[] = []; // Liste des plats
  newDish: Dish = { _id: '', name: '', description: '', price: 0, category: '', imageUrl: '', rating: 0 }; // Plat en cours de création ou modification
  editingDish: Dish | null = null; // Plat en cours de modification
  loading: boolean = false; // Indicateur de chargement

  constructor(private dishService: DishService) {}

  ngOnInit(): void {
    this.loadDishes(); // Charger les plats à l'initialisation
  }

  // Charger la liste des plats
  loadDishes(): void {
    this.loading = true;
    this.dishService.getDishes().subscribe(
      data => {
        this.dishes = data;
        this.loading = false;
      },
      error => {
        console.error('Erreur lors du chargement des plats :', error);
        this.loading = false;
      }
    );
  }

  // Ajouter ou mettre à jour un plat
  addDish(): void {
    if (this.editingDish) {
      // Si un plat est en cours de modification, mettez-le à jour
      this.dishService.updateDish(this.editingDish._id, this.newDish).subscribe(
        () => {
          this.loadDishes(); // Recharger la liste des plats
          this.cancelEdit(); // Annuler le mode édition
        },
        error => {
          console.error('Erreur lors de la mise à jour du plat :', error);
        }
      );
    } else {
      // Sinon, ajoutez un nouveau plat
      this.dishService.addDish(this.newDish).subscribe(
        () => {
          this.loadDishes(); // Recharger la liste des plats
          this.newDish = { _id: '', name: '', description: '', price: 0, category: '', imageUrl: '', rating: 0 }; // Réinitialiser le plat
        },
        error => {
          console.error('Erreur lors de l\'ajout du plat :', error);
        }
      );
    }
  }

  // Supprimer un plat
  deleteDish(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce plat ?')) {
      this.dishService.deleteDish(id).subscribe(
        () => {
          this.loadDishes(); // Recharger la liste après suppression
        },
        error => {
          console.error('Erreur lors de la suppression du plat :', error);
        }
      );
    }
  }

  // Charger un plat en mode édition
  editDish(dish: Dish): void {
    this.editingDish = dish; // Marquer le plat comme en cours de modification
    this.newDish = { ...dish }; // Copier les données du plat dans le formulaire
  }

  // Annuler la modification et réinitialiser le formulaire
  cancelEdit(): void {
    this.editingDish = null; // Réinitialiser le mode édition
    this.newDish = { _id: '', name: '', description: '', price: 0, category: '', imageUrl: '', rating: 0 }; // Réinitialiser le formulaire
  }
}
