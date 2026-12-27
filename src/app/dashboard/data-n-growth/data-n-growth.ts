import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-data-n-growth',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './data-n-growth.html',
  styleUrl: './data-n-growth.css',
})
export class DataNGrowthComponent {
  // TODO: Connect RxJS data service here to load analytics and growth data.
}
