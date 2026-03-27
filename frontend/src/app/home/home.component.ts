import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
})
export class HomeComponent implements OnInit {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      // Exécuter ce code uniquement dans un environnement de navigateur
      this.setupScrollToLinks();
    }
  }

  private setupScrollToLinks(): void {
    const scrollLinks = document.querySelectorAll('.scroll-to');

    scrollLinks.forEach((link) => {
      link.addEventListener('click', (event: Event) => {
        event.preventDefault();
        const targetId = (event.target as HTMLAnchorElement).getAttribute('href');
        const targetElement = targetId ? document.querySelector(targetId) : null;

        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }
}
