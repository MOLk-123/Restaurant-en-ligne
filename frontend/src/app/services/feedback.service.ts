import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FeedbackService {
  private baseUrl = 'http://localhost:3000/feedback';

  constructor(private http: HttpClient) {}

  // Ajouter un feedback
  submitFeedback(feedback: { rating: number, feedbackText: string }): Observable<any> {
    return this.http.post(this.baseUrl, feedback);
  }

  // Récupérer les feedbacks
  getFeedbacks(): Observable<any[]> {
    return this.http.get<any[]>(this.baseUrl);
  }
}
