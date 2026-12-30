import { Component } from '@angular/core';
import { StorefrontLandingPageComponent } from '../shared/landing-page/landing-page';

@Component({
  selector: 'app-shop',
  imports: [StorefrontLandingPageComponent],
  templateUrl: './shop.html',
  styleUrl: './shop.css',
})
export class ShopComponent {
  // TODO: Connect shared RxJS product service here to load storefront catalogue.
}
