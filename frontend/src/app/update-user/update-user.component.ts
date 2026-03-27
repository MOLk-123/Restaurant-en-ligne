import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthentificationService } from '../services/authentification.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http'; // Import pour typer l'erreur HTTP

@Component({
  selector: 'app-update-user',
  templateUrl: './update-user.component.html',
  styleUrls: ['./update-user.component.css']
})
export class UpdateUserComponent implements OnInit {
  updateUserForm: FormGroup;
  userId: string = '';
  loading: boolean = false;
  errorMessage: string = '';
  photo: any = null; // To store the photo file

  constructor(
    private route: ActivatedRoute,
    private userService: AuthentificationService,
    private fb: FormBuilder,
    private router: Router
  ) {
    // Initialize the form with FormBuilder
    this.updateUserForm = this.fb.group({
      username: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      role: ['', [Validators.required]],
      phone: ['', [Validators.required]], // Add phone field
      address: ['', [Validators.required]], // Add address field
      photo: [null] // Add photo field
    });
  }

  ngOnInit(): void {
    // Get user ID from the URL
    this.userId = this.route.snapshot.paramMap.get('id') || '';

    // Load user details to pre-fill the form
    if (this.userId) {
      this.userService.getUserById(this.userId).subscribe(
        (user) => {
          // Pre-fill the form with user data
          this.updateUserForm.patchValue({
            username: user.username,
            email: user.email,
            role: user.role,
            phone: user.phone, // Set phone value
            address: user.address, // Set address value
            photo: user.photo // Set photo value
          });
        },
        (error: HttpErrorResponse) => { // Ajout du type ici
          console.error('Erreur lors de la récupération des informations utilisateur', error);
          this.errorMessage = 'Erreur lors de la récupération des données utilisateur';
        }
      );
    }
  }

  // Handle form submission
  onSubmit(): void {
    if (this.updateUserForm.valid) {
      this.loading = true;
      
      // Create a new FormData object for file upload
      const formData = new FormData();
      Object.entries(this.updateUserForm.value).forEach(([key, value]) => {
        formData.append(key, value as string);
      });
      if (this.photo) {
        formData.append('photo', this.photo); // Include the photo file in the formData
      }

      this.userService.updateUser(this.userId, formData).subscribe(
        () => {
          this.loading = false;
          alert('Utilisateur mis à jour avec succès');
          this.router.navigate(['/listusers']); // Redirect after update
        },
        (error: HttpErrorResponse) => { // Ajout du type ici
          this.loading = false;
          this.errorMessage = 'Erreur lors de la mise à jour de l\'utilisateur';
          console.error(error);
        }
      );
    } else {
      this.errorMessage = 'Formulaire invalide, veuillez vérifier les champs.';
    }
  }

  // Handle file input change for photo
  onFileChange(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.photo = file; // Save the file for submission
    }
  }
}
