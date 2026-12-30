import { Component } from '@angular/core';
import { StorefrontLandingPageComponent } from '../shared/landing-page/landing-page';

@Component({
  selector: 'app-guides',
  imports: [StorefrontLandingPageComponent],
  templateUrl: './guides.html',
  styleUrl: './guides.css',
})
export class GuidesComponent {
  // TODO: Connect shared RxJS content service here to load detailing guides.
}
