import { Component } from '@angular/core';

@Component({
  selector: 'app-feedback',
  templateUrl: './feedback.component.html',
  styleUrls: ['./feedback.component.css']
})
export class FeedbackComponent {
  feedbackText: string = '';
  rating: number | null = null;

  submitFeedback() {
    if (this.rating && this.feedbackText.trim()) {
      console.log('Feedback Submitted:', {
        rating: this.rating,
        feedback: this.feedbackText
      });
      alert('Merci pour votre feedback !');
      // Vous pouvez envoyer ce feedback au backend ici
      this.resetForm();
    } else {
      alert('Veuillez fournir une note et un commentaire.');
    }
  }

  resetForm() {
    this.feedbackText = '';
    this.rating = null;
  }
}
