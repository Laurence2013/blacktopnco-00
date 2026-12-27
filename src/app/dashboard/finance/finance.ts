import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-finance',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './finance.html',
  styleUrl: './finance.css',
})
export class FinanceComponent {
  // TODO: Connect RxJS data service here to load finance overview data.
}
