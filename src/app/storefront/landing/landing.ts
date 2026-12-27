import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-landing',
  templateUrl: './landing.html',
  styleUrl: './landing.css',
})
export class LandingComponent {
  protected readonly title = signal('BlackTop & Co');
  protected readonly ebayUrl = 'https://www.ebay.co.uk/usr/blacktopnco';
}
