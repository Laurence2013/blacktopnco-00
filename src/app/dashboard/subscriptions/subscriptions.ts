import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-subscriptions',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './subscriptions.html',
  styleUrl: './subscriptions.css',
})
export class SubscriptionsComponent {
  // TODO: Connect RxJS data service here to load subscriptions data.
}
