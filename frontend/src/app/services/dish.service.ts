import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Dish } from '../models/dish.model';

@Injectable({
  providedIn: 'root'
})
export class DishService {
  private apiUrl = 'http://localhost:3003/api/dishes'; // URL de l'API

  constructor(private http: HttpClient) {}

  getDishes(): Observable<Dish[]> {
    return this.http.get<Dish[]>(this.apiUrl).pipe(
      catchError(error => {
        console.error('Error fetching dishes', error);
        return throwError(() => new Error('Error fetching dishes'));
      })
    );
  }

  addDish(dish: Dish): Observable<Dish> {
    return this.http.post<Dish>(this.apiUrl, dish).pipe(
      catchError(error => {
        console.error('Error adding dish', error);
        return throwError(() => new Error('Error adding dish'));
      })
    );
  }


  getDishesByCategory(category: string): Observable<Dish[]> {
    return this.http.get<Dish[]>(`${this.apiUrl}/category/${category}`).pipe(
      catchError(error => {
        console.error('Error fetching dishes by category', error);
        return throwError(() => new Error('Error fetching dishes by category'));
      })
    );
  }
  


  updateDish(id: string, dish: Dish): Observable<Dish> {
    return this.http.put<Dish>(`${this.apiUrl}/${id}`, dish).pipe(
      catchError(error => {
        console.error('Error updating dish', error);
        return throwError(() => new Error('Error updating dish'));
      })
    );
  }

  deleteDish(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`).pipe(
      catchError(error => {
        console.error('Error deleting dish', error);
        return throwError(() => new Error('Error deleting dish'));
      })
    );
  }
}
