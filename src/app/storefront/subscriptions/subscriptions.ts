import { Component } from '@angular/core';
import { StorefrontLandingPageComponent } from '../shared/landing-page/landing-page';

@Component({
  selector: 'app-storefront-subscriptions',
  imports: [StorefrontLandingPageComponent],
  templateUrl: './subscriptions.html',
  styleUrl: './subscriptions.css',
})
export class StorefrontSubscriptionsComponent {
  // TODO: Connect shared RxJS subscription service here to load available plans.
}
