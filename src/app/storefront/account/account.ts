import { Component } from '@angular/core';
import { StorefrontLandingPageComponent } from '../shared/landing-page/landing-page';

@Component({
  selector: 'app-account',
  imports: [StorefrontLandingPageComponent],
  templateUrl: './account.html',
  styleUrl: './account.css',
})
export class AccountComponent {
  // TODO: Connect shared RxJS auth and customer account services here.
}
