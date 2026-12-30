import { Component } from '@angular/core';
import { StorefrontLandingPageComponent } from '../shared/landing-page/landing-page';

@Component({
  selector: 'app-cart',
  imports: [StorefrontLandingPageComponent],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent {
  // TODO: Connect shared RxJS cart service here to manage basket and checkout state.
}
