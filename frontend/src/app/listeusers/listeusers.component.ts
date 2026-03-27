import { Component, OnInit } from '@angular/core';
import { AuthentificationService } from '../services/authentification.service';

@Component({
  selector: 'app-listeusers',
  templateUrl: './listeusers.component.html',
  styleUrls: ['./listeusers.component.css']
})
export class ListeusersComponent implements OnInit {
  users: any[] = [];
  errorMessage: string = '';

  constructor(private userService: AuthentificationService) {}

  ngOnInit(): void {
    this.getUsers();
  }

  getUsers(): void {
    this.userService.getUsers().subscribe(
      (data) => {
        this.users = data;
      },
      (error) => {
        this.errorMessage = 'Erreur lors de la récupération des utilisateurs';
        console.error(error);
      }
    );
  }

  updateStatus(userId: string, status: string): void {
    this.userService.updateUserStatus(userId, status).subscribe(
      () => {
        this.getUsers(); // Refresh the list after status update
      },
      (error) => {
        console.error('Erreur lors de la mise à jour du statut', error);
      }
    );
  }

  onDeleteUser(userId: string): void {
    this.userService.deleteUser(userId).subscribe(
      () => {
        this.getUsers(); // Refresh the list after deletion
      },
      (error) => {
        console.error('Erreur lors de la suppression de l\'utilisateur', error);
      }
    );
  }
}
