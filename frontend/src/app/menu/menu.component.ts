import { Component, OnInit } from '@angular/core';
import { DishService } from '../services/dish.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {
  dishes: any[] = [];
  selectedCategory: string = ''; // Pour savoir quelle catégorie est sélectionnée

  constructor(
    private dishService: DishService, 
    private route: ActivatedRoute // Pour récupérer les paramètres de la route
  ) {}

  ngOnInit(): void {
    // Récupérer la catégorie à partir des paramètres de la route
    this.route.paramMap.subscribe(params => {
      this.selectedCategory = params.get('category') || ''; // Nom de la catégorie dans l'URL
      this.loadDishes();
    });
  }

  // Charger les plats en fonction de la catégorie
  loadDishes() {
    if (this.selectedCategory) {
      this.dishService.getDishesByCategory(this.selectedCategory).subscribe(data => {
        this.dishes = data;
      });
    }
  }
}
