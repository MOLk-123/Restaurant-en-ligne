import { Component, OnInit } from '@angular/core';

interface Entree {
  id: number;
  name: string;
  description: string;
  price: number;
}

@Component({
  selector: 'app-entree',
  templateUrl: './entree.component.html',
  styleUrls: ['./entree.component.css']
})
export class EntreeComponent implements OnInit {
  entrees: Entree[] = [];

  constructor() {}

  ngOnInit(): void {
    // Charger les entrées
    this.entrees = [
      { id: 1, name: 'Salade César', description: 'Salade avec laitue, croutons, et parmesan', price: 8.5 },
      { id: 2, name: 'Soupe de légumes', description: 'Soupe fraîche de légumes de saison', price: 6.0 },
      { id: 3, name: 'Tartelette aux légumes', description: 'Tartelette croustillante aux légumes grillés', price: 7.0 }
    ];
  }
}
